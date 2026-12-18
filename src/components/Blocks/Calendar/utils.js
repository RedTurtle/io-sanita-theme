const DEFAULT_QUERY = [
  {
    i: 'portal_type',
    o: 'plone.app.querystring.operation.selection.any',
    v: ['Event'],
  },
];

const COPY_FIELDS = ['limit', 'sort_on', 'sort_order', 'depth'];

export const buildCalendarQuery = (data) => {
  const querystring = data?.querystring || data || {};
  const query =
    querystring.query?.length > 0 ? querystring.query : DEFAULT_QUERY;

  const result = { query, fullobjects: 1 };
  COPY_FIELDS.forEach((name) => {
    if (querystring[name] !== undefined && querystring[name] !== null) {
      result[name] = querystring[name];
    }
  });
  if (!result.sort_on) result.sort_on = 'start';
  return result;
};

export const dayToISO = (day) => (day ?? '').replace(/\//g, '-');
