import { uxDateFormat } from "@/utils";
import { decoderGuestType } from "../../../../../api/utils";
import { GridAtom, TitleAtom } from "../../../../atoms";
import { GuestListType, GuestsType } from "../../../../organisms/checkOut/type";
import ModeEditOutlineRoundedIcon from "@mui/icons-material/ModeEditOutlineRounded";


export const guestListInfo = (
  guestList: GuestListType[],
  setActiveStep: any
) => {
  const guestInfo = (guestInfo: GuestsType) => {
    return (
      <GridAtom
        gap={1}
        key={guestInfo.guest_id}
        style={{
          flex: "calc(33% - 8px)",
          maxWidth: "calc(33% - 8px)",
          minWidth: "300px",
        }}
      >
        <TitleAtom type="h4">
          <strong style={{ textTransform: "capitalize", opacity: ".5" }}>
            {decoderGuestType(guestInfo.guest_type)}
          </strong>
        </TitleAtom>
        {guestInfo.name && (
          <TitleAtom type="h4">
            <strong>Nome:</strong> {guestInfo.name} {guestInfo.last_name}
          </TitleAtom>
        )}

        {guestInfo.birthdate && (
          <TitleAtom type="h4">
            <strong>Data de Nascimento:</strong>{" "}
            {uxDateFormat(guestInfo.birthdate ?? "")}
          </TitleAtom>
        )}

        {guestInfo.email && (
          <TitleAtom type="h4">
            <strong>Email:</strong> {guestInfo.email}
          </TitleAtom>
        )}

        {guestInfo.phone_number && (
          <TitleAtom type="h4">
            <strong>Telefone:</strong> {guestInfo.phone_number}
          </TitleAtom>
        )}

        {guestInfo.zip_code && (
          <TitleAtom type="h4">
            <strong>Código-Postal:</strong> {guestInfo.zip_code}
          </TitleAtom>
        )}
      </GridAtom>
    );
  };
  const guestListItem = (guestListItem: GuestListType) => {
    return (
      <GridAtom key={guestListItem.room_id} gap={2}>
        <GridAtom>
          <TitleAtom type="h2" style={{ color: "#397189" }}>
            {guestListItem.room_name}
          </TitleAtom>
        </GridAtom>
        <GridAtom gap={2} direction="row">
          {guestListItem?.guests?.map((item: GuestsType) => {
            return guestInfo(item);
          })}
        </GridAtom>
      </GridAtom>
    );
  };
  return (
    <GridAtom xs={12} gap={2}>
      <GridAtom direction="row" alignItems="center">
        <TitleAtom type="h2">Informações de Hóspedes</TitleAtom>
        <button
          onClick={() => {
            setActiveStep(0);
          }}
        >
          <ModeEditOutlineRoundedIcon className="iconTitle" />
        </button>
      </GridAtom>
      <GridAtom gap={4}>
        {guestList.map((item: GuestListType) => {
          return guestListItem(item);
        })}
      </GridAtom>
    </GridAtom>
  );
};
