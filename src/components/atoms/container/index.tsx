import { Container } from "@mui/material"
import React from "react"
import './style.css'

type ContainerAtomType = {
    children: React.ReactNode
    ref?: any
}
export const ContainerAtom = ({children, ref}:ContainerAtomType) => {
    return (
        <Container className="containerAtom" ref={ref}>
            {children}
        </Container>
    )
}

export default ContainerAtom