import { Popover } from "@mui/material"
import GridAtom from "../grid"
import LabelAtom from "../label"
import SelectAtom from "../select"
import './style.css'
import ButtonAtom from "../button"

type PopoverFiltersGrigAtomType = {
    anchorEl: HTMLButtonElement | null,
    setAnchorEl: any
    id: string
}

export const PopoverFiltersGrigAtom = ({
    anchorEl,
    setAnchorEl,
    id,
}:PopoverFiltersGrigAtomType) => {

    const handleClose = () => {
        setAnchorEl(null);
    };
  
    const open = Boolean(anchorEl);

    return (
        <Popover 
            className="customPopover"
            id={id}
            open={open}
            anchorEl={anchorEl}
            onClose={handleClose}
            anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
            }}
            transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
            }}
            >
            <GridAtom direction="row" gap={3.5} p={2}>
                <GridAtom lg={3.7}>
                    <LabelAtom>
                        Estado
                    </LabelAtom>
                    <SelectAtom onChangeCallback={()=>{}} options={[{value: 'a', option:'a'}]}></SelectAtom>
                </GridAtom>
                <GridAtom lg={3.6}>
                    <LabelAtom>
                        Pensāo
                    </LabelAtom>
                    <SelectAtom onChangeCallback={()=>{}} options={[{value: 'a', option:'a'}]}></SelectAtom>
                </GridAtom>
                <GridAtom lg={3.6}>
                    <LabelAtom>
                        Reserva
                    </LabelAtom>
                    <SelectAtom onChangeCallback={()=>{}} options={[{value: 'a', option:'a'}]}></SelectAtom>
                </GridAtom>

                <GridAtom lg={12} alignItems="flex-end">
                    <ButtonAtom onClick={()=>{}}>
                        Aplicar
                    </ButtonAtom>
                </GridAtom>
            </GridAtom>
        </Popover>
    )
}

export default PopoverFiltersGrigAtom