import { BudgetStatus } from "@/api/packages/collections/type";
import InputRadioAtom from "@/components/atoms/inputRadio";
import { ColDefsType } from "@/components/atoms/table/type";
import { uxDateFormat } from "@/utils";



const CustomButtonComponent = (e: any) => {
  console.log('CustomButtonComponent', e.node.selected, e)
  return (
    <InputRadioAtom name="" onChangeCallback={()=>{}} defaultValue={e.node.selected ? 'true' : ''} options={[{option: '', value: 'true'}]} />
  );
};

export const colDefs = (): ColDefsType[] => [
  {
    field: "",
    sortable: true,
    headerName: "",
    cellClass: "customCell",
    cellRenderer: CustomButtonComponent,
    minWidth: 40,
    flex: 1,
  },
  {
    field: "created_at",
    sortable: true,
    headerName: "Criação",
    cellClass: "customCell",
    cellRenderer: (e) => uxDateFormat(e.value, true),
    minWidth: 140,
    flex: 2,
  },
  {
    field: "refCode",
    sortable: true,
    headerName: "Referência",
    cellClass: "customCell",
    minWidth: 140,
    flex: 2,
  },
  {
    field: "holder",
    sortable: true,
    headerName: "Cliente",
    cellClass: "customCell",
    minWidth: 120,
    flex: 3,
  },
  {
    field: "state",
    sortable: true,
    filter: "agSetColumnFilter",
    headerName: "Estado",         
    cellClass: "customCell",
    minWidth: 120,
    flex: 2,
    cellStyle: (params: any) => {
      const value: BudgetStatus = params.value
      if (value === 'in-progress') {
        return { color: "#414b52" };
      } else if (value === 'pending') {
        return { color: "#4992B1" };
      } else if (value === 'sent') {
        return { color: "#397189" };
      } else {
        return { color: "#7f93a0" };
      }
    },
  }
];
