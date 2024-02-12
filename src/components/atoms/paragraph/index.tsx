import './stile.css'

export type ParagraphAtomType = {
    children?: React.ReactNode;
}

export const ParagraphAtom = ({children}: ParagraphAtomType) => {
  return <p className="paragraphAtom">{children}</p>;
};

export default ParagraphAtom;
