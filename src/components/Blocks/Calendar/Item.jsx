import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { defineMessages, useIntl } from 'react-intl';
import useDeepCompareEffect from 'use-deep-compare-effect';
import cx from 'classnames';
import { Spinner } from 'design-react-kit';
import ConditionalLink from '@plone/volto/components/manage/ConditionalLink/ConditionalLink';
import { flattenToAppURL } from '@plone/volto/helpers/Url/Url';
import config from '@plone/volto/registry';
import { viewDate } from 'io-sanita-theme/helpers';
import { getCalendarDayResults } from 'io-sanita-theme/actions';
import { dayToISO } from 'io-sanita-theme/components/Blocks/Calendar/utils';

const messages = defineMessages({
  scadenza_bando: {
    id: 'calendar_scadenza_bando',
    defaultMessage: 'Scadenza dei termini per partecipare al bando',
  },
  scadenza_domande_bando: {
    id: 'calendar_scadenza_domande_bando',
    defaultMessage: 'Termine per le richieste di chiarimenti',
  },
  chiusura_procedimento_bando: {
    id: 'calendar_chiusura_procedimento_bando',
    defaultMessage: 'Chiusura del procedimento',
  },
});

const BANDO_DATES = [
  'scadenza_domande_bando',
  'scadenza_bando',
  'chiusura_procedimento_bando',
];

const Item = ({ day, path, query, block, inEditMode, data }) => {
  const intl = useIntl();
  const dispatch = useDispatch();
  const Image = config.getComponent({ name: 'Image' }).component;
  const subrequest = `${block}-${day}`;
  const dayResults = useSelector(
    (state) => state.calendarDaySearch?.subrequests?.[subrequest],
  );

  const _day = viewDate(intl.locale, dayToISO(day));
  const dayStart = _day.clone().startOf('day').format('YYYY/MM/DD HH:mm');
  const dayEnd = _day.clone().endOf('day').format('YYYY/MM/DD HH:mm');

  useDeepCompareEffect(() => {
    dispatch(
      getCalendarDayResults(
        path,
        {
          ...query,
          query: [
            ...query.query.filter((c) => !c.o.includes('.date.')),
            {
              i: 'start',
              o: 'plone.app.querystring.operation.date.between',
              v: [dayStart, dayEnd],
            },
          ],
        },
        subrequest,
      ),
    );
  }, [dayStart, dayEnd, query, subrequest, path, dispatch]);

  const items = dayResults?.items?.[day] ?? [];

  return (
    <div>
      <div className="ps-3 flex-container d-flex align-items-center">
        <div className={cx('day', { 'mb-3': inEditMode })}>
          {_day.format('DD')}
        </div>
        <div
          className={cx(
            'month-date d-flex flex-column justify-content-center',
            {
              'ms-1': inEditMode,
            },
          )}
        >
          <div className="month">{_day.format('MMMM')}</div>
          <div className="day-week">{_day.format('ddd')}</div>
        </div>
      </div>
      <hr />
      {dayResults?.loaded ? (
        items.map((item) => {
          const hasImage =
            data.show_preview_img &&
            Object.keys(item.image_scales ?? {}).length > 0;
          const start = item.start ? viewDate(intl.locale, item.start) : null;

          return (
            <div key={item['@id']} className="calendar-item">
              <div className="ps-3 calendar-item-container">
                {hasImage && (
                  <div className="item-img">
                    <Image
                      item={item}
                      alt=""
                      className="img-fluid"
                      sizes="80px"
                    />
                  </div>
                )}
                <div className="item-info">
                  <div>{item.type}</div>
                  {start && <div>{start.format('H:mm')}</div>}
                  <div className="calendar-type">
                    <ConditionalLink
                      condition={!inEditMode}
                      href={flattenToAppURL(item['@id'] ?? '')}
                    >
                      {item.title}
                    </ConditionalLink>
                  </div>
                </div>
                {BANDO_DATES.filter(
                  (field) =>
                    item[field] &&
                    _day.isSame(viewDate(intl.locale, item[field]), 'day'),
                ).map((field) => (
                  <div key={field} className="scadenza_message text-danger">
                    {intl.formatMessage(messages[field])}
                  </div>
                ))}
              </div>
              <hr />
            </div>
          );
        })
      ) : (
        <div className="d-flex justify-content-center">
          <Spinner active />
        </div>
      )}
    </div>
  );
};

export default Item;
