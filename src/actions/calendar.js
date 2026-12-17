export const GET_CALENDAR_RESULTS = 'GET_CALENDAR_RESULTS';
export const GET_CALENDAR_DAY_RESULTS = 'GET_CALENDAR_DAY_RESULTS';

export function getCalendarResults(path, data, subrequest) {
  return {
    type: GET_CALENDAR_RESULTS,
    subrequest,
    request: {
      op: 'post',
      path: `${path}/@scadenziario`,
      data,
    },
  };
}

export function getCalendarDayResults(path, data, subrequest) {
  return {
    type: GET_CALENDAR_DAY_RESULTS,
    subrequest,
    request: {
      op: 'post',
      path: `${path}/@scadenziario-day`,
      data,
    },
  };
}
