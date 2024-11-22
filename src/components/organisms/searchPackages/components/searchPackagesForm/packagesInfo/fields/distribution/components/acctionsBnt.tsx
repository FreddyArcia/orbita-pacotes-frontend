import { ButtonAtom, GridAtom, SpaceAtom } from "@/components/atoms";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import { MouseEventHandler } from "react";

export const AcctionsBtn = ({
  children,
  nRooms,
  onClick,
  setAdults,
  setChildren,
  setNRooms,
  handleRemoveRoom
}: {
  children: React.ReactNode;
  nRooms: number;
  onClick: MouseEventHandler<HTMLButtonElement>;
  setAdults: React.Dispatch<React.SetStateAction<Array<number> | null>>;
  setChildren: React.Dispatch<React.SetStateAction<Array<number> | null>>;
  setNRooms: (value: React.SetStateAction<number>) => void;
  handleRemoveRoom: (id: number) => void
}) => {
  const handleMoreRoom = () => {
    if (nRooms < 3) setNRooms(nRooms + 1);
  };
  const handleLessRoom = () => {
    if (nRooms > 1) setNRooms(nRooms - 1);
    setAdults((prev) => {
      const newValue = prev?.filter((_item, index) => index !== nRooms - 1);
      return newValue ?? null;
    });
    setChildren((prev) => {
      const newValue = prev?.filter((_item, index) => index !== nRooms - 1);
      return newValue ?? null;
    });
    handleRemoveRoom(nRooms)
  };
  return (
    <GridAtom gap={2}>
      <GridAtom direction="row" justifyContent="space-between">
        {nRooms < 3 && (
          <ButtonAtom
            className="linkStyle"
            onClick={handleMoreRoom}
            startIcon={<AddIcon />}
          >
            <strong>Quarto</strong>
          </ButtonAtom>
        )}
        <SpaceAtom h={2} />
        {nRooms > 1 && (
          <ButtonAtom
            className="linkStyle"
            onClick={handleLessRoom}
            startIcon={<RemoveIcon />}
          >
            <strong>Quarto</strong>
          </ButtonAtom>
        )}
      </GridAtom>
      {children}
      <ButtonAtom
        onClick={onClick}
        variant="outlined"
        style={{ width: "100%" }}
      >
        Guardar
      </ButtonAtom>
    </GridAtom>
  );
};
