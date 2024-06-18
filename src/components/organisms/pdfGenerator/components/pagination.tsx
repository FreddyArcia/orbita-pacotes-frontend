import { Text } from "@react-pdf/renderer";
import { styles } from "../style";


export const Pagination = ({ pageNumber, totalPages }: { pageNumber: number, totalPages: number }) => {
  return (
    <Text style={styles.footer}>
      Página {pageNumber} de {totalPages}
    </Text>
  );
};
