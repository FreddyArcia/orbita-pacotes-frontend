import { ButtonAtom, GridAtom, TitleAtom } from "..";

interface TitleAndActionBtnAtomPropsIt {
  title: string;
  labelBtn?: string;
  clickCallBack?: () => void;
}

export const TitleAndActionBtnAtom = ({
  title,
  labelBtn,
  clickCallBack,
}: TitleAndActionBtnAtomPropsIt) => {
  return (
    <GridAtom
      direction="row"
      justifyContent="space-between"
      alignItems="center"
    >
      <GridAtom style={{ flex: 20 }}>
        <TitleAtom type="h2">{title}</TitleAtom>
      </GridAtom>

      {clickCallBack && labelBtn && (
        <GridAtom style={{ flex: 1 }} justifyContent="flex-end">
          <ButtonAtom
            style={{ padding: 0, lineHeight: 1 }}
            className="linkStyle"
            onClick={clickCallBack}
            variant="outlined"
          >
            {labelBtn}
          </ButtonAtom>
        </GridAtom>
      )}
    </GridAtom>
  );
};
