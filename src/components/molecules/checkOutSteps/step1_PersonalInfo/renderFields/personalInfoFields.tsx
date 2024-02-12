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
          important={true}
          erroForm={false}
          id="ip_name"
          type="text"
          placeholder="e.g. João"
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
          important={true}
          erroForm={false}
          id="ip_last_name"
          type="text"
          placeholder="e.g. Santos"
          defaultValue={formData?.holder?.last_name}
          onChangeCallback={(e) => {
            handleChangeCallback(e as string, "last_name");
          }}
        />
      </GridAtom>

      <GridAtom style={{ flex: "calc(25% - 24px)" }}>
        <LabelAtom htmlFor="ip_company">Empresa</LabelAtom>
        <InputTextAtom
          id="ip_company"
          type="text"
          placeholder="e.g. Orbita Viagens"
          defaultValue={formData?.holder?.company}
          onChangeCallback={(e) => {
            handleChangeCallback(e as string, "company");
          }}
        />
      </GridAtom>

      <GridAtom nameClass="contentDatePicker" style={{ flex: "calc(25% - 24px)" }}>
        <LabelAtom htmlFor="ip_birthdate" important={true}>
          Data de Nascimento
        </LabelAtom>
        <DatePicker
            value={handleDateFormat(formData?.holder?.birthdate!)}
            onChange={(value: DayValue) => {
              let decoder = `${value?.year}-${value?.month.toString().padStart(2, '0')}-${value?.day.toString().padStart(2, '0')}`;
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
          important={true}
          erroForm={false}
          id="ip_email"
          type="mail"
          placeholder="e.g. orbita@orbitaviagens.com"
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
          important={true}
          erroForm={false}
          id="ip_phone_number"
          type="text"
          placeholder="e.g. +351 253 924 243"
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
          important={true}
          erroForm={false}
          id="ip_zip_code"
          type="text"
          placeholder="e.g. 1600-239"
          defaultValue={formData?.holder?.zip_code}
          onChangeCallback={(e) => {
            handleChangeCallback(e as string, "zip_code");
          }}
        />
      </GridAtom>
    </GridAtom>
  );
};
