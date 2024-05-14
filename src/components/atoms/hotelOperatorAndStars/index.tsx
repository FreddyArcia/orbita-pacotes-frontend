import GridAtom from "../grid";
import TagAtom from "../tag";
import TitleAtom from "../title";
import StarRoundedIcon from "@mui/icons-material/StarRounded";

type HotelOperatorAndStarsAtomType = {
  useTag: boolean;
  tagLabel?: string;
  starsCuantity: number;
  title?: string;
};

export const HotelOperatorAndStarsAtom = ({
  useTag,
  tagLabel,
  starsCuantity,
  title,
}: HotelOperatorAndStarsAtomType) => {
  function renderStars(starsCuantity: number) {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <StarRoundedIcon
          key={i}
          style={{ color: i < starsCuantity ? "#E8C467" : "#cbd5db" }}
        />
      );
    }
    return stars;
  }
  return (
    <GridAtom gap={1}>
      {useTag && <TagAtom>{tagLabel ?? "Operadora"}</TagAtom>}
      <GridAtom
        direction="row"
        alignItems="center"
        gap={1}
        style={{ flexFlow: "wrap" }}
      >
        <GridAtom
          style={{
            flex: "initial",
            width: "auto",
            maxWidth: "initial",
            minWidth: "inherit",
          }}
        >
          <TitleAtom type="h3">{title ?? "Nome do Hotel"}</TitleAtom>
        </GridAtom>
        <GridAtom
          style={{ flex: "none", minWidth: 130, width: "initial" }}
          direction="row"
          justifyContent="flex-start"
        >
          {renderStars(starsCuantity)}
          {starsCuantity > 5 && (
            <span
              style={{
                fontSize: "12px",
                position: "relative",
                top: 2,
                left: 3,
              }}
            >
              (+{starsCuantity - 5})
            </span>
          )}
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
export default HotelOperatorAndStarsAtom;
