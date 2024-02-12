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