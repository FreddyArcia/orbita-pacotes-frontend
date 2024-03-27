import { GridAtom, InputTextAtom, TitleAtom } from "@/components/atoms";
import { FormDataAtom } from "@/store/packages/formDataAtom";
import { handleChildAgeChange } from "./handleChildAgeChange";

export const addChildsAge = (roomIndex: number, fieldsData: FormDataAtom, setGuestDistribution: any) => {
    let roomPerChildList = [];

    if (fieldsData?.distribution[roomIndex]) {
      const children = fieldsData.distribution[roomIndex].guests.filter(
        (guest: any) => guest.type === "child"
      );

      for (let i = 0; i < children.length; i++) {
        const childAge = children[i].age; // a este nivel ya todos son niños
        roomPerChildList.push(
          <GridAtom lg={3.6} md={3.6} sm={3.6} key={i}>
            <InputTextAtom
              onChangeCallback={(value) => {
                if (parseInt(value as string) >= 18) {
                  handleChildAgeChange("16", roomIndex, i, setGuestDistribution);
                } else if (parseInt(value as string) < 0) {
                  handleChildAgeChange("0", roomIndex, i, setGuestDistribution);
                } else {
                  handleChildAgeChange(value, roomIndex, i, setGuestDistribution);
                }
              }}
              type="number"
              defaultValue={childAge ?? 0}
              placeholder="00"
            />
          </GridAtom>
        );
      }
    }
    return (
      <GridAtom gap={1} direction={"row"}>
        {roomPerChildList.length > 0 && (
          <TitleAtom type="h4">Idade das Crianças</TitleAtom>
        )}
        {roomPerChildList}
      </GridAtom>
    );
  };