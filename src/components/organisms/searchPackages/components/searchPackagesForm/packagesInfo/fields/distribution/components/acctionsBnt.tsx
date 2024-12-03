import { ButtonAtom, GridAtom, SpaceAtom } from "@/components/atoms";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import { MouseEventHandler } from "react";

export const AcctionsBtn = ({
  children,
  nRoom,
  onClick,
  setAdults,
  setChildren,
  setNRoom,
  handleRemoveRoom
}: {
  children: React.ReactNode;
  nRoom: number;
  onClick: MouseEventHandler<HTMLButtonElement>;
  setAdults: React.Dispatch<React.SetStateAction<Array<number> | null>>;
  setChildren: React.Dispatch<React.SetStateAction<Array<number> | null>>;
  setNRoom: (value: React.SetStateAction<number>) => void;
  handleRemoveRoom: (id: number) => void
}) => {
  const handleMoreRoom = () => {
    if (nRoom < 3) setNRoom(nRoom + 1);
  };
  const handleLessRoom = () => {
    if (nRoom > 1) setNRoom(nRoom - 1);
    setAdults((prev) => {
      const newValue = prev?.filter((_item, index) => index !== nRoom - 1);
      return newValue ?? null;
    });
    setChildren((prev) => {
      const newValue = prev?.filter((_item, index) => index !== nRoom - 1);
      return newValue ?? null;
    });
    handleRemoveRoom(nRoom)
  };
  return (
    <GridAtom gap={2}>
      <GridAtom direction="row" justifyContent="space-between">
        {nRoom < 3 && (
          <ButtonAtom
            className="linkStyle"
            onClick={handleMoreRoom}
            startIcon={<AddIcon />}
          >
            <strong>Quarto</strong>
          </ButtonAtom>
        )}
        <SpaceAtom h={2} />
        {nRoom > 1 && (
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
