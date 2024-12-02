import React, { useEffect, useState } from "react";
import {
  HashRouter,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";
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
    if (!location.pathname.startsWith("/check_out/")) {
      setLayoutType({ type: 1, sideBar: undefined });
    }
  }, [location.pathname]);

  return (
    <Layout stepper={stepper} layoutType={layoutType}>
      <ScrollToTop />
      <Routes>
        <Route path="" element={<Home />} />
        <Route path="custom-package/:uuid" element={<CustomPackagePage />} />
        <Route path="custom-package/*" element={<Navigate to="/" replace />} />

        <Route path="package-details/:uuid" element={<PackageDetailsPage />} />
        <Route path="package-details/*" element={<Navigate to="/" replace />} />

        <Route
          path="check_out/:uuid"
          element={<CheckOutPage setLayoutType={setLayoutType} />}
        />
        <Route path="check_out/*" element={<Navigate to="/" replace />} />
        <Route
          path="check_out/sales_receipt"
          element={<PackageSalesReceiptPage setLayoutType={setLayoutType} />}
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
