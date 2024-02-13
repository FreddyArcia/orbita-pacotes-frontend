import { useEffect } from "react";
import { GridAtom, LabelAtom, SelectAtom, TitleAtom } from "../../../atoms";
import { FieldsDataIt } from "..";
import InputDate from "../../../atoms/inputDate";
import { formattedDate, parseDateString } from "../../../atoms/inputDate/hook";
import { DayValue } from "../..";

interface PackagesInfoModuleProps {
  cleanValue?: boolean;
  error?: boolean;
  setFieldsData?: any;
  fieldsData?: FieldsDataIt;
}
export const PackagesInfoModule = ({
  cleanValue,
  error,
  setFieldsData,
  fieldsData,
}: PackagesInfoModuleProps) => {
  const handleInputChange = (newValue: any, label: string) => {
    setFieldsData({ ...fieldsData, [label]: newValue });
  };

  useEffect(() => {
    console.log(fieldsData, setFieldsData, error, cleanValue);
  }, [fieldsData]);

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
          <SelectAtom
            cleanValue={cleanValue}
            id="destination"
            placeholder="Destination"
            options={[{ option: "a", value: "a" }]}
            defaultValue={fieldsData?.destination}
            onChangeCallback={(value: string) =>
              handleInputChange(value, "destination")
            }
          />
        </GridAtom>
        <GridAtom lg={2} md={5.8} sm={4}>
          <LabelAtom htmlFor="hotel_input" important={true}>
            Data de Partida
          </LabelAtom>
          <InputDate
            onChangeCallback={(value: DayValue) => {
                handleInputChange(formattedDate(value!), "starting_date")
            }}
            defaultValue={
              fieldsData?.starting_date
                ? parseDateString(fieldsData?.starting_date)
                : null
            }
          />
        </GridAtom>
        <GridAtom lg={2} md={5.8} sm={4}>
          <LabelAtom htmlFor="exit_point" important={true}>
            Local de Partida
          </LabelAtom>
          <SelectAtom
            cleanValue={cleanValue}
            id="exit_point"
            placeholder="Destination"
            options={[{ option: "a", value: "a" }]}
            defaultValue={fieldsData?.exit_point}
            onChangeCallback={(value: string) =>
              handleInputChange(value, "exit_point")
            }
          />
        </GridAtom>

        <GridAtom lg={2} md={5.8} sm={4}>
          <LabelAtom htmlFor="number_of_nights" important={true}>
            Número de Noites
          </LabelAtom>
          <SelectAtom
            cleanValue={cleanValue}
            id="number_of_nights"
            placeholder="Destination"
            options={[{ option: "a", value: "a" }]}
            defaultValue={fieldsData?.number_of_nights}
            onChangeCallback={(value: string) =>
              handleInputChange(value, "number_of_nights")
            }
          />
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export default PackagesInfoModule;
