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
          important={true}
          erroForm={false}
          id="if_nome"
          type="text"
          placeholder="e.g. João"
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
          important={true}
          erroForm={false}
          id="if_lastNome"
          type="text"
          placeholder="e.g. Santos"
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
        <LabelAtom htmlFor="if_company" important={true}>Empresa</LabelAtom>
        <InputTextAtom
          important={true}
          erroForm={false}
          id="if_company"
          type="text"
          placeholder="e.g. Orbita Viagens"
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
        <LabelAtom htmlFor="if_nif" important={true}>NIF</LabelAtom>
        <InputTextAtom
          important={true}
          erroForm={false}
          id="if_nif"
          type="text"
          placeholder="e.g. 000000"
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
          id="if_country"
          type="text"
          placeholder="e.g. Orbita Viagens"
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
          important={true}
          erroForm={false}
          id="if_address"
          type="mail"
          placeholder="e.g. modara da rua, nome da companhia"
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
          important={true}
          erroForm={false}
          id="if_city"
          type="text"
          placeholder="e.g. Porto"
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
          important={true}
          erroForm={false}
          id="if_zip_code"
          type="text"
          placeholder="e.g. 1600-239"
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
