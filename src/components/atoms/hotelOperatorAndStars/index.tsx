import GridAtom from "../grid";
import TagAtom from "../tag";
import TitleAtom from "../title";
import StarRoundedIcon from "@mui/icons-material/StarRounded";

export type LayoutHotelOperStars = {
  starsInLineBreak?: boolean;
}

interface HotelOperatorAndStarsProps {
  title?: string;
  useTag: boolean;
  useStarts?: boolean;
  tagLabel?: string;
  className?: string;
  starsCuantity: number | string;
  style?: React.CSSProperties;
  layout?: LayoutHotelOperStars;
};
export function renderStars(starsCuantity: number) {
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
export const HotelOperatorAndStarsAtom = ({
  title,
  style,
  useTag,
  useStarts = true,
  layout,
  tagLabel,
  className,
  starsCuantity,
}: HotelOperatorAndStarsProps) => {
  return (
    <GridAtom gap={1} className={className}>
      {useTag && <TagAtom>{tagLabel ?? "Operadora"}</TagAtom>}
      <GridAtom
        direction="row"
        alignItems="center"
        gap={1}
        style={{ ...style, flexFlow: "wrap" }}
      >
        <GridAtom
          style={{
            flex: "initial",
            width: "auto",
            maxWidth: "initial",
            minWidth: "inherit",
          }}
        >
          <TitleAtom type="h3" style={{ lineHeight: 1.3 }}>
            {title ?? "Nome do Hotel"}
            {layout?.starsInLineBreak ? <br /> : " "}
            {useStarts && <span
              style={{
                position: "relative",
                display: "inline-block",
                top: -1,
              }}
            >
              {renderStars(Number(starsCuantity))}
              {Number(starsCuantity) > 5 && (
                <span
                  style={{
                    fontSize: "12px",
                    position: "relative",
                    top: 2,
                    left: 3,
                  }}
                >
                  (+{Number(starsCuantity) - 5})
                </span>
              )}
            </span>}
          </TitleAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
export default HotelOperatorAndStarsAtom;
