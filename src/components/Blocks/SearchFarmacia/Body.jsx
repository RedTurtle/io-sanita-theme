import { createRef, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { defineMessages, useIntl } from 'react-intl';
import config from '@plone/volto/registry';
import { getFarmacia } from 'io-sanita-theme/actions';
import {
  Pagination,
  SortByWidget,
  LinkedHeadline,
} from 'io-sanita-theme/components';
import { Container, Col, Row, Spinner } from 'design-react-kit';
import { OSMMap } from 'volto-venue';
import Results from './Results';
import SearchFilters from './SearchFilters';
import { isDateWithinTurno } from './turniUtils';
import { getComuniOptions, filterFarmacieByComune } from './comuniUtils';
import { getFarmacieMarkers, getFarmacieMarkersSignature } from './mapUtils';

/* Style */
import './search-farmacia.scss';
import { scrollIntoView } from 'io-sanita-theme/helpers';

const messages = defineMessages({
  results: {
    id: 'search_farmacia_results',
    defaultMessage: 'Risultati',
  },
  no_results: {
    id: 'search_farmacia_no_results',
    defaultMessage: 'Nessun risultato trovato',
  },
  nome: {
    id: 'search_farmacia_sort_nome',
    defaultMessage: 'Denominazione Farmacia',
  },
  comune: {
    id: 'search_farmacia_sort_comune',
    defaultMessage: 'Comune',
  },
  localita: {
    id: 'search_farmacia_sort_localita',
    defaultMessage: 'Località',
  },
  farmacie_results_aria: {
    id: 'search_farmacia_results_aria',
    defaultMessage: 'Risultati della ricerca farmacie',
  },
  opendata_csv_link: {
    id: 'search_farmacia_opendata_csv_link',
    defaultMessage: 'Scarica il CSV open data con tutti i turni delle farmacie',
  },
});

const Body = ({ isEditMode, data, id }) => {
  const dispatch = useDispatch();
  const intl = useIntl();
  const resultsRef = createRef();
  const searchType = data?.search_type; // type of search, Ferie o Turni ('shifts' or 'vacations')
  // fallback dinamico per i blocchi salvati prima dell'introduzione dei flag:
  // Turni mostrava solo l'ente territoriale, Ferie solo comune e località
  const showAreaTerritoriale =
    data.show_area_territoriale ?? searchType !== 'vacations';
  const showComune = data.show_comune ?? searchType === 'vacations';
  const showLocalita = data.show_localita ?? searchType === 'vacations';
  const showCap = data.show_cap ?? true;
  const showProvincia = data.show_provincia ?? true;
  const showLocalitaColonna = data.show_localita_colonna ?? true;
  const showMap = data.show_map ?? false;
  const showTipoTurno = data.show_tipo_turno ?? false;
  const opendataCsvLinkEnabled =
    config.settings.siteProperties.enableFarmacieOpendataCsvLink ?? false;
  const showOpendataCsvLink =
    opendataCsvLinkEnabled && (data.show_opendata_csv_link ?? false);
  const b_size = 10; // number of page results to show
  const [currentPage, setCurrentPage] = useState(0);
  const [filters, setFilters] = useState({
    searchableText: null,
    date: new Date().toISOString(),
    area_territoriale: null,
    comune: null,
    order: { sort_on: 'title', sort_order: 'ascending' },
  });
  const [filtersOptions, setFiltersOptions] = useState({
    aree_territoriali: [],
    comuni: [],
    localita: [],
  });

  const [results, setResults] = useState([]);
  const [resultsPage, setResultsPage] = useState([]);

  // TODO: spostare sul backend
  const listAreeTerritoriali =
    config.settings.siteProperties.listAreeTerritoriali;

  const loading = useSelector((state) => {
    return state.farmacia?.loading || false;
  });
  const searchFarmacia = useSelector((state) => {
    return state.farmacia?.result;
  });

  // XXX: nell'implementazione attuale vengono caricate tutte le farmacie e filtrate sul client
  useEffect(() => {
    dispatch(getFarmacia());
  }, [dispatch]);

  // initialize results & filters options
  useEffect(() => {
    if (searchFarmacia?.items) {
      setFiltersOptions({
        comuni: getComuniOptions(searchFarmacia.items),
        localita: [
          ...new Set(
            filterFarmacieByComune(searchFarmacia.items, filters.comune)
              .map((item) => item.localita)
              .sort(),
          ),
        ].map((item) => {
          return { value: item, label: item };
        }),
        aree_territoriali: listAreeTerritoriali,
      });
    }
  }, [filters.comune, listAreeTerritoriali, searchFarmacia]);

  useEffect(() => {
    setResults(searchFarmacia.items ?? []);
    setCurrentPage(1);
  }, [searchFarmacia]);

  const doFilter = (filters, items, searchType) => {
    let newResults = items ?? [];

    // Filtro testo libero
    if (filters.searchableText?.length > 0) {
      newResults = newResults.filter((item) =>
        item.title.toLowerCase().includes(filters.searchableText.toLowerCase()),
      );
    }

    // Turni - filtro Data
    if (searchType === 'shifts' && filters.date && items?.length > 0) {
      const inputDate = new Date(filters.date).getTime();

      newResults = newResults.filter((item) =>
        item?.turni?.some((turno) => isDateWithinTurno(turno, inputDate)),
      );
    }

    // Turni - filtro Area Territoriale
    if (filters.area_territoriale && filters.area_territoriale !== null) {
      newResults = newResults.filter(
        (item) => item.area_territoriale === filters.area_territoriale.value,
      );
    }

    // Ferie - filtro Comune
    if (filters.comune && filters.comune !== null) {
      newResults = filterFarmacieByComune(newResults, filters.comune);
    }

    // Ferie - filtro Località
    if (filters.localita && filters.localita !== null) {
      newResults = newResults.filter(
        (item) =>
          item.localita.toLowerCase() === filters.localita.toLowerCase(),
      );
    }

    // sorting
    const asc = filters.order.sort_order === 'ascending' ? 1 : -1;
    newResults = newResults.sort((a, b) =>
      a[filters.order.sort_on] >= b[filters.order.sort_on] ? asc : -asc,
    );

    // set results
    setResults([...newResults]);
    // setResults(newResults);
    setCurrentPage(1);
  };

  const doSearch = () => {
    doFilter(filters, searchFarmacia.items, searchType);
  };
  useEffect(() => {
    searchFarmacia.items && doFilter(filters, searchFarmacia.items, searchType);
  }, [filters, searchFarmacia.items, searchType]);

  // useDebouncedEffect(
  //   () => {
  //     searchFarmacia.items &&
  //       doFilter(filters, searchFarmacia.items, searchType);
  //   },
  //   400,
  //   [filters, searchFarmacia.items],
  // );

  const handleQueryPaginationChange = (
    e,
    { activePage },
    activeScroll = true,
  ) => {
    if (resultsRef.current && activeScroll) {
      scrollIntoView({ ref: resultsRef.current });
    }
    setCurrentPage(activePage || 1);
  };

  // trigger for current page and results
  useEffect(() => {
    if (currentPage < 1) {
      setResultsPage(results.slice(0, b_size));
    } else if (results?.length === 0) {
      setResultsPage([]);
    } else {
      const start = currentPage > 1 ? b_size * (currentPage - 1) : 0;
      const end = b_size * currentPage;
      setResultsPage(results.slice(start, end));
    }
  }, [currentPage, results]);

  // tutte le farmacie trovate hanno un pin sulla mappa, anche quelle non nella pagina corrente
  const markerOptions = {
    isEditMode,
    searchType,
    showCap,
    showProvincia,
    showLocalitaColonna,
    showTipoTurno,
    onlyActiveTurno: data?.only_active_turno,
    searchDate: filters.date,
  };

  // OSMMap rifà il fitBounds/zoom ogni volta che l'array markers cambia
  // riferimento: la firma è indipendente dall'ordine, così cambiare
  // l'ordinamento della tabella non causa un nuovo array di marker e non
  // resetta lo zoom della mappa
  const markersSignature = showMap
    ? getFarmacieMarkersSignature(results, markerOptions)
    : '';
  const [markers, setMarkers] = useState([]);
  useEffect(() => {
    setMarkers(showMap ? getFarmacieMarkers(results, intl, markerOptions) : []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showMap, markersSignature, intl]);

  const resultsWrapperId = 'search-farmacie-results_' + id;
  return (
    <div className="block iosanita-block-search farmacia">
      <div className="full-width bg-primary-lightest">
        {!loading ? (
          <Container className="py-4">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                doSearch();
              }}
            >
              {data?.title && (
                <LinkedHeadline
                  isEditMode={isEditMode}
                  title={data.title}
                  id={id}
                  className="h5"
                />
              )}
              <Row className="search-wrapper-row">
                <Col lg={12}>
                  {/* Search filters */}
                  <SearchFilters
                    block_id={id}
                    setFilters={setFilters}
                    searchType={searchType}
                    showAreaTerritoriale={showAreaTerritoriale}
                    showComune={showComune}
                    showLocalita={showLocalita}
                    filters={filters}
                    options={filtersOptions}
                    ariaControls={resultsWrapperId}
                    // isEditMode={isEditMode}
                    // doSearch={doSearch}
                    // checkClearComune={checkClearComune}
                  />
                </Col>

                {/* Total number of results */}
                <Col xs={12} className="align-self-center">
                  {results && results?.length > 0 && (
                    <div className="total-result small" aria-live="polite">
                      <span className="fw-bold">{results.length}</span>{' '}
                      {intl.formatMessage(messages.results)}
                    </div>
                  )}
                </Col>
              </Row>
            </form>

            {showMap && markers.length > 0 && (
              <div className="farmacie-map mb-4">
                <OSMMap
                  markers={markers}
                  cluster={true}
                  showTooltip={true}
                  showPopup={true}
                  mapOptions={{
                    scrollWheelZoom: false,
                    // OSMMap keeps the default maxZoom (18) of Leaflet's tile layer, which draws
                    // no tiles above it. Without this limit, fitting close markers could reach 19.
                    maxZoom: 18,
                  }}
                />
              </div>
            )}

            {/* Sort by: ha effetto solo sulla tabella dei risultati, non sulla mappa */}
            <Row>
              <Col xs={12} className="d-flex justify-content-end">
                <SortByWidget
                  order={filters.order}
                  action={(sortby) => {
                    setFilters({ ...filters, order: sortby });
                  }}
                  options={[
                    {
                      sort_on: 'title',
                      sort_order: 'ascending',
                      title: intl.formatMessage(messages.nome),
                    },
                    {
                      sort_on: 'comune',
                      sort_order: 'ascending',
                      title: intl.formatMessage(messages.comune),
                    },
                    {
                      sort_on: 'localita',
                      sort_order: 'ascending',
                      title: intl.formatMessage(messages.localita),
                    },
                  ]}
                  ariaControls={resultsWrapperId}
                />
              </Col>
            </Row>

            <div
              className="farmacie-results shadow"
              role="region"
              aria-live="polite"
              aria-label={intl.formatMessage(messages.farmacie_results_aria)}
              ref={resultsRef}
              id={resultsWrapperId}
            >
              <Results
                items={resultsPage}
                isEditMode={isEditMode}
                searchType={searchType}
                onlyActiveTurno={data?.only_active_turno}
                searchDate={filters.date}
                showCap={showCap}
                showProvincia={showProvincia}
                showLocalitaColonna={showLocalitaColonna}
                showTipoTurno={showTipoTurno}
              />
              {results && results.length > b_size && (
                <Pagination
                  activePage={currentPage}
                  totalPages={Math.ceil(results.length / b_size)}
                  onPageChange={handleQueryPaginationChange}
                  ariaControls={resultsWrapperId}
                />
              )}
            </div>

            {showOpendataCsvLink && (
              <div className="opendata-csv-link mt-3">
                <a href="/farmacie-opendata/@@download/turni.csv" download>
                  {intl.formatMessage(messages.opendata_csv_link)}
                </a>
              </div>
            )}
          </Container>
        ) : (
          <Container className="d-flex justify-content-center mt-3">
            <Spinner active />
          </Container>
        )}
      </div>
    </div>
  );
};

export default Body;
