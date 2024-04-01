import Button from "@mui/material/Button";
import {
  GridAtom,
  TitleAtom,
  DividingLineAtom,
  ContainerAtom,
} from "../../atoms";
import { OperatorDetailMolecule } from "../../molecules";
import { useAtom } from "jotai";
import { testStore } from "@/store/unoNuevo";
import { useEffect } from "react";

export const SearchDetailOrganisms = () => {
  const ogtest = {"a": 5};
  const [test, setTest] = useAtom(testStore)
  useEffect(()=>{
    setTest(ogtest)
  },[])
  return (
    <ContainerAtom>
      <GridAtom gap={7} p={2}>
        <TitleAtom type="h1">{'Nombre del hotel'}</TitleAtom>
        <DividingLineAtom orientation="h" />
        <OperatorDetailMolecule />
        <Button onClick={()=> {
          console.log("ogtest before",ogtest);
          console.log("test before",test);
          ogtest.a =6;

          console.log("ogtest after",ogtest);
          console.log("test after",test);
        }}>On Click</Button>
      </GridAtom>
    </ContainerAtom>
  );
};

export default SearchDetailOrganisms;
