import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { GridAtom, TitleAtom } from "../../../atoms";

export const CancellationTermsMolecule = ({ data }: any) => {
  // console.log('\n[CancellationTermsMolecule]', data, '\n')

  function createData(id: number, from: string, tax: string) {
    return { id, from, tax };
  }
  const rows = (data: any) => {
    return [
      data.map((item: any) => {
        return createData(
          item.cancellation_id,
          item.cancellation_date,
          `${item.cancellation_cost ? item.cancellation_cost : 0.0} €`
        );
      }),
    ];
  };

  return (
    <GridAtom gap={2}>
      <TitleAtom type="h2" style={{ flex: "100%" }}>
        Termos de cancelamento
      </TitleAtom>
      {data[0].cancellable && (
        <TableContainer style={{ width: 500, background: "transparent" }}>
          <Table sx={{ minWidth: 500 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell>Desde de</TableCell>
                <TableCell>Taxa associada</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows(data).map((item) => {
                console.log("\n[rows(data).map]", item, "\n");
                return item.map((row: any) => (
                  <TableRow
                    key={row.id}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell component="th" scope="row">
                      {row.from}
                    </TableCell>
                    <TableCell>{row.tax}</TableCell>
                  </TableRow>
                ));
              })}
            </TableBody>
          </Table>
        </TableContainer>
      )}
      {!data[0].cancellable && (
        <GridAtom style={{padding: '8px 0'}}>
          <strong>Esta reserva não é reembolsável.</strong>
        </GridAtom>
      )}
    </GridAtom>
  );
};
