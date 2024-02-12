export const decodeState = (
    active: boolean,
    archived: boolean,
    canceled: boolean
) => {
  if (archived) {
    return "Arquivado";
  } else if (canceled) {
    return "Cancelado";
  } else if (active) {
    return "Ativo";
  } else {
    return "---";
  }
};
