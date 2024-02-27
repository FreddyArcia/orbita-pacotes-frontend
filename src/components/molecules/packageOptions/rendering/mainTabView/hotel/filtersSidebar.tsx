import { FormGroup } from "@mui/material";
import { CardAtom, CheckBoxAtom, GridAtom, LabelAtom, TitleAndActionBtnAtom } from "../../../../../atoms";
import { RangePriceAtom } from "../../../../../atoms/range/price";

export const FiltersDidebar = () => {
    return (
        <CardAtom>
          <GridAtom p={3} gap={4}>
            <GridAtom>
              <TitleAndActionBtnAtom
                title="Filtrar Resultados"
                labelBtn="Limpar"
                clickCallBack={() => {
                  console.log("[clickCallBack Filtrar HomeGrid]");
                }}
              />
            </GridAtom>

            <GridAtom>
              <LabelAtom htmlFor="">
                <strong>Preço</strong>
              </LabelAtom>
              <RangePriceAtom />
            </GridAtom>

            <GridAtom>
              <LabelAtom htmlFor="">
                <strong>Categorias</strong>
              </LabelAtom>
              <FormGroup>
                <GridAtom gap={1}>
                  <CheckBoxAtom
                    label="5 estrelas"
                    onChangeCallback={(e) => {
                      console.log(e);
                    }}
                  />
                  <CheckBoxAtom
                    label="4 estrelas"
                    onChangeCallback={(e) => {
                      console.log(e);
                    }}
                  />
                  <CheckBoxAtom
                    label="3 estrelas"
                    onChangeCallback={(e) => {
                      console.log(e);
                    }}
                  />
                  <CheckBoxAtom
                    label="2 estrelas"
                    onChangeCallback={(e) => {
                      console.log(e);
                    }}
                  />
                  <CheckBoxAtom
                    label="1 estrela"
                    onChangeCallback={(e) => {
                      console.log(e);
                    }}
                  />
                </GridAtom>
              </FormGroup>
            </GridAtom>

            <GridAtom>
              <LabelAtom htmlFor="">
                <strong>Regimes</strong>
              </LabelAtom>
              <FormGroup>
                <GridAtom gap={1}>
                  <CheckBoxAtom
                    label="Tudo Incluído"
                    onChangeCallback={(e) => {
                      console.log(e);
                    }}
                  />
                  <CheckBoxAtom
                    label="Pequeno-almoço"
                    onChangeCallback={(e) => {
                      console.log(e);
                    }}
                  />
                  <CheckBoxAtom
                    label="Pequeno-almoço e almoço"
                    onChangeCallback={(e) => {
                      console.log(e);
                    }}
                  />
                </GridAtom>
              </FormGroup>
            </GridAtom>

            <GridAtom>
              <LabelAtom htmlFor="">
                <strong>Zona</strong>
              </LabelAtom>
              <FormGroup>
                <GridAtom gap={1}>
                  <CheckBoxAtom
                    label="Jemaa El-Fna."
                    onChangeCallback={(e) => {
                      console.log(e);
                    }}
                  />
                  <CheckBoxAtom
                    label="Northern Medina"
                    onChangeCallback={(e) => {
                      console.log(e);
                    }}
                  />
                  <CheckBoxAtom
                    label="Southern Medina"
                    onChangeCallback={(e) => {
                      console.log(e);
                    }}
                  />
                  <CheckBoxAtom
                    label="Gueliz"
                    onChangeCallback={(e) => {
                      console.log(e);
                    }}
                  />
                </GridAtom>
              </FormGroup>
            </GridAtom>

            <GridAtom>
              <LabelAtom htmlFor="">
                <strong>Estado</strong>
              </LabelAtom>
              <FormGroup>
                <GridAtom gap={1}>
                  <CheckBoxAtom
                    label="OK"
                    onChangeCallback={(e) => {
                      console.log(e);
                    }}
                  />
                  <CheckBoxAtom
                    label="RQ"
                    onChangeCallback={(e) => {
                      console.log(e);
                    }}
                  />
                </GridAtom>
              </FormGroup>
            </GridAtom>
          </GridAtom>
        </CardAtom>
    )
}