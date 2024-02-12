import { GridAtom, TitleAtom, ButtonAtom } from "../../../atoms";
import ModeEditOutlineRoundedIcon from "@mui/icons-material/ModeEditOutlineRounded";
import "./style.css";
import { RenderSelects } from "./renderSelects";
import { useAtom } from "jotai";
import {
  HotelSelectedType,
  hotelSelectedDataAtom,
} from "../../../../store/hotelSelectedAtom";
import { useEffect, useState } from "react";
import { useTotalPrice } from "../../operatorRecommends/hooks";
import { Distribution } from "../../operatorRecommends/operatorCardResult/type";

type PreviewRoomDistMoleculeType = {
  editRooms: boolean;
  setEditRooms: any;
};

const EditRoomDistMolecule = ({
  editRooms,
  setEditRooms,
}: PreviewRoomDistMoleculeType) => {
  const [hotelSelectedData] = useAtom<HotelSelectedType>(hotelSelectedDataAtom);
  const [, setHotelSelectedData] = useAtom(hotelSelectedDataAtom);

  const distributions = hotelSelectedData.hotel.distributions;

  const [newDistributions, setNewDistributions] = useState<Distribution[]>(distributions);

  const [selectsFilled, setSelectsFilled] = useState(() => {
    const initialSelectsFilled: any = {};
    distributions.forEach((_, index) => {
      initialSelectsFilled[`select${index + 1}`] = false;
    });
    return initialSelectsFilled;
  });
  function createInitialSelectsFilled(distributions: any) {
    const initialSelectsFilled: any = {};
    distributions.forEach((_: any, index: number) => {
      initialSelectsFilled[`select${index + 1}`] = false;
    });
    return initialSelectsFilled;
  }

  const totalPrice: number = useTotalPrice(newDistributions);

  const updateSelectFilled = (selectIndex: number, filled: boolean) => {
    setSelectsFilled((prev: any) => ({
      ...prev,
      [`select${selectIndex + 1}`]: filled,
    }));
  };

  const handleSave = () => {

    const allSelectsFilled = Object.values(selectsFilled).every(
      (filled) => filled
    );
    if (allSelectsFilled) {
      console.log("Todos los selects están llenos:", newDistributions);

      setHotelSelectedData((prev: HotelSelectedType) => ({
        ...prev,
        hotel: {
          ...prev.hotel,
          distributions: newDistributions,
          price: totalPrice,
        },
      }));

      setSelectsFilled(createInitialSelectsFilled(distributions));
      setEditRooms(false);

    } else {
      console.log(
        "Por favor, asegúrate de seleccionar una opción en todos los selects."
      );
    }
  };


  useEffect(()=>{
    console.log(totalPrice)
  }, [newDistributions])
  return (
    <GridAtom nameClass="previewRoomDistribution" gap={2}>
      <GridAtom direction="row" nameClass="PRDRow titleHeader">
        <GridAtom nameClass="PRDColumn" direction="row">
          <TitleAtom type={"h3"}>
            Tipos de Quarto
            {!editRooms && (
              <ButtonAtom
                className="resetStyles"
                onClick={() => {
                  setEditRooms(true);
                }}
              >
                <ModeEditOutlineRoundedIcon className="iconTitle" />
              </ButtonAtom>
            )}
          </TitleAtom>
          {editRooms && (
            <GridAtom
              nameClass="BTNControls"
              direction="row"
              justifyContent="flex-end"
            >
              <ButtonAtom
                variant="outlined"
                onClick={() => {
                  setEditRooms(false);
                }}
                className="linkStyle"
              >
                Cancelar
              </ButtonAtom>
              <ButtonAtom
                variant="outlined"
                disabled={
                  !Object.values(selectsFilled).every((filled) => filled)
                }
                onClick={() => {
                  handleSave();
                }}
              >
                Guardar
              </ButtonAtom>
            </GridAtom>
          )}
        </GridAtom>
        <GridAtom nameClass="PRDColumn" direction="row">
          <TitleAtom type={"h3"}>Distribuição</TitleAtom>
        </GridAtom>
      </GridAtom>
      <RenderSelects
        roonIndex={0}
        editRooms={editRooms}
        updateDistributions={setNewDistributions}
        newDistributions={newDistributions}
        updateSelectFilled={updateSelectFilled}
      />
    </GridAtom>
  );
};

export default EditRoomDistMolecule;
