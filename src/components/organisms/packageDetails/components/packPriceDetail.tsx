import { AccordionAtom, CardAtom, GridAtom } from "@/components/atoms";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import { priceData } from "./accordionData";
import { CircularProgress } from "@mui/material";
import { FullPackageDetails } from "@/api/packages/type";

export const PackPriceDetail = ({
  packDetails,
  loading,
}: {
  packDetails?: FullPackageDetails;
  loading: boolean;
}) => {
  if (loading)
    return (
      <CardAtom>
        <GridAtom
          p={8}
          alignItems="center"
          justifyContent="center"
          style={{ minHeight: 320 }}
        >
          <CircularProgress />
        </GridAtom>
      </CardAtom>
    );

  return (
    <CardAtom>
      <GridAtom p={4}>
        <AccordionAtom
          initialExpanded={true}
          expandIcon={<KeyboardArrowDownRoundedIcon />}
          data={[priceData(packDetails!)]}
        />
      </GridAtom>
    </CardAtom>
  );
};
