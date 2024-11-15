import { CircularProgress } from "@mui/material";
import { useDigitizerDetail } from "./hooks/useDigitizerDetail";
import { Suspense, lazy } from "react";
import { ContainerAtom, GridAtom, TextAtom } from "@/components/atoms";

const RenderDigitizerDetail = lazy(
  () => import("./components/renderDigitizerDetail")
);

const RenderLoading = () => {
  return (
    <ContainerAtom>
      <GridAtom p={2}>
        <CircularProgress />
      </GridAtom>
    </ContainerAtom>
  );
};

const NotData = () => {
  return (
    <ContainerAtom>
      <GridAtom
        style={{ minHeight: "20vh" }}
        alignItems="center"
        justifyContent="center"
        p={2}
      >
        <TextAtom>Not Data</TextAtom>
      </GridAtom>
    </ContainerAtom>
  );
};

export const DigitizerDetailOrganism = () => {
  const props = useDigitizerDetail();
  const { request_uuid, defaultFormData, loading, error } = props;

  if (loading && !defaultFormData) {
    return <RenderLoading />;
  }
  if (error || !request_uuid) {
    return <NotData />;
  }

  return (
    <Suspense fallback={<RenderLoading />}>
      <RenderDigitizerDetail {...{ ...props, defaultFormData }} />
    </Suspense>
  );
};

export default DigitizerDetailOrganism;
