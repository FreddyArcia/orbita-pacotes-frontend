import { FormGroup } from "@mui/material";
import {
  CardAtom,
  GridAtom,
  InputCheckBoxAtom,
  InputTextAtom,
  LabelAtom,
  TitleAndActionBtnAtom,
} from "@/components/atoms";
import { RangePriceAtom } from "@/components/atoms/range/price";
import useWindowSize from "@/hooks/useWindowSize";

export const FiltersSidebar = () => {
  const { width } = useWindowSize();

  if (width <= 768) {
    return;
  }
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
          <InputTextAtom
            onChangeCallback={() => {}}
            field={{
              placeholder: "e.g. 2909924"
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
              <InputCheckBoxAtom
                name="zone"
                options={[
                  { option: "5 estrelas", value: "5" },
                  { option: "4 estrelas", value: "4" },
                  { option: "3 estrelas", value: "3" },
                  { option: "2 estrelas", value: "2" },
                  { option: "1 estrelas", value: "1" },
                ]}
                onChangeCallback={() => {}}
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
              <InputCheckBoxAtom
                name="zone"
                options={[
                  { option: "Tudo Incluído", value: "1" },
                  { option: "Pequeno-almoço", value: "2" },
                  { option: "Pequeno-almoço e almoço", value: "3" },
                ]}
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
              <InputCheckBoxAtom
                name="zone"
                options={[
                  { option: "Jemaa El-Fna", value: "1" },
                  { option: "Northern Medina", value: "2" },
                  { option: "Southern Medina", value: "3" },
                  { option: "Gueliz", value: "4" },
                ]}
                onChangeCallback={() => {}}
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
              <InputCheckBoxAtom
                name="state"
                options={[
                  { option: "OK", value: "ok" },
                  { option: "RQ", value: "rq" },
                ]}
                onChangeCallback={() => {}}
              />
            </GridAtom>
          </FormGroup>
        </GridAtom>
      </GridAtom>
    </CardAtom>
  );
};
