export const API_KEY = "AIzaSyDnVC31B2EUoO7WB-Sgd39x-4hEWLCsiBU";
export const value_converter = (value) => {
  if (value >= 1000000) {
    return Math.floor(value / 1000000) + "M";
  } else if (value >= 1000) {
    return Math.floor(value / 1000) + "K";
  } else {
    return value;
  }
};
