import React, { ReactElement, useEffect, useState } from "react";
import NavBar from "./navTabs";
import { GridAtom, SideBarAtom, StepperAtomType } from "@/components/atoms";
import { useCourier, CourierProvider, Courier } from "@/lib/CourierContext";
import { LoadingModal, DialogModal, SnackBarModal } from "./components";

import "./style.css";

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
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (courier.type === "snackbar") {
      console.log("[Layout [courier [snackbar]]]", courier);
      setSnackbarData(courier);
      if (courier.isOpen && courier.duration) {
        setTimeout(() => {
          setCourier({ type: "snackbar", isOpen: false });
        }, courier.duration);
      }
    }
    if (courier.type === "dialog") {
      console.log("[Layout [courier [dialog]]]", courier);
      setDialogData(courier);
    }
    if (courier.type === "loading") {
      console.log("[Layout [courier [loading]]]", courier);
      setLoading(courier.isOpen);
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
        {snackbarData && <SnackBarModal {...snackbarData} />}
        {dialogData && <DialogModal {...dialogData} />}
        {loading && <LoadingModal />}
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
