import { FormGroup } from "@mui/material";
import {
  CardAtom,
  CheckBoxAtom,
  GridAtom,
  InputTextAtom,
  LabelAtom,
  TitleAndActionBtnAtom,
} from "../../../../../atoms";
import { RangePriceAtom } from "../../../../../atoms/range/price";

export const FiltersSidebar = () => {
  return (
    <CardAtom>
      <GridAtom p={3} gap={4}>
        <GridAtom>
          <TitleAndActionBtnAtom
            title="Filtrar Resultados"
            labelBtn="Limpar"
            clickCallBack={() => {}}
          />
        </GridAtom>

        <GridAtom>
          <LabelAtom htmlFor="">
            <strong>Pesquisar termo</strong>
          </LabelAtom>
          <InputTextAtom onChangeCallback={()=>{}} placeholder="e.g. 2909924"/>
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
              <CheckBoxAtom label="5 estrelas" onChangeCallback={() => {}} />
              <CheckBoxAtom label="4 estrelas" onChangeCallback={() => {}} />
              <CheckBoxAtom label="3 estrelas" onChangeCallback={() => {}} />
              <CheckBoxAtom label="2 estrelas" onChangeCallback={() => {}} />
              <CheckBoxAtom label="1 estrela" onChangeCallback={() => {}} />
            </GridAtom>
          </FormGroup>
        </GridAtom>

        <GridAtom>
          <LabelAtom htmlFor="">
            <strong>Regimes</strong>
          </LabelAtom>
          <FormGroup>
            <GridAtom gap={1}>
              <CheckBoxAtom label="Tudo Incluído" onChangeCallback={() => {}} />
              <CheckBoxAtom
                label="Pequeno-almoço"
                onChangeCallback={() => {}}
              />
              <CheckBoxAtom
                label="Pequeno-almoço e almoço"
                onChangeCallback={() => {}}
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
              <CheckBoxAtom label="Jemaa El-Fna." onChangeCallback={() => {}} />
              <CheckBoxAtom
                label="Northern Medina"
                onChangeCallback={() => {}}
              />
              <CheckBoxAtom
                label="Southern Medina"
                onChangeCallback={() => {}}
              />
              <CheckBoxAtom label="Gueliz" onChangeCallback={() => {}} />
            </GridAtom>
          </FormGroup>
        </GridAtom>

        <GridAtom>
          <LabelAtom htmlFor="">
            <strong>Estado</strong>
          </LabelAtom>
          <FormGroup>
            <GridAtom gap={1}>
              <CheckBoxAtom label="OK" onChangeCallback={() => {}} />
              <CheckBoxAtom label="RQ" onChangeCallback={() => {}} />
            </GridAtom>
          </FormGroup>
        </GridAtom>
      </GridAtom>
    </CardAtom>
  );
};
