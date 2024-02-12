import React, { ReactElement } from "react"
import NavBar from "./navTabs"
import {GridAtom, SideBarAtom, StepperAtomType} from "../atoms"
import './style.css'

export type LayoutType = {
    children: React.ReactNode
    layoutType?: {
        type: number
        sideBar: ReactElement | undefined
    }
    stepper?: StepperAtomType
}

const Layout = ({children, layoutType, stepper}:LayoutType ) => {
    return (
        <GridAtom direction="row" alignItems="stretch">
            <GridAtom nameClass={`${layoutType?.sideBar ? 'withSideBar' : ''}`}> 
                <NavBar stepper={stepper} layoutType={layoutType?.type} tabs={[
                        // { label: 'Resultados Globais', path: '/' },
                        { label: 'Reservas', path: '/bookings' },
                        { label: 'Comparador', path: '/' },
                    ]} />
                
                {
                    children
                }
            </GridAtom>
            {
                layoutType?.sideBar ? <SideBarAtom>{layoutType?.sideBar}</SideBarAtom> : ''
            }
        </GridAtom>
    )
}

export default Layout