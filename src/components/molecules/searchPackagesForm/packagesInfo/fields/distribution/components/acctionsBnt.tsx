import { ButtonAtom, GridAtom, SpaceAtom } from "@/components/atoms";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";

export const AcctionsBtn = ({
  nRooms,
  setNRooms,
  children,
}: {
  children: React.ReactNode;
  nRooms: number;
  setNRooms: (value: React.SetStateAction<number>) => void;
}) => {
  const handleMoreRoom = () => {
    if (nRooms < 3) setNRooms(nRooms + 1);
  };
  const handleLessRoom = () => {
    if (nRooms > 1) setNRooms(nRooms - 1);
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
        onClick={() => {}}
        variant="outlined"
        style={{ width: "100%" }}
      >
        Guardar
      </ButtonAtom>
    </GridAtom>
  );
};
