import React, { useEffect, useState } from "react";
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import {
  BookingDetailPage,
  BookingsPage,
  CheckOutPage,
  CustomPackagePage,
  DigitizerDetailPage,
  DigitizerPage,
  EstimatorPage,
  Home,
  PackageDetailsPage,
  PackageSalesReceiptPage,
} from "../pages";
import Layout from "../components/layout";
import { EstimatorDetailPage } from "@/pages/estimatorDetail";
import { NewslettersPage } from "@/pages/newsletters";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const RouteLists = () => {
  const location = useLocation();

  const [layoutType, setLayoutType] = useState({
    type: 1, // 1 is a general layaout, 2 in onli for ChechOut
    sideBar: undefined,
  });

  const [stepper, _setStepper] = useState({
    stepsLabel: [""],
  });

  useEffect(() => {
    if (location.pathname != "/check_out") {
      setLayoutType({ type: 1, sideBar: undefined });
    }
  }, [location.pathname]);

  return (
    <Layout stepper={stepper} layoutType={layoutType}>
      <ScrollToTop />
      <Routes>
        <Route path="" element={<Home />} />
        <Route path="custom-package/:uuid" element={<CustomPackagePage />} />
        <Route path="package-details" element={<PackageDetailsPage />} />
        <Route
          path="check_out"
          element={<CheckOutPage setLayoutType={setLayoutType} />}
        ></Route>
        <Route
          path="check_out/sales_receipt"
          element={<PackageSalesReceiptPage />}
        />
        <Route
          path="check_out/sales_receipt"
          element={<PackageSalesReceiptPage />}
        />
        <Route path="bookings" element={<BookingsPage />} />
        <Route
          path="booking/detail/:booking_uuid"
          element={<BookingDetailPage />}
        />
        <Route path="estimator" element={<EstimatorPage />} />
        <Route
          path="estimator/detail/:uuid"
          element={<EstimatorDetailPage />}
        />
        <Route path="digitizer" element={<DigitizerPage />} />
        <Route
          path="digitizer/detail/:uuid"
          element={<DigitizerDetailPage />}
        />
        <Route path="newsletters" element={<NewslettersPage />} />
        {/* <Route
          path="check_out"
          element={
            <CheckOutPage
              setStepper={setStepper}
              setLayoutType={setLayoutType}
              stepper={stepper}
            />
          }
          />
        */}
      </Routes>
    </Layout>
  );
};

export const AppRouter: React.FC = () => {
  return (
    <HashRouter basename={""}>
      <RouteLists />
    </HashRouter>
  );
};
