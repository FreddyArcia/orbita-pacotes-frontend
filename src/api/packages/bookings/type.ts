import { FullPackageData } from "../type";

export interface PreBookingRequirements {
  options_object: FullPackageData;
  original_object: FullPackageData;
}

export interface ExtraInfoProps {
  observations: Array<{
    text: string;
  }>;
  emissionConditions: Array<{
    description: string;
    dateLimit: string;
    value: number;
  }>;
  cancellationConditions: Array<{
    description: string;
    from: string;
    to: string;
    penalty: string;
    amount: number;
  }>;
  paymentDates: Array<{
    description: string;
    date: string;
    amount: number;
  }>;
  total: number;
}
