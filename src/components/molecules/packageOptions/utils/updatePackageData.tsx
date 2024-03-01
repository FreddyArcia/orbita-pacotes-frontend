import { FullPackageData } from "../rendering";

type Path = [
  "package_hotel",
  "hotel_stays",
  number,
  "hotels",
  number,
  "distributions",
  number,
  "rooms"
];
interface UpdateInstructions {
  path: Path;
  value: any;
}
export function updatePackageData(
  prev: FullPackageData,
  updateInstructions: UpdateInstructions[]
): FullPackageData {
  let updatedData: FullPackageData = { ...prev };

  updateInstructions.forEach((instruction) => {
    const { path, value } = instruction;
    let current: any = updatedData;

    for (let i = 0; i < path.length - 1; i++) {
      const key = path[i];
      if (!current[key] && i < path.length - 1) {
        // Si el siguiente nivel no existe, terminamos la ejecución de esta instrucción
        console.error("Invalid path:", path.slice(0, i + 1).join(" -> "));
        return; // Salimos del bucle y continuamos con la siguiente instrucción
      }
      if (Array.isArray(current[key])) {
        current[key] = [...current[key]];
      } else if (typeof current[key] === "object") {
        current[key] = { ...current[key] };
      }
      current = current[key];
    }
    const lastKey = path[path.length - 1];
    if (typeof value === "function") {
      current[lastKey] = value(current[lastKey]);
    } else {
      current[lastKey] = value;
    }
  });

  return updatedData;
}
