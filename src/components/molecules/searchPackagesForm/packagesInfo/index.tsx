import { GridAtom, LabelAtom, SelectAtom, TitleAtom } from "../../../atoms";
import InputDate from "../../../atoms/inputDate";
import {
  formattedDate,
  parseDateToDayValue,
} from "../../../atoms/inputDate/hook";
import { DayValue } from "../..";
import { CircularProgress, FormHelperText } from "@mui/material";
import { DestinationFieldMolecule } from "./destinationField";
import europaCoutriData from "./destinationField/data/testData_exit_point.json";
import numbersData from "./destinationField/data/testData_number_of_nights.json";
import { useEffect, useState } from "react";
import { FormDataAtom } from "@/store/packages/formDataAtom";
import { Continent, Destinations } from "@/api/packages/filterAndSearch/type";
import useProcessContinents from "../hooks/useProcessContinents";

interface PackagesInfoModuleProps {
  cleanValue?: boolean;
  error?: boolean;
  setFieldsData?: any;
  fieldsData?: FormDataAtom;
  destinyPackData: Array<Continent>;
}

interface DestinySelected {}

export const PackagesInfoModule = ({
  cleanValue,
  error,
  setFieldsData,
  fieldsData,
  destinyPackData,
}: PackagesInfoModuleProps) => {
  const [destinySelected, setDestinySelected] =
    useState<DestinySelected | null>(null);

  const handleInputChange = (newValue: any, label: string) => {
    setFieldsData({ ...fieldsData, [label]: newValue });
  };

  const [mergedData, loading] = useProcessContinents(destinyPackData);

  const idFieldDisabled = !fieldsData?.destination;

  const handleCallBack = (data: Destinations) => {
    console.log('[handleCallBack]', data)
  };

  useEffect(() => {
    if (mergedData && !loading) {
      console.log("[mergedData]", mergedData);
    }
  }, [loading]);

  if (loading) {
    return (
      <GridAtom>
        <CircularProgress />
      </GridAtom>
    );
  }

  return (
    <GridAtom direction="row" gap={3}>
      <GridAtom xs={12}>
        <TitleAtom type="h2">Pacotes</TitleAtom>
      </GridAtom>

      <GridAtom direction="row" gap={2}>
        <GridAtom style={{ flex: 1 }}>
          <LabelAtom htmlFor="destination" important={true}>
            Destino
          </LabelAtom>
          <DestinationFieldMolecule
            callBack={handleCallBack}
            error={error!}
            value={destinySelected}
            fullValue={mergedData}
            setValue={(value: DestinySelected) => {
              setDestinySelected(value);
            }}
          />
        </GridAtom>
        <GridAtom style={{ flex: 1 }}>
          <LabelAtom htmlFor="destination" important={true}>
            Pacote
          </LabelAtom>
          <SelectAtom
            disabled={idFieldDisabled}
            erroForm={error}
            important={true}
            cleanValue={cleanValue}
            id="exit_point"
            placeholder="Selecionar"
            options={europaCoutriData}
            defaultValue={fieldsData?.exit_point}
            onChangeCallback={(value: string) =>
              handleInputChange(value, "exit_point")
            }
          />
        </GridAtom>
        <GridAtom style={{ flex: 1 }}>
          <LabelAtom
            htmlFor="exit_point"
            important={true}
            disabled={idFieldDisabled}
          >
            Local de Partida
          </LabelAtom>
          <SelectAtom
            disabled={idFieldDisabled}
            erroForm={error}
            important={true}
            cleanValue={cleanValue}
            id="exit_point"
            placeholder="Selecionar"
            options={europaCoutriData}
            defaultValue={fieldsData?.exit_point}
            onChangeCallback={(value: string) =>
              handleInputChange(value, "exit_point")
            }
          />
        </GridAtom>
        <GridAtom style={{ flex: 1 }}>
          <LabelAtom
            htmlFor="hotel_input"
            important={true}
            disabled={idFieldDisabled}
          >
            Data de Partida
          </LabelAtom>
          <InputDate
            minimumDate={"today"}
            disabled={idFieldDisabled}
            onChangeCallback={(value: DayValue) => {
              handleInputChange(formattedDate(value!), "starting_date");
            }}
            defaultValue={
              fieldsData?.starting_date
                ? parseDateToDayValue(fieldsData?.starting_date)
                : null
            }
          />
          {error && !fieldsData?.starting_date && (
            <FormHelperText style={{ color: "rgb(211, 47, 47)" }}>
              Error
            </FormHelperText>
          )}
        </GridAtom>

        <GridAtom style={{ flex: 1 }}>
          <LabelAtom
            htmlFor="number_of_nights"
            important={true}
            disabled={idFieldDisabled}
          >
            Número de Noites
          </LabelAtom>
          <SelectAtom
            disabled={idFieldDisabled}
            erroForm={error}
            important={true}
            cleanValue={cleanValue}
            id="number_of_nights"
            placeholder="Selecionar"
            options={numbersData}
            defaultValue={
              fieldsData ? fieldsData?.number_of_nights.toString() : "1"
            }
            onChangeCallback={(value: string) =>
              handleInputChange(parseInt(value), "number_of_nights")
            }
          />
        </GridAtom>
        <GridAtom style={{ flex: 1 }}>
          <LabelAtom
            htmlFor="distribution"
            important={true}
            disabled={idFieldDisabled}
          >
            Distribuição
          </LabelAtom>
          <SelectAtom
            disabled={idFieldDisabled}
            erroForm={error}
            important={true}
            cleanValue={cleanValue}
            id="distribution"
            placeholder="Selecionar"
            options={numbersData}
            defaultValue={
              fieldsData ? fieldsData?.number_of_nights.toString() : "1"
            }
            onChangeCallback={(value: string) =>
              handleInputChange(parseInt(value), "distribution")
            }
          />
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export default PackagesInfoModule;
