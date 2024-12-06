import {
  GridAtom,
  HotelOperatorAndStarsAtom,
  IconTextAtom,
} from "../../../../atoms";
import TestImg from "@/assets/testResources/testImg.webp";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import { HotelStays } from "@/api/packages/type";

import { renderDistributions } from "./lib/renderDistributions";
import { renderPensionType } from "./lib/renderPensionType";
import { useAtom } from "jotai";
import { packDataStore } from "@/store/packages/packDataAtom";
import { SvgIcon } from "@/assets/icons";

export const HotelsSelected = ({ hotels, simple }: HotelStays) => {
  const [packData] = useAtom(packDataStore);
  return (
    <GridAtom gap={2} className="HotelStay">
      {!simple && (
        <GridAtom className="ImgContent" style={{ marginTop: 16 }}>
          <img
            src={
              hotels[0].image && hotels[0].image.length > 0
                ? hotels[0].image
                : TestImg
            }
            alt="IMG Operator Detail"
          />
        </GridAtom>
      )}
      <GridAtom gap={1} style={{ marginTop: simple ? 8 : 0 }}>
        <HotelOperatorAndStarsAtom
          useTag={simple ? false : true}
          useStarts={simple ? false : true}
          tagLabel={packData?.package_search?.availability_request.provider}
          starsCuantity={hotels[0].stars ?? 0}
          title={hotels[0].hotel_name}
        />
        {hotels[0].hotel_address.length > 0 && (
          <p style={{ fontSize: 14 }}>{hotels[0].hotel_address}</p>
        )}
      </GridAtom>
      <GridAtom gap={simple ? 0.5 : 1}>
        <IconTextAtom
          icon={SvgIcon.coffeeIcon}
          labelNode={
            <span style={{ lineHeight: 1.4 }}>
              {renderPensionType(hotels[0])}
            </span>
          }
        />
        {hotels[0].hotel_state && hotels[0].hotel_state.length > 0 && (
          <IconTextAtom
            icon={<VerifiedRoundedIcon />}
            label={hotels[0].hotel_state}
          />
        )}

        <IconTextAtom
          icon={SvgIcon.bedIcon}
          labelNode={
            <span style={{ lineHeight: 1.4 }}>
              {renderDistributions(hotels[0])}
            </span>
          }
        />
      </GridAtom>
    </GridAtom>
  );
};
