export const formatingTypeToTitle = (type: string) => {
  switch (type) {
    case "transfer": {
      return "Transferências";
    }
    case "service": {
      return "Serviços adicionais";
    }
    case "insurance": {
      return "Seguros";
    }
    default: {
      return "Otros Serviços";
    }
  }
};
