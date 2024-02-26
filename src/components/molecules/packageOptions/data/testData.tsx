interface RowDataType {
  reserva: string;
  referencia: string;
  estado: string;
  titular: string;
  check_in: string;
  check_out: string;
  cancelamento: string;
}

export const testData: RowDataType[] = [
  {
    reserva: "Loading...",
    referencia: "Loading...",
    estado: "Loading...",
    titular: "Loading...",
    check_in: "Loading...",
    check_out: "Loading...",
    cancelamento: "Loading...",
  },
];
