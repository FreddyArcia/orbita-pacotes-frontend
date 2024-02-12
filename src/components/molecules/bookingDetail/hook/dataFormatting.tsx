import {
  convertDateFormat,
  decoderPaymentType,
  decoderPensionType,
} from "../../comparatorGridResult/hooks";
import { Reservations, Room } from "../type";
import { decodeState } from "./decodeState";

export const setDataGI = (data: Reservations) => {
  return [
    { name: "Número de Referência DataSync", itemText: data?.reserve_uuid },
    { name: "Número de Referência da Operadora", itemText: "" },
    { name: "Operadora", itemText: data?.operator },
    {
      name: "Data de criação de reserva",
      itemText: convertDateFormat(data?.reserve_created_at?.split(" ")[0]),
    },
    {
      name: "Estado",
      itemText: decodeState(data.active, data.archived, data.canceled),
    },
  ];
};

export const setDataPI = (data: Reservations) => {
  return [
    { name: "Preço", itemText: `${data.price} €` },
    { name: "Valor Pendente", itemText: "" },
    {
      name: "Tipo de Pagamento",
      itemText: decoderPaymentType(data.payment_type),
    },
  ];
};

export const setDataBI = (data: Reservations) => {
  const holdersData = data.holders[0];
  const hotelsData = data.hotels[0];
  return {
    holderInfo: [
      {
        name: "Nome",
        itemText: `${holdersData.name} ${holdersData.last_name}`,
      },
      { name: "Empresa", itemText: holdersData.company },
      {
        name: "Data de Nascimento",
        itemText: convertDateFormat(holdersData.birthdate),
      },
      { name: "Email", itemText: holdersData.email },
      { name: "Telefone", itemText: holdersData.phone_number },
      { name: "Código-Postal", itemText: holdersData.zip_code },
    ],
    establishmentInfo: [
      { name: "Tipo de estabelecimento", itemText: "Hotel" },
      { name: "Estabelecimento", itemText: hotelsData.hotel_name },
      { name: "Morada", itemText: hotelsData.localization },
      { name: "Contacto", itemText: hotelsData.contact },
      { name: "Check-in", itemText: data.checkin_date },
      { name: "Check-out", itemText: data.checkout_date },
    ],
  };
};

export const setDataRI = (data: Room) => {
  return [
    { name: "ID DataSync do quarto", itemText: "" },
    {
      name: "Regime",
      itemText: decoderPensionType(data?.pension_type).pensionTypeDecoded,
    },
    {
      name: "Preço",
      itemText: data?.price && `${data?.price.toFixed(2)} €`,
    },
    { name: "Comentários", itemText: data?.observation },
  ];
};

export const setDataGByRI = (data: any) => {
  return [
    { name: "Nome", itemText: `${data.name} ${data.last_name}` },
    {
      name: "Data de Nascimento",
      itemText: data.birthdate! != "None" && convertDateFormat(data.birthdate),
    },
    { name: "Email", itemText: data.email },
    { name: "Telefone", itemText: data.phone_number },
    { name: "Código-Postal", itemText: data.zip_code },
  ];
};
