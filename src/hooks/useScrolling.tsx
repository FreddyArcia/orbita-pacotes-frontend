import { useRef } from "react";

export const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth", // para un efecto de desplazamiento suave
  });
};
export const scrollToTopSive = (size: number) => {
  window.scrollTo({
    top: size,
    behavior: "smooth", // para un efecto de desplazamiento suave
  });
};

export const useSmoothScroll = <T extends HTMLElement>(): [
  React.RefObject<T>,
  () => void
] => {
  const elementRef = useRef<T>(null);

  const scrollToElement = () => {
    if (elementRef.current) {
      elementRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return [elementRef, scrollToElement];
};
