import { AdultsInfoFields, ChildrenInfoFields } from ".";
import { HotelSelectedType } from "../../../../../store/hotelSelectedAtom";
import { GridAtom, TitleAtom } from "../../../../atoms";
import { Distribution } from "../../../operatorRecommends/operatorCardResult/type";

export const GuestsInfoFields = (data: HotelSelectedType) => {
  return data?.hotel?.distributions.map((item: Distribution) => {
    const room_id = item.rooms[0].id
    return (
      <GridAtom key={item.id} gap={3}>
        <GridAtom>
          <TitleAtom type="h2" style={{ color: "#397189" }}>
            {item.rooms[0].room_type}
          </TitleAtom>
        </GridAtom>
        {Array.from(
          { length: item.number_of_adults + item.number_of_children },
          (_, index) => {
            const isAdult = index < item.number_of_adults;

            return (
              <GridAtom gap={2} key={index}>
                <GridAtom>
                  <TitleAtom type="h3">
                    {isAdult
                      ? `Adulto ${index + 1}`
                      : `Crianças ${index - item.number_of_adults + 1}`}
                  </TitleAtom>
                </GridAtom>
                {isAdult ? (
                  <AdultsInfoFields guestIndex={index} room_id={room_id} room_name={item.rooms[0].room_type} />
                ) : (
                  <ChildrenInfoFields guestIndex={index} room_id={room_id} room_name={item.rooms[0].room_type} />
                )}
              </GridAtom>
            );
          }
        )}
      </GridAtom>
    );
  });
};
