import { useEffect } from "react";

interface PackageServices {
  option_type: string | null;
}

const useHandleAllServicesIncluded = (
  newPackageServices: [string, PackageServices[]][],
  setAllServicesIncluded: (value: boolean) => void
) => {
  useEffect(() => {
    const handleAllServicesInclided = () => {
      newPackageServices?.forEach((services) => {
        const newData = services[1] as PackageServices[];
        const filterData: PackageServices[] = newData.filter(
          (item) => item.option_type !== "included"
        );
        if (filterData.length === 0) {
          setAllServicesIncluded(true);
        }
      });
    };

    handleAllServicesInclided();
  }, [newPackageServices, setAllServicesIncluded]);
};

export default useHandleAllServicesIncluded;
