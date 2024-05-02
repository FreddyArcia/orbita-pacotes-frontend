import { Grid, GridDirection } from "@mui/material"

export type GridAtomProps = {
    children?: React.ReactNode
    xs?: number
    sm?: number
    md?: number
    lg?: number
    style?: any
    direction?: GridDirection 
    justifyContent?: string
    alignItems?: string
    m?: number
    p?: number
    gap?: number
    nameClass?: string
}
export const GridAtom = ({
    children, 
    xs,
    sm,
    md,
    lg,
    style,
    direction, 
    justifyContent,
    alignItems,
    m,
    p,
    gap,
    nameClass,
}:GridAtomProps) => {
    return (
        <Grid
            gap={gap ?? 0}
            p={p ?? 0}
            m={m ?? 0}
            xs={xs ?? 0}
            sm={sm ?? 0}
            md={md ?? 0}
            lg={lg ?? 0}
            container
            item
            direction={direction ?? 'column'}
            justifyContent={justifyContent ?? 'flex-start'}
            alignItems={alignItems ?? 'flex-start'}
            className={nameClass}
            style={style}
            >
                {children}
        </Grid>
    )
}

export default GridAtom