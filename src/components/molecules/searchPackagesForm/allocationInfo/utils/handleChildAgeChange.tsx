export const handleChildAgeChange = (
    age: string | number,
    roomIndex: number,
    childIndex: number,
    setGuestDistribution: React.Dispatch<React.SetStateAction<{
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
    }>>,
  ) => {
    setGuestDistribution((prevDistribution) => {
      let newDistribution = [...prevDistribution.distribution];
      let newGuestlist = [...newDistribution[roomIndex].guests];
      let childCounter = 0;

      for (const guest of newGuestlist) {
        if (guest.type === "child") {
          if (childCounter === childIndex) {
            guest.age = parseInt(`${age}`);
            break;
          }
          childCounter++;
        }
      }

      newDistribution[roomIndex].guests = newGuestlist;
      return { ...prevDistribution, distribution: newDistribution };
    });
  };