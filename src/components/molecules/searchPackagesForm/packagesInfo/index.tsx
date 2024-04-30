import {
  GridAtom,
  LabelAtom,
  OptionsSelectAtomIt,
  SelectAtom,
  TitleAtom,
} from "../../../atoms";
import InputDate from "../../../atoms/inputDate";
import { formattedDate } from "../../../atoms/inputDate/hook";
import { CustomDayClassNameItem, DayValue } from "../..";
import { CircularProgress, FormHelperText } from "@mui/material";
import { DestinationFieldMolecule } from "./destinationField";
import numbersData from "./destinationField/data/testData_number_of_nights.json";
import { useEffect, useState } from "react";
import { FormDataAtom } from "@/store/packages/formDataAtom";
import {
  CheckInDates,
  Continent,
  Destinations,
  ProductDetailsResponse,
} from "@/api/packages/filterAndSearch/type";
import useProcessContinents from "../hooks/useProcessContinents";
import AutocompletePackages from "./destinationField/components/autocomplete/AutocompleteAtom";
import { handlePackSelected } from "../lib/handlePackSelected";
import { handleDestinySelected } from "../lib/handleDestinySelected";
import "./style.css";
import { clearStrings } from "@/utils";
import { calculateMissingDays } from "../lib/calculateMissingDays";

interface PackagesInfoModuleProps {
  cleanValue?: boolean;
  error?: boolean;
  setFieldsData?: any;
  fieldsData?: FormDataAtom;
  destinyPackData: Array<Continent>;
}

export const PackagesInfoModule = ({
  cleanValue,
  error,
  fieldsData,
  destinyPackData,
}: PackagesInfoModuleProps) => {
  const [mergedData, loading] = useProcessContinents(destinyPackData);

  const [destinyForm, setDestinyForm] = useState<Destinations | null>(null);
  const [packForm, setPackForm] = useState<ProductDetailsResponse | null>(null);

  const [dataToExitPoint, setDataToExitPoint] = useState<
    OptionsSelectAtomIt[] | null
  >(null);
  const [dataToNights, setDataToNights] = useState<
    OptionsSelectAtomIt[] | null
  >(null);
  const [dataStartingDay, setDataStartingDay] = useState<
    CustomDayClassNameItem[] | null
  >(null);

  const [missingDays, setMissingDays] = useState<CustomDayClassNameItem[]>([]);

  const idFieldDisabled = !fieldsData?.destination;

  const handleExitPoint = (data: string, packForm: ProductDetailsResponse) => {
    const newData = packForm.check_in_dates
      .filter((item: CheckInDates) => clearStrings(item.origin) === data)
      .map((item) => {
        const parts = item.date.split("-");
        const [year, month, day] = parts.map(Number);

        return {
          year,
          month,
          day,
          className: "PossibleDay",
        };
      });
    setDataStartingDay(newData);
    calculateMissingDays(newData, setMissingDays);
  };

  useEffect(() => {
    if (dataStartingDay) {
      console.log(
        "[dataStartingDay]",
        dataStartingDay[0],
        dataStartingDay[dataStartingDay.length - 1]
      );
    }
  }, [dataStartingDay]);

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
        <GridAtom style={{ flex: 1, minWidth: 200 }}>
          <LabelAtom htmlFor="destination" important={true}>
            Destino
          </LabelAtom>
          <DestinationFieldMolecule
            callBack={(data) => {
              handleDestinySelected(data, setDestinyForm);
            }}
            error={error!}
            value={destinyForm}
            fullValue={mergedData}
          />
        </GridAtom>
        <GridAtom style={{ flex: 2, minWidth: 200 }}>
          <LabelAtom htmlFor="destination" important={true}>
            Pacote
          </LabelAtom>
          <AutocompletePackages
            packages={destinyForm?.packages!}
            callBack={(data) => {
              handlePackSelected(data, setDataToExitPoint, setDataToNights, setPackForm);
            }}
          />
        </GridAtom>
        <GridAtom style={{ flex: 1, minWidth: 200 }}>
          <LabelAtom
            htmlFor="exit_point"
            important={true}
            disabled={!dataToExitPoint}
          >
            Local de Partida
          </LabelAtom>
          <SelectAtom
            disabled={!dataToExitPoint}
            id="exit_point"
            placeholder="Selecionar"
            options={dataToExitPoint ?? []}
            onChangeCallback={(data: string) => {
              handleExitPoint(data, packForm!);
            }}
          />
        </GridAtom>
        <GridAtom style={{ flex: 1, minWidth: 200 }}>
          <LabelAtom
            htmlFor="starting_day_input"
            important={true}
            disabled={!dataStartingDay}
          >
            Data de Partida
          </LabelAtom>
          {dataStartingDay && missingDays ? (
            <InputDate
              id="starting_day_input"
              minimumDate={dataStartingDay[0]}
              maximumDate={dataStartingDay[dataStartingDay.length - 1]}
              disabled={!dataStartingDay}
              defaultValue={dataStartingDay[0]}
              disabledDays={missingDays}
              customDaysClassName={dataStartingDay}
              onChangeCallback={(value: DayValue) => {
                console.log(formattedDate(value!));
              }}
            />
          ) : (
            <InputDate
              disabled={true}
              onChangeCallback={(value: DayValue) => {
                console.log(formattedDate(value!));
              }}
            />
          )}

          {error && !fieldsData?.starting_date && (
            <FormHelperText style={{ color: "rgb(211, 47, 47)" }}>
              Error
            </FormHelperText>
          )}
        </GridAtom>

        <GridAtom style={{ flex: 1, minWidth: 200 }}>
          <LabelAtom
            htmlFor="number_of_nights"
            important={true}
            disabled={idFieldDisabled}
          >
            Número de Noites
          </LabelAtom>
          <SelectAtom
            disabled={!dataToNights}
            erroForm={error}
            important={true}
            cleanValue={cleanValue}
            id="number_of_nights"
            placeholder="Selecionar"
            options={dataToNights! ?? []}
            onChangeCallback={(value: string) => console.log(parseInt(value))}
          />
        </GridAtom>
        <GridAtom style={{ flex: 2, minWidth: 200 }}>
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
            onChangeCallback={(value: string) => console.log(parseInt(value))}
          />
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export default PackagesInfoModule;
