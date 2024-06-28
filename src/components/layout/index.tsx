import React, { ReactElement, useEffect, useState } from "react";
import NavBar from "./navTabs";
import { DialogAtom, GridAtom, SideBarAtom, StepperAtomType } from "../atoms";
import { useCourier, CourierProvider, Courier } from "@/lib/CourierContext";
import "./style.css";
import { SnackbarAtom } from "../atoms/snackbar";

export type LayoutType = {
  children: React.ReactNode;
  layoutType?: {
    type: number;
    sideBar: ReactElement | undefined;
  };
  stepper?: StepperAtomType;
};

const LayoutContent = ({ children, layoutType, stepper }: LayoutType) => {
  const { courier, setCourier } = useCourier();

  const [snackbarData, setSnackbarData] = useState<Courier | null>(null);
  const [dialogData, setDialogData] = useState<Courier | null>(null);

  useEffect(() => {
    if (courier.type === "snackbar") {
      setSnackbarData(courier);
      if (courier.isOpen && courier.duration) {
        setTimeout(() => {
          setCourier({ ...courier, isOpen: false });
        }, courier.duration);
      }
    }
    if (courier.type === "dialog") {
      setDialogData(courier);
    }
  }, [courier, setCourier]);

  return (
    <GridAtom direction="row" alignItems="stretch">
      <GridAtom nameClass={`${layoutType?.sideBar ? "withSideBar" : ""}`}>
        <NavBar
          stepper={stepper}
          layoutType={layoutType?.type!}
          tabs={[
            { label: "Orçamentador", path: "/estimator" },
            { label: "Reservas", path: "/bookings" },
            { label: "Pesquisa", path: "/" },
          ]}
        />
        {children}
        {snackbarData && (
          <SnackbarAtom
            severity={snackbarData.severity!}
            isOpen={snackbarData.isOpen}
            message={snackbarData.message!}
            onCallBack={(e) => {
              console.log("[SnackbarAtom onCallBack]", e);
            }}
            duration={snackbarData.duration}
          />
        )}
        {dialogData && (
          <DialogAtom
            isDialogOpen={dialogData.isOpen}
            title={dialogData.title!}
            type={dialogData.severity!}
            description={dialogData.contentNode ?? <>{dialogData.message}</>}
            actionDialog={dialogData.actionDialog}
            onCallBack={(e) => {
              console.log("[DialogAtom callBackGoBack]", e);
            }}
          />
        )}
      </GridAtom>
      {layoutType?.sideBar && <SideBarAtom>{layoutType?.sideBar}</SideBarAtom>}
    </GridAtom>
  );
};

const Layout = (props: LayoutType) => (
  <CourierProvider>
    <LayoutContent {...props} />
  </CourierProvider>
);
export default Layout;
