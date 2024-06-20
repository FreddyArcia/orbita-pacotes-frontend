import { FormGroup } from "@mui/material";
import {
  CardAtom,
  InputCheckBoxAtom,
  GridAtom,
  InputTextAtom,
  LabelAtom,
  TitleAndActionBtnAtom,
} from "@/components/atoms";
import { RangePriceAtom } from "@/components/atoms/range/price";
import { useEffect, useState } from "react";

export const FiltersSidebar = () => {
  const [windowSize, setWindowSize] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowSize(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (windowSize <= 768) {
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
            placeholder="e.g. 2909924"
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
              {/* <InputCheckBoxAtom label="5 estrelas" onChangeCallback={() => {}} />
              <InputCheckBoxAtom label="4 estrelas" onChangeCallback={() => {}} />
              <InputCheckBoxAtom label="3 estrelas" onChangeCallback={() => {}} />
              <InputCheckBoxAtom label="2 estrelas" onChangeCallback={() => {}} />
              <InputCheckBoxAtom label="1 estrela" onChangeCallback={() => {}} /> */}
            </GridAtom>
          </FormGroup>
        </GridAtom>

        <GridAtom>
          <LabelAtom htmlFor="">
            <strong>Regimes</strong>
          </LabelAtom>
          <FormGroup>
            <GridAtom gap={1}>
              {/* <InputCheckBoxAtom label="Tudo Incluído" onChangeCallback={() => {}} />
              <InputCheckBoxAtom
                label="Pequeno-almoço"
                onChangeCallback={() => {}}
              />
              <InputCheckBoxAtom
                label="Pequeno-almoço e almoço"
                onChangeCallback={() => {}}
              /> */}
            </GridAtom>
          </FormGroup>
        </GridAtom>

        <GridAtom>
          <LabelAtom htmlFor="">
            <strong>Zona</strong>
          </LabelAtom>
          <FormGroup>
            <GridAtom gap={1}>
              {/* <InputCheckBoxAtom label="Jemaa El-Fna." onChangeCallback={() => {}} />
              <InputCheckBoxAtom
                label="Northern Medina"
                onChangeCallback={() => {}}
              />
              <InputCheckBoxAtom
                label="Southern Medina"
                onChangeCallback={() => {}}
              />
              <InputCheckBoxAtom label="Gueliz" onChangeCallback={() => {}} /> */}
            </GridAtom>
          </FormGroup>
        </GridAtom>

        <GridAtom>
          <LabelAtom htmlFor="">
            <strong>Estado</strong>
          </LabelAtom>
          <FormGroup>
            <GridAtom gap={1}>
              {/* <InputCheckBoxAtom label="OK" onChangeCallback={() => {}} />
              <InputCheckBoxAtom label="RQ" onChangeCallback={() => {}} /> */}
            </GridAtom>
          </FormGroup>
        </GridAtom>
      </GridAtom>
    </CardAtom>
  );
};
