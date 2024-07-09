export interface ApiResponseUtils {
  status_code: number;
  detail: string;
  data: AirportDataResponse | CountryDataResponse[];
}

// country data

export interface CountryDataResponse {
  car: {
    side: string;
    signs: string[];
  };
  idd: {
    root: string;
    suffixes: string[];
  };
  tld: string[];
  area: number;
  cca2: string;
  cca3: string;
  ccn3: string;
  cioc: string;
  fifa: string;
  flag: string;
  gini: {
    "2018": number;
  };
  maps: {
    googleMaps: string;
    openStreetMaps: string;
  };
  name: {
    common: string;
    official: string;
    nativeName: {
      [key: string]: {
        common: string;
        official: string;
      };
    };
  };
  flags: {
    alt: string;
    png: string;
    svg: string;
  };
  latlng: number[];
  region: string;
  status: string;
  borders: string[];
  capital: string[];
  demonyms: {
    eng: {
      f: string;
      m: string;
    };
    fra: {
      f: string;
      m: string;
    };
  };
  unMember: boolean;
  languages: {
    [key: string]: string;
  };
  subregion: string;
  timezones: string[];
  coatOfArms: {
    png: string;
    svg: string;
  };
  continents: string[];
  currencies: {
    MXN: {
      name: string;
      symbol: string;
    };
  };
  landlocked: boolean;
  population: number;
  postalCode: {
    regex: string;
    format: string;
  };
  capitalInfo: {
    latlng: number[];
  };
  independent: true;
  startOfWeek: string;
  altSpellings: string[];
  translations: {
    [key: string]: {
      common: string;
      official: string;
    };
  };
}

// airport data

export interface AirportDataResponse {
  iata: string;
  icao: string;
  link: string;
  name: string;
  status: number;
  country: string;
  latitude: string;
  location: string;
  longitude: string;
  country_code: string;
}
