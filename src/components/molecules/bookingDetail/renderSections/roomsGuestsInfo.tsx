import {
  DividingLineAtom,
  GridAtom,
  SortedListsAtom,
  TitleAtom,
} from "../../../atoms";
import { setDataGByRI, setDataRI } from "../hook/dataFormatting";
import { Guest, Room } from "../type";

const GuestsInfoMolecule = ({ data }: any) => {
  return (
    <GridAtom gap={2} style={{ flex: "none", width: "auto", minWidth: 300 }}>
      <SortedListsAtom data={data} />
    </GridAtom>
  );
};
interface RoomInfoMoleculeIt {
  id: any;
  data: any;
  guests: Guest[];
}
const RoomInfoMolecule = ({ id, data, guests }: RoomInfoMoleculeIt) => {
  return (
    <GridAtom
      key={id}
      direction="row"
      gap={10}
      style={{ width: "100%", flex: "100%" }}
    >
      <GridAtom style={{ flex: "none" }} gap={4}>
        <GridAtom gap={2}>
          <GridAtom style={{ width: "40%" }} gap={0.5}>
            <TitleAtom type="h4" style={{ color: "#397189" }}>
              Double Room
            </TitleAtom>
            <DividingLineAtom orientation="h" />
          </GridAtom>
          <SortedListsAtom data={data} />
        </GridAtom>
        <GridAtom
          gap={7}
          style={{ flexFlow: "wrap" }}
          justifyContent="flex-start"
        >
          {guests.map((guest: Guest) => {
            return (
              <div key={guest.guest_id}>
                <GuestsInfoMolecule data={setDataGByRI(guest)} />
              </div>
            );
          })}
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

interface RoomsGuestsInfoMoleculeIt {
  data: Room[];
}

export const RoomsGuestsInfoMolecule = ({
  data,
}: RoomsGuestsInfoMoleculeIt) => {
  return (
    <GridAtom gap={2}>
      <TitleAtom type="h2">Informações do Quarto e Hóspedes</TitleAtom>
      {data.map((room: Room) => {
        return (
          <div
            key={room.room_id}
            style={{
              width: "100%",
            }}
          >
            <RoomInfoMolecule
              id={room.room_id}
              data={setDataRI(room)}
              guests={room.guests}
            />
          </div>
        );
      })}
    </GridAtom>
  );
};
