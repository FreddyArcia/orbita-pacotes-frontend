export interface ExtraInfoProps {
  observations: {
    text: string;
  }[];
  emissionConditions: {
    description: string;
    dateLimit: string;
    value: number;
  }[];
  cancellationConditions: {
    description: string;
    from: string;
    to: string;
    penalty: string;
    amount: number;
  }[];
  paymentDates: {
    description: string;
    date: string;
    amount: number;
  }[];

  total: number;
}
