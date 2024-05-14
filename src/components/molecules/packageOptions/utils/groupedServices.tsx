import { PackageServices } from "../../mainPackage/rendering";

export const groupedServices = (package_services: PackageServices[]) => {
  if(!package_services){return package_services}
    return package_services.reduce(
      (acc: Record<string, PackageServices[]>, service: PackageServices) => {
        const { type } = service;
        if (!acc[type]) {
          acc[type] = [];
        }
        acc[type].push(service);
        return acc;
      },
      {}
    );
  };