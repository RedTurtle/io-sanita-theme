/**
 * Root reducer.
 * @module reducers/root
 */

import {
  searchFiltersReducer,
  tassonomieSearchReducer,
  searchResultsReducer,
} from './searchReducers';
// import { searchResultsReducer } from './searchResultsReducer';
import { calendarSearch, calendarDaySearch } from './calendar';
// import { amministrazioneTrasparenteTree } from './amministrazioneTrasparenteTree';
// import { dettagliProcedimento } from './dettagliProcedimento';
import { modulisticaItems } from './modulistica';
// import { originalQueryReducer } from './originalQueryReducer';
import { searchBandiFiltersReducer } from './searchBandiFiltersReducer';
// import { breadcrumbs } from './breadcrumbs';
import { iosanita_settings } from './settings';
import { farmaciaReducer } from './farmaciaReducer';
import { ctSchema } from './ctSchema';

/**
 * Root reducer.
 * @function
 * @param {Object} state Current state.
 * @param {Object} action Action to be handled.
 * @returns {Object} New state.
 */
const reducers = {
  searchFilters: searchFiltersReducer,
  tassonomieSearch: tassonomieSearchReducer,
  searchResults: searchResultsReducer,
  calendarSearch,
  calendarDaySearch,
  // amministrazioneTrasparenteTree: amministrazioneTrasparenteTree,
  // dettagliProcedimento: dettagliProcedimento,
  modulisticaItems,
  // originalQuery: originalQueryReducer,
  searchBandiFilters: searchBandiFiltersReducer,
  // breadcrumbs: breadcrumbs,
  iosanita_settings,
  farmacia: farmaciaReducer,
  ct_schema: ctSchema,
};

export default reducers;
