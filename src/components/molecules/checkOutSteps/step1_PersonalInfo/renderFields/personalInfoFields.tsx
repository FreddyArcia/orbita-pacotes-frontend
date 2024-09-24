import { GridAtom, InputTextAtom, LabelAtom } from "../../../../atoms";
import { FormContextType } from "../../../../organisms/checkOut/type";
import DatePicker, { DayValue } from "../../../modern-calendar-datepicker";
import { handleDateFormat } from "../hook";

export const PersonalInfoFields = ({
  formData,
  upDateFormData,
}: FormContextType) => {
  const handleChangeCallback = (newValue: any, label: string) => {
    upDateFormData({
      ...formData,
      holder: { ...formData?.holder, [label]: newValue as string },
    });
  };

  return (
    <GridAtom direction="row" gap={4} style={{ maxWidth: 1000 }}>
      <GridAtom style={{ flex: "calc(25% - 24px)" }}>
        <LabelAtom htmlFor="ip_name" important={true}>
          Nome
        </LabelAtom>
        <InputTextAtom
          field={{
            id: "ip_name",
            important: true,
            placeholder: "e.g. João",
          }}
          erroForm={false}
          type="text"
          defaultValue={formData?.holder?.name}
          onChangeCallback={(e) => {
            handleChangeCallback(e as string, "name");
          }}
        />
      </GridAtom>

      <GridAtom style={{ flex: "calc(25% - 24px)" }}>
        <LabelAtom htmlFor="ip_last_name" important={true}>
          Apellido
        </LabelAtom>
        <InputTextAtom
          field={{
            id: "ip_last_name",
            placeholder: "e.g. Santos",
            important: true,
          }}
          erroForm={false}
          type="text"
          defaultValue={formData?.holder?.last_name}
          onChangeCallback={(e) => {
            handleChangeCallback(e as string, "last_name");
          }}
        />
      </GridAtom>

      <GridAtom style={{ flex: "calc(25% - 24px)" }}>
        <LabelAtom htmlFor="ip_company">Empresa</LabelAtom>
        <InputTextAtom
          field={{
            id: "ip_company",
            placeholder: "e.g. Orbita Viagens",
          }}
          type="text"
          defaultValue={formData?.holder?.company}
          onChangeCallback={(e) => {
            handleChangeCallback(e as string, "company");
          }}
        />
      </GridAtom>

      <GridAtom
        className="contentDatePicker"
        style={{ flex: "calc(25% - 24px)" }}
      >
        <LabelAtom htmlFor="ip_birthdate" important={true}>
          Data de Nascimento
        </LabelAtom>
        <DatePicker
          value={handleDateFormat(formData?.holder?.birthdate!)}
          onChange={(value: DayValue) => {
            let decoder = `${value?.year}-${value?.month
              .toString()
              .padStart(2, "0")}-${value?.day.toString().padStart(2, "0")}`;
            handleChangeCallback(decoder, "birthdate");
          }}
          inputPlaceholder="DD/MM/AA"
          shouldHighlightWeekends
        />
      </GridAtom>

      <GridAtom style={{ flex: "calc(25% - 24px)" }}>
        <LabelAtom htmlFor="ip_email" important={true}>
          E-mail
        </LabelAtom>
        <InputTextAtom
          field={{
            id: "ip_email",
            placeholder: "e.g. orbita@orbitaviagens.com",
            important: true,
          }}
          erroForm={false}
          type="mail"
          defaultValue={formData?.holder?.email}
          onChangeCallback={(e) => {
            handleChangeCallback(e as string, "email");
          }}
        />
      </GridAtom>

      <GridAtom style={{ flex: "calc(25% - 24px)" }}>
        <LabelAtom htmlFor="ip_phone_number" important={true}>
          Telefone
        </LabelAtom>
        <InputTextAtom
          field={{
            id: "ip_phone_number",
            placeholder: "e.g. +351 253 924 243",
            important: true,
          }}
          erroForm={false}
          type="text"
          defaultValue={formData?.holder?.phone_number}
          onChangeCallback={(e) => {
            handleChangeCallback(e as string, "phone_number");
          }}
        />
      </GridAtom>

      <GridAtom style={{ flex: "calc(25% - 24px)" }}>
        <LabelAtom htmlFor="ip_zip_code" important={true}>
          Código-Postal
        </LabelAtom>
        <InputTextAtom
          field={{
            id: "ip_zip_code",
            placeholder: "e.g. 1600-239",
            important: true,
          }}
          erroForm={false}
          type="text"
          defaultValue={formData?.holder?.zip_code}
          onChangeCallback={(e) => {
            handleChangeCallback(e as string, "zip_code");
          }}
        />
      </GridAtom>
    </GridAtom>
  );
};
