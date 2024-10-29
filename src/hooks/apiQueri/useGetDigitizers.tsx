import { get_digitizers } from "@/api/packages/digitizers";
import { ListDigitizersData } from "@/api/packages/digitizers/type";
import { useCourier } from "@/lib/CourierContext";
import { useState } from "react";

export const useGetDigitizers = () => {
  const { setCourier } = useCourier();
  const [loading, setLoading] = useState(false);

  const handleGetDigitizers = async (
    setState?: React.Dispatch<React.SetStateAction<ListDigitizersData[] | null>>
  ): Promise<ListDigitizersData[] | []> => {
    setLoading(true);

    const response = await get_digitizers()
      .then((response) => {
        if (response) {
          if (response.status_code === 422) {
            setCourier({
              severity: "error",
              type: "snackbar",
              isOpen: true,
              duration: 9000,
              title: "Nenhum dado",
              message:
                "Não existem dados disponíveis neste momento, tente novamente mais tarde!",
            });
            setState!([]);
            return [];
          } else if (response.errorData) {
            setCourier({
              severity: "error",
              type: "snackbar",
              isOpen: true,
              duration: 9000,
              title: response.errorData.name,
              message: response.errorData.body,
            });
            setState!([]);
            return [];
          } else {
            const data = response.data as ListDigitizersData[];
            const sortResp = data.sort((a, b) =>
              b.created_at.localeCompare(a.created_at)
            );
            setState!(sortResp);
            return sortResp;
          }
        }
        setState!([]);
        return [];
      })
      .finally(() => {
        setLoading(false);
      });
    return response;
  };
  return { handleGetDigitizers, loading };
};
