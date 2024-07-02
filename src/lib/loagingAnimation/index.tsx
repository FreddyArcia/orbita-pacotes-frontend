import { SvgIcon } from "@/assets/icons";
import { GridAtom } from "@/components/atoms";
import "./style.css";

export const LoadingAnimation = () => {
  return (
    <GridAtom nameClass="animatedIconContainer">
      <span className="airPlaneIconAnimation">
        <img
          src={SvgIcon.AirPlaneIconAnimation}
          alt="icono de avión para animación"
        />
      </span>
      <span className="planetIconAnimation">
        <img
          src={SvgIcon.PlanetIconAnimation}
          alt="icono de planeta para animación"
        />
      </span>
    </GridAtom>
  );
};
