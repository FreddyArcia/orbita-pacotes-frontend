import React, { ReactElement, useEffect } from "react";
import NavBar from "./navTabs";
import { GridAtom, SideBarAtom, StepperAtomType } from "../atoms";
import { useCourier, CourierProvider } from "@/lib/CourierContext";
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

  useEffect(() => {
    if (courier.isOpen) {
      console.log(`Showing ${courier.type}: ${courier.message}`, courier);

      setTimeout(() => {
        setCourier({ ...courier, isOpen: false });
      }, courier.duration);
    }
  }, [courier, setCourier]);

  return (
    <GridAtom direction="row" alignItems="stretch">
      <GridAtom nameClass={`${layoutType?.sideBar ? "withSideBar" : ""}`}>
        <NavBar
          stepper={stepper}
          layoutType={layoutType?.type}
          tabs={[
            { label: "Reservas", path: "/bookings" },
            { label: "Pesquisa", path: "/" },
          ]}
        />

        {children}
        <SnackbarAtom
          severity={courier.severity!}
          isOpen={courier.isOpen}
          message={courier.message}
          onCallBack={(e) => {
            console.log("[SnackbarAtom onCallBack]", e);
          }}
          duration={courier.duration}
        />
      </GridAtom>
      {layoutType?.sideBar ? (
        <SideBarAtom>{layoutType?.sideBar}</SideBarAtom>
      ) : (
        ""
      )}
    </GridAtom>
  );
};

const Layout = (props: LayoutType) => (
  <CourierProvider>
    <LayoutContent {...props} />
  </CourierProvider>
);
export default Layout;
