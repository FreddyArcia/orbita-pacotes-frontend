import { GridAtom } from "../../../../atoms";
import AirPlaneIconAnimation from "../../../../../assets/icons/airplaneIconAnimation.svg";
import PlanetIconAnimation from "../../../../../assets/icons/planetIconAnimation.svg";
import './style.css'

export const LoadingAnimation = () => {
  return (
    <GridAtom nameClass="animatedIconContainer">
      <span className="airPlaneIconAnimation">
        <img src={AirPlaneIconAnimation} alt="icono de avión para animación" />
      </span>
      <span className="planetIconAnimation">
        <img src={PlanetIconAnimation} alt="icono de planeta para animación" />
      </span>
    </GridAtom>
  );
};
