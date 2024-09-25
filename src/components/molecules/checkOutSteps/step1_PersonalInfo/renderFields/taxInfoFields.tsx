import { GridAtom, LabelAtom, InputTextAtom } from "../../../../atoms";
import { FormContextType } from "../../../../organisms/checkOut/type";

export const TaxInfoFields = ({
  formData,
  upDateFormData,
}: FormContextType) => {
  return (
    <GridAtom direction="row" gap={4} style={{ maxWidth: 1000 }}>
      <GridAtom style={{ flex: "calc(25% - 24px)" }}>
        <LabelAtom htmlFor="if_nome" important={true}>
          Nome
        </LabelAtom>
        <InputTextAtom
          field={{
            id: "if_nome",
            placeholder: "e.g. João",
            important: true,
          }}
          erroForm={false}
          type="text"
          defaultValue={formData?.tax_info?.name}
          onChangeCallback={(e) => {
            upDateFormData({
              ...formData,
              tax_info: {
                ...formData?.tax_info,
                name: e as string,
              },
            });
          }}
        />
      </GridAtom>

      <GridAtom style={{ flex: "calc(25% - 24px)" }}>
        <LabelAtom htmlFor="if_lastNome" important={true}>
          Apellido
        </LabelAtom>
        <InputTextAtom
          field={{
            id: "if_lastNome",
            placeholder: "e.g. Santos",
            important: true,
          }}
          erroForm={false}
          type="text"
          defaultValue={formData?.tax_info?.last_name}
          onChangeCallback={(e) => {
            upDateFormData({
              ...formData,
              tax_info: {
                ...formData?.tax_info,
                last_name: e as string,
              },
            });
          }}
        />
      </GridAtom>

      <GridAtom style={{ flex: "calc(25% - 24px)" }}>
        <LabelAtom htmlFor="if_company" important={true}>
          Empresa
        </LabelAtom>
        <InputTextAtom
          field={{
            id: "if_company",
            placeholder: "e.g. Orbita Viagens",
            important: true,
          }}
          erroForm={false}
          type="text"
          defaultValue={formData?.tax_info?.company}
          onChangeCallback={(e) => {
            upDateFormData({
              ...formData,
              tax_info: { ...formData?.tax_info, company: e as string },
            });
          }}
        />
      </GridAtom>

      <GridAtom style={{ flex: "calc(25% - 24px)" }}>
        <LabelAtom htmlFor="if_nif" important={true}>
          NIF
        </LabelAtom>
        <InputTextAtom
          field={{
            id: "if_nif",
            placeholder: "e.g. 000000",
            important: true,
          }}
          erroForm={false}
          type="text"
          defaultValue={formData?.tax_info?.nif}
          onChangeCallback={(e) => {
            upDateFormData({
              ...formData,
              tax_info: { ...formData?.tax_info, nif: e as string },
            });
          }}
        />
      </GridAtom>

      <GridAtom style={{ flex: "calc(25% - 24px)" }}>
        <LabelAtom htmlFor="if_country" important={true}>
          País
        </LabelAtom>
        <InputTextAtom
          type="text"
          field={{
            id: "if_country",
            placeholder: "e.g. Orbita Viagens",
            important: true,
          }}
          defaultValue={formData?.tax_info?.country}
          onChangeCallback={(e) => {
            upDateFormData({
              ...formData,
              tax_info: {
                ...formData?.tax_info,
                country: e as string,
              },
            });
          }}
        />
      </GridAtom>
      <GridAtom style={{ flex: "calc(25% - 24px)" }}>
        <LabelAtom htmlFor="if_address" important={true}>
          Morada
        </LabelAtom>
        <InputTextAtom
          field={{
            id: "if_address",
            placeholder: "e.g. modara da rua, nome da companhia",
            important: true,
          }}
          erroForm={false}
          type="mail"
          defaultValue={formData?.tax_info?.address}
          onChangeCallback={(e) => {
            upDateFormData({
              ...formData,
              tax_info: {
                ...formData?.tax_info,
                address: e as string,
              },
            });
          }}
        />
      </GridAtom>
      <GridAtom style={{ flex: "calc(25% - 24px)" }}>
        <LabelAtom htmlFor="if_city" important={true}>
          Cidade
        </LabelAtom>
        <InputTextAtom
          field={{
            id: "if_city",
            placeholder: "e.g. Porto",
            important: true,
          }}
          erroForm={false}
          type="text"
          defaultValue={formData?.tax_info?.city}
          onChangeCallback={(e) => {
            upDateFormData({
              ...formData,
              tax_info: {
                ...formData?.tax_info,
                city: e as string,
              },
            });
          }}
        />
      </GridAtom>
      <GridAtom style={{ flex: "calc(25% - 24px)" }}>
        <LabelAtom htmlFor="if_zip_code" important={true}>
          Código-Postal
        </LabelAtom>
        <InputTextAtom
          field={{
            id: "if_zip_code",
            placeholder: "e.g. 1600-239",
            important: true,
            maxlength: 15
          }}
          erroForm={false}
          type="text"
          defaultValue={formData?.tax_info?.zip_code}
          onChangeCallback={(e) => {
            upDateFormData({
              ...formData,
              tax_info: {
                ...formData?.tax_info,
                zip_code: e as string,
              },
            });
          }}
        />
      </GridAtom>
    </GridAtom>
  );
};
