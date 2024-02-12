import './style.css'

type TagAtomType = {
    children: React.ReactNode;
}

const TagAtom = ({children}:TagAtomType) => {
    return (
        <span className="tagAtom">
            {children}
        </span>
    )
}

export default TagAtom