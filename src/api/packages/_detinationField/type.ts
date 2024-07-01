export interface DestinationApiResponse {
  id: number;
  continent: string;
  countries: CountriesDestination[];
}

export interface CountriesDestination {
  id: number;
  country: string;
  packages: PackagesDestination[];
}
export interface PackagesDestination {
  id: number;
  package: string;
  operator: string;
}
