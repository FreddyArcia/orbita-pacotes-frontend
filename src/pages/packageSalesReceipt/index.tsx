import { PackageSalesReceiptOrganism } from "@/components/organisms";
import { useEffect } from "react";

export const PackageSalesReceiptPage = ({
  setLayoutType,
}: {
  setLayoutType: any;
}) => {
  useEffect(() => {
    setLayoutType({ type: 1, sideBar: undefined });
  }, [setLayoutType]);
  return <PackageSalesReceiptOrganism />;
};
