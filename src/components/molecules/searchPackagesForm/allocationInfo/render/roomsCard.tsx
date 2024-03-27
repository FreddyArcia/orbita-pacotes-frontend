import {
  AddSubtractControlAtom,
  GridAtom,
  InputTextAtom,
  LabelAtom,
  TitleAtom,
} from "@/components/atoms";
import { addChildsAge } from "../utils/addChildsAge";
import { FormDataAtom } from "@/store/packages/formDataAtom";

type GuestDistribution = {
  distribution: {
    room: number;
    guests: {
      guest_id: number;
      type: string;
      age: number;
    }[];
    childCount: number;
    room_type: string;
  }[];
};

export const RoomsCard = ({
  index,
  handleAllocationPerRoom,
  adultCount,
  cleanValue,
  childCount,
  guestDistribution,
  fieldsData,
  setGuestDistribution,
}: {
  index: number;
  handleAllocationPerRoom: (data: any) => void;
  adultCount: number;
  childCount: number;
  cleanValue: boolean;
  guestDistribution: GuestDistribution;
  fieldsData: FormDataAtom;
  setGuestDistribution: React.Dispatch<
    React.SetStateAction<{
      distribution: {
        room: number;
        guests: {
          guest_id: number;
          type: string;
          age: number;
        }[];
        childCount: number;
        room_type: string;
      }[];
    }>
  >;
}) => {
  return (
    <GridAtom nameClass="roomsCard" key={index} md={3} sm={4} style={{}}>
      <TitleAtom type="h3"> Quarto {index + 1} </TitleAtom>
      <GridAtom gap={3}>
        <AddSubtractControlAtom
          position={index}
          label="Adultos"
          value="adult"
          setFunction={handleAllocationPerRoom}
          max={8}
          min={0}
          defaultStart={1}
          resetValue={adultCount}
          cleanValue={cleanValue}
        />
        <AddSubtractControlAtom
          position={index}
          label="Crianças"
          value="child"
          setFunction={handleAllocationPerRoom}
          max={3}
          min={0}
          defaultStart={0}
          resetValue={childCount}
          cleanValue={cleanValue}
        />
        <GridAtom lg={12} direction="row" gap={2}>
          {guestDistribution.distribution[index].guests.find(
            (item: any) => item.type == "child"
          ) && addChildsAge(index, fieldsData, setGuestDistribution)}
          <GridAtom>
            <LabelAtom htmlFor="room_type_input">Tipo de Alojamento</LabelAtom>
            <InputTextAtom
              placeholder="e.g. Portugal"
              defaultValue={guestDistribution.distribution[index].room_type}
              onChangeCallback={(value: string | number) =>
                setGuestDistribution((prevAllocation) => {
                  prevAllocation.distribution[index].room_type =
                    value.toString();
                  return { ...prevAllocation };
                })
              }
            />
          </GridAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
