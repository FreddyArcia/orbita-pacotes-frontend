import { GridAtom, TitleAtom } from "../../../atoms";

interface RenderRoomsDistributions {
  chosenRooms: Array<any>;
  roonIndex: number;
}

export const RoomDistribution = ({
  roonIndex,
  chosenRooms,
}: RenderRoomsDistributions) => {
  let childrenAgesList = chosenRooms[roonIndex].children_ages
    .map((age: number) => {
      return age;
    })
    .join(" | ");
  let roomDistribution = `${
    chosenRooms[roonIndex].number_of_adults
      ? chosenRooms[roonIndex].number_of_adults + " Adultos"
      : ""
  }${
    chosenRooms[roonIndex].number_of_adults &&
    chosenRooms[roonIndex].number_of_children
      ? ", "
      : ""
  } ${
    chosenRooms[roonIndex].number_of_children
      ? chosenRooms[roonIndex].number_of_children +
        " Crianças " +
        " (" +
        childrenAgesList +
        " anos)"
      : ""
  }`;
  return (
    <GridAtom nameClass="PRDColumn">
      <TitleAtom type="span">{roomDistribution}</TitleAtom>
    </GridAtom>
  );
};
