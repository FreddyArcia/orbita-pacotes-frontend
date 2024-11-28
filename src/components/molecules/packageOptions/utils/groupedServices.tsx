import { PackageServices } from "@/api/packages/type";

export const groupedServices = (
  package_services: PackageServices[],
  hotel_ids: Array<string>
) => {
  if (!package_services) {
    return package_services;
  }
  return package_services
    .filter((service) =>
      service.hotel_id && hotel_ids
        ? hotel_ids.includes(service.hotel_id)
        : true
    )
    .reduce(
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
