import { useContext, useEffect } from "react";
import {
  GridAtom,
  TitleAtom,
  AccordionAtom,
  CheckBoxAtom,
} from "../../../atoms";
import {
  GuestsInfoFields,
  TaxInfoFields,
  PersonalInfoFields,
} from "./renderFields";
import { Box } from "@mui/material";
import { useAtom } from "jotai";
import {
  HotelSelectedType,
  hotelSelectedDataAtom,
} from "../../../../store/hotelSelectedAtom";
import { CheckoutMainContext } from "../../../organisms/checkOut";
import { FormContextType } from "../../../organisms/checkOut/type";
import "./style.css";
import { Distribution } from "../../operatorRecommends/operatorCardResult/type";

const PersonalInfoMolecule = () => {
  const [hotelSelectedData] = useAtom<HotelSelectedType>(hotelSelectedDataAtom);
  const distributions = hotelSelectedData?.hotel?.distributions;

  const propsContext = useContext<FormContextType | undefined>(
    CheckoutMainContext
  );

  useEffect(() => {
    if (
      distributions &&
      Array.isArray(distributions) &&
      distributions.length > 0
    ) {
      const newGuestList = distributions.reduce((acc, item: Distribution) => {
        const room_id = item.rooms[0].id;
        const existingGuestIndex =
          propsContext?.formData?.room_detail?.findIndex(
            (guest) => guest.room_id === room_id
          ) ?? -1;
        if (existingGuestIndex === -1) {
          const newGuest = {
            room_id: room_id,
            room_name: item.rooms[0]?.room_type,
            guests: [],
          };
          acc.push(newGuest);
        }
        return acc;
      }, []);

      if (newGuestList.length > 0) {
        const updatedFormData = {
          ...propsContext?.formData,
          room_detail: newGuestList,
          search_result_id: hotelSelectedData?.search_result_id, 
          hotel_id: hotelSelectedData?.hotel?.hotel_id, 
        };

        propsContext?.upDateFormData(updatedFormData);
        console.log("[Distributions]", updatedFormData, newGuestList);
      }
    }
  }, [distributions, hotelSelectedData]);

  const handlePesquisarClick = () => {
    console.log("handlePesquisarClick", propsContext?.formData);
  };
  const handleDefaultExpanded = () => {
    const room_detail = propsContext?.formData?.room_detail!
    if (room_detail[0]?.guests?.length) {
      return true;
    }
    return false;
  };

  return (
    <GridAtom gap={3}>
      <GridAtom>
        <TitleAtom type="h1">Informações Pessoais</TitleAtom>
      </GridAtom>
      <GridAtom direction="row" xs={12}>
        <Box
          component="form"
          id="personal_info_form"
          sx={{
            "& .MuiTextField-root": { m: 0, width: "100%" },
            width: "100%",
          }}
          noValidate={true}
          autoComplete="on"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault(); // Evitar que se envíe el formulario si está dentro de un formulario
              handlePesquisarClick();
            }
          }}
        >
          <GridAtom gap={4}>
            <PersonalInfoFields
              formData={propsContext?.formData}
              upDateFormData={propsContext?.upDateFormData!}
            />

            <CheckBoxAtom
              checked={propsContext?.formData?.have_tax_info}
              onChangeCallback={(e) => {
                propsContext?.upDateFormData({
                  ...propsContext?.formData,
                  have_tax_info: e,
                });
              }}
              label="Inserir Informações Fiscais"
            />

            {propsContext?.formData?.have_tax_info && (
              <TaxInfoFields
                formData={propsContext?.formData}
                upDateFormData={propsContext?.upDateFormData}
              />
            )}

            <AccordionAtom
              initialExpanded={handleDefaultExpanded()}
              data={[
                {
                  id: "Informações de Hóspedes",
                  header: (
                    <TitleAtom type="h2">
                      Informações de Hóspedes{" "}
                      <span style={{ fontWeight: 400, color: "#939498" }}>
                        (opcional)
                      </span>{" "}
                    </TitleAtom>
                  ),
                  content: (
                    <GridAtom gap={5} style={{ marginTop: 16 }}>
                      <GuestsInfoFields {...hotelSelectedData} />
                    </GridAtom>
                  ),
                },
              ]}
            />
          </GridAtom>
        </Box>
      </GridAtom>
    </GridAtom>
  );
};

export default PersonalInfoMolecule;
