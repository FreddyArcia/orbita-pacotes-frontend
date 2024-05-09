import { FormGroup } from "@mui/material";
import {
  CardAtom,
  CheckBoxAtom,
  GridAtom,
  InputTextAtom,
  LabelAtom,
  SelectAtom,
  TitleAndActionBtnAtom,
} from "../../../../../atoms";
import { RangeScheduleAtom } from "../../../../../atoms/range/schedule";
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
            <strong>Horário</strong>
          </LabelAtom>
          <RangeScheduleAtom label="Ida" />
          <RangeScheduleAtom label="Volta" />
        </GridAtom>

        <GridAtom>
          <LabelAtom htmlFor="">
            <strong>Escalas</strong>
          </LabelAtom>
          <FormGroup>
            <GridAtom gap={1}>
              <CheckBoxAtom label="1 Escala" onChangeCallback={() => {}} />
              <CheckBoxAtom label="2 Escalas" onChangeCallback={() => {}} />
            </GridAtom>
          </FormGroup>
        </GridAtom>

        <GridAtom>
          <LabelAtom htmlFor="">
            <strong>Bagagem</strong>
          </LabelAtom>
          <FormGroup>
            <GridAtom gap={1}>
              <CheckBoxAtom label="Com bagagem" onChangeCallback={() => {}} />
              <CheckBoxAtom label="Sem bagagem" onChangeCallback={() => {}} />
            </GridAtom>
          </FormGroup>
        </GridAtom>

        <GridAtom>
          <LabelAtom htmlFor="">
            <strong>Tarifa</strong>
          </LabelAtom>
          <FormGroup>
            <GridAtom gap={1}>
              <CheckBoxAtom
                label="Tarifa flexível"
                onChangeCallback={() => {}}
              />
              <CheckBoxAtom
                label="Tarifa não flexível"
                onChangeCallback={() => {}}
              />
            </GridAtom>
          </FormGroup>
        </GridAtom>

        <GridAtom>
          <LabelAtom htmlFor="">
            <strong>Partida até</strong>
          </LabelAtom>
          <GridAtom gap={1}>
            <SelectAtom
              options={[{ option: "a", value: "a" }]}
              placeholder="Selecionar"
            />
          </GridAtom>
        </GridAtom>
      </GridAtom>
    </CardAtom>
  );
};
