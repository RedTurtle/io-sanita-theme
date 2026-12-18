import {
  GET_CALENDAR_RESULTS,
  GET_CALENDAR_DAY_RESULTS,
} from 'io-sanita-theme/actions/calendar';

const initialState = { subrequests: {} };

const createCalendarReducer =
  (actionType) =>
  (state = initialState, action = {}) => {
    switch (action.type) {
      case `${actionType}_PENDING`:
        return {
          ...state,
          subrequests: {
            ...state.subrequests,
            [action.subrequest]: {
              items: [],
              ...state.subrequests[action.subrequest],
              error: null,
              loaded: false,
              loading: true,
            },
          },
        };
      case `${actionType}_SUCCESS`:
        return {
          ...state,
          subrequests: {
            ...state.subrequests,
            [action.subrequest]: {
              items: action.result.items,
              error: null,
              loaded: true,
              loading: false,
            },
          },
        };
      case `${actionType}_FAIL`:
        return {
          ...state,
          subrequests: {
            ...state.subrequests,
            [action.subrequest]: {
              items: [],
              error: action.error,
              loaded: false,
              loading: false,
            },
          },
        };
      default:
        return state;
    }
  };

export const calendarSearch = createCalendarReducer(GET_CALENDAR_RESULTS);
export const calendarDaySearch = createCalendarReducer(
  GET_CALENDAR_DAY_RESULTS,
);
