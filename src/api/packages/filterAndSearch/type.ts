export interface BaseResponseOP {
  status: number;
  message: string;
  data: Array<Continent> | string;
}

export interface Continent {
  continent: string;
  destinations: Array<Destinations>;
}

export interface Destinations {
  packages: Array<Packages>;
  sequential_id: number;
  destination_name: string;
}

export interface Packages {
  product_id: string;
  product_name: string;
  product_operator: string;
}


