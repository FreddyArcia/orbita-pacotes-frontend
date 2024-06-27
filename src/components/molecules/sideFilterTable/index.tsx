import { SideBarAtom, SideBarGridAtom } from "@/components/atoms";

interface SideFilterTableProps {
  sideNode: React.ReactNode;
  tableNode: React.ReactNode;
}
export const SideFilterTableMolecule = ({
  sideNode,
  tableNode,
}: SideFilterTableProps) => {
  return (
    <SideBarGridAtom
      sidebarNode={<SideBarAtom type='simple' children={sideNode} />}
      children={tableNode}
    />
  );
};
