import {
  GridAtom,
  TitleAtom,
  LabelAtom,
  SelectAtom,
  InputTextAtom,
  RangeCalendarAtom,
} from "../../../atoms";
import { ComparatorFormData } from "../../../organisms/comparatorForm-Old";
import { useEffect } from "react";
import { formattedDate, parseDateString } from "../../../atoms/inputDate/hook";
import { DayRange } from "../../modern-calendar-datepicker";

type HousingInfoMoleculeType = {
  cleanValue?: boolean;
  error?: boolean;
  setFieldsData?: any;
  fieldsData?: ComparatorFormData;
};

export const pension_type_options = [
  { option: "Só alojamento", value: "RO" },
  { option: "Pequeno-almoço", value: "BB" },
  { option: "Meia pensão", value: "HB" },
  { option: "Pensão completa", value: "FB" },
  { option: "Tudo incluído", value: "AI" },
];

const HotelInfoMolecule = ({
  cleanValue,
  error,
  setFieldsData,
  fieldsData,
}: HousingInfoMoleculeType) => {

  useEffect(() => {
    console.log(fieldsData);
  }, [fieldsData]);
  

  return (
    <GridAtom direction="row" gap={3}>
      <GridAtom xs={12}>
        <TitleAtom type="h2">Detalhes da Acomomodaçāo</TitleAtom>
      </GridAtom>
      <GridAtom direction="row" gap={2}>
        <GridAtom lg={2} md={5.8} sm={4}>
          <LabelAtom htmlFor="hotel_input" important={true}>
            Hotel
          </LabelAtom>
          <InputTextAtom
            cleanValue={cleanValue}
            important={true}
            erroForm={error}
            id="hotel_input"
            placeholder="e.g. Riviera Hotel"
            defaultValue={fieldsData?.hotel}
            onChangeCallback={(value: string | number) =>
              setFieldsData({ ...fieldsData, hotel: value })
            }
          />
        </GridAtom>

        <GridAtom lg={2} md={5.8} sm={4}>
          <LabelAtom htmlFor="country_input" important={true}>
            País
          </LabelAtom>
          <InputTextAtom
            cleanValue={cleanValue}
            important={true}
            erroForm={error}
            id="country_input"
            placeholder="e.g. Riviera Hotel"
            defaultValue={fieldsData?.country}
            onChangeCallback={(value: string | number) =>
              setFieldsData({ ...fieldsData, country: value })
            }
          />
        </GridAtom>

        <GridAtom lg={2} md={5.8} sm={4}>
          <LabelAtom htmlFor="region_input" important={true}>
            Regiāo
          </LabelAtom>
          <InputTextAtom
            cleanValue={cleanValue}
            important={true}
            erroForm={error}
            id="region_input"
            placeholder="e.g. Portugal"
            defaultValue={fieldsData?.region}
            onChangeCallback={(value: string | number) =>
              setFieldsData({ ...fieldsData, region: value })
            }
          />
        </GridAtom>
        <GridAtom lg={2.5} md={5.8} sm={6} nameClass="contentDatePicker">
          <LabelAtom htmlFor="ckeck_out_input" important={true}>
            Ckeck-in / Ckeck-out
          </LabelAtom>
          <RangeCalendarAtom
            repeatValue={false}
            defaultValue={{
              from: fieldsData?.checkInDate ? parseDateString(fieldsData?.checkInDate?.toString()) : null,
              to: fieldsData?.checkOutDate ? parseDateString(fieldsData?.checkOutDate?.toString()) : null,
            }}
            cleanValue={cleanValue}
            minimumDate={"today"}
            onChangeCallback={(value: DayRange) => {
              setFieldsData({
                ...fieldsData,
                checkInDate: formattedDate(value.from!),
                checkOutDate: formattedDate(value.to!),
              });
              console.log("value", value);
            }}
          />
        </GridAtom>
        <GridAtom lg={2} md={5.8} sm={6}>
          <LabelAtom htmlFor="pension_type_select">Regime Pensāo</LabelAtom>
          <SelectAtom
            cleanValue={cleanValue}
            id="pension_type_select"
            placeholder="Nenhum"
            options={pension_type_options}
            defaultValue={fieldsData?.pensionType}
            onChangeCallback={(value: string) =>
              setFieldsData({ ...fieldsData, pensionType: value })
            }
          />
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export default HotelInfoMolecule;
