import { GridAtom, LabelAtom, SelectAtom, TitleAtom } from "../../../atoms";
import InputDate from "../../../atoms/inputDate";
import { formattedDate, parseDateToDayValue } from "../../../atoms/inputDate/hook";
import { DayValue } from "../..";
import { FormHelperText } from "@mui/material";
import { DestinationFieldMolecule } from "./destinationField";
import europaCoutriData from "./destinationField/data/testData_exit_point.json";
import numbersData from "./destinationField/data/testData_number_of_nights.json";
import { useEffect, useState } from "react";
import { FormDataAtom } from "@/store/packages/formDataAtom";
import { PackagesDestination } from "@/api/packages/detinationField/type";

interface PackagesInfoModuleProps {
  cleanValue?: boolean;
  error?: boolean;
  setFieldsData?: any;
  fieldsData?: FormDataAtom;
}

export const PackagesInfoModule = ({
  cleanValue,
  error,
  setFieldsData,
  fieldsData,
}: PackagesInfoModuleProps) => {
  const [fullValue, setFullValue] = useState<PackagesDestination | null>(null);

  const handleInputChange = (newValue: any, label: string) => {
    setFieldsData({ ...fieldsData, [label]: newValue });
  };

  const handreSetValue = (value: PackagesDestination) => {
    setFullValue(value);
    setFieldsData({ ...fieldsData, destination: {name: value.package, operator: value.operator, value: value.id} });
  };

  const idFieldDisabled = !fieldsData?.destination;

  useEffect(() => {
    setFullValue(null);
  }, [cleanValue]);

  return (
    <GridAtom direction="row" gap={3}>
      <GridAtom xs={12}>
        <TitleAtom type="h2">Pacotes</TitleAtom>
      </GridAtom>

      <GridAtom direction="row" gap={2}>
        <GridAtom lg={2} md={5.8} sm={4}>
          <LabelAtom htmlFor="destination" important={true}>
            Destino
          </LabelAtom>
          <DestinationFieldMolecule
            error={error!}
            value={fieldsData?.destination!}
            fullValue={fullValue!}
            setValue={(value: PackagesDestination) => {
              handreSetValue(value);
            }}
          />
        </GridAtom>

        <GridAtom lg={2} md={5.8} sm={4}>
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

        <GridAtom lg={2} md={5.8} sm={4}>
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
            placeholder="Destination"
            options={europaCoutriData}
            defaultValue={fieldsData?.exit_point!}
            onChangeCallback={(value: string) =>
              handleInputChange(value, "exit_point")
            }
          />
        </GridAtom>

        <GridAtom lg={2} md={5.8} sm={4}>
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
            placeholder="Destination"
            options={numbersData}
            defaultValue={fieldsData ? fieldsData?.number_of_nights.toString() : '1'}
            onChangeCallback={(value: string) =>
              handleInputChange(parseInt(value), "number_of_nights")
            }
          />
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export default PackagesInfoModule;
