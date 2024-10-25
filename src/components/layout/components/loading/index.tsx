import { GridAtom, TitleAtom } from "@/components/atoms";
import { LoadingAnimation } from "@/lib/loagingAnimation";
import './style.css'

export const LoadingModal = () => {
  return (
    <GridAtom className="GlobalLoading" gap={12}>
      <LoadingAnimation />
      <TitleAtom type="h1" style={{ color: "#5EBBE3" }}>
        Planeando a próxima aventura...
      </TitleAtom>
    </GridAtom>
  );
};
