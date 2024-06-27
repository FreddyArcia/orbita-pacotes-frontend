export const responsivePadding = (
  windowSize: number,
  p: { p_lg: number; p_md: number; p_sm: number; p_xs: number; p: number }
) => {
  let padding;

  if (windowSize >= 1200 && p?.p_lg) {
    padding = p?.p_lg;
  } else if (windowSize >= 992 && p?.p_md) {
    padding = p?.p_md;
  } else if (windowSize >= 768 && p?.p_sm) {
    padding = p?.p_sm;
  } else if (windowSize < 768 && p?.p_xs) {
    padding = p?.p_xs;
  } else {
    padding = p!;
  }
  return padding;
};
