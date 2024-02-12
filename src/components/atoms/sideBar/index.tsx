import React from "react"
import GridAtom from "../grid"
import './style.css'

type SideBarType = {
    children: React.ReactNode
}
export const SideBarAtom = ({children}:SideBarType) => {
    return (
        <GridAtom nameClass="sideBarAtom" >
            {
                children
            }
        </GridAtom>
    )
}

export default SideBarAtom