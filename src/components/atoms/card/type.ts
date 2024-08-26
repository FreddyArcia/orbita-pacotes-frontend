interface CollapseData {
  cardActions?: boolean;
  inHeader?: boolean;
  body: React.ReactNode;
  fullAction?: boolean;
}

interface Header {
  action?: React.ReactNode;
  haveMenu?: boolean;
  title?: React.ReactNode;
  subheader?: string;
  active: boolean;
}

interface CardAtomPropsIt {
  type?: "card" | "box" | "outlined";
  className?: string;
  header?: Header;
  children?: React.ReactNode;
  collapseData?: CollapseData;
  style?: React.CSSProperties;
  styleMainBody?: React.CSSProperties;
}
