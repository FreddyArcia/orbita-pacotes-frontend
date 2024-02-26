import { CardAtom, GridAtom, TitleAndActionBtnAtom } from "../../../../../atoms";

export const ServiceGrid = () => {
  return (
    <GridAtom nameClass="TabViewItem" direction="row" gap={3}>
      <GridAtom>
        <br />
      </GridAtom>
      <GridAtom
        nameClass="PackageOptions_Sidebar"
        direction="row"
        style={{ flex: 1.5 }}
        alignItems="stretch"
      >
        <CardAtom>
          <GridAtom p={3}>
            <TitleAndActionBtnAtom
              title="Filtrar Resultados"
              labelBtn="Alterar"
              clickCallBack={() => {
                console.log("[clickCallBack Filtrar ServiceGrid]");
              }}
            />
          </GridAtom>
        </CardAtom>
      </GridAtom>
      <GridAtom
        nameClass="PackageOptions_Grid"
        direction="row"
        style={{ flex: 5 }}
        gap={2}
      >
        <CardAtom>Soy una CardAtom dev ServiceGrid</CardAtom>
      </GridAtom>
    </GridAtom>
  );
};
