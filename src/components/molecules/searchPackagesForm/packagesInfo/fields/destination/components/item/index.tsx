import { Destinations } from "@/api/packages/filterAndSearch/type";
import { ButtonAtom, GridAtom } from "@/components/atoms";

export const ItemList = ({
  data,
  onCallBack,
}: {
  data: Destinations;
  onCallBack: (data: Destinations) => void;
}) => {
  return (
    <GridAtom p={0}>
      <ButtonAtom
        variant="outlined"
        style={{
          border: 0,
          width: "100%",
          textAlign: "Left",
          justifyContent: "flex-start",
          padding: "8px 16px",
        }}
        onClick={() => {
          onCallBack(data);
        }}
      >
        <p>{`${data.destination_name}`}</p>
      </ButtonAtom>
    </GridAtom>
  );
};
