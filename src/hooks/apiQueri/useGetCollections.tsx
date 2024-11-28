import { get_collections } from "@/api/packages/collections";
import { ListCollectionsData } from "@/api/packages/collections/type";
import { useCourier } from "@/lib/CourierContext";
import { useState } from "react";

export const useGetCollections = () => {
  const { setCourier } = useCourier();
  const [loading, setLoading] = useState(false);

  const handleGetCollections = async (
    setState?: React.Dispatch<
      React.SetStateAction<ListCollectionsData[] | null>
    >
  ): Promise<ListCollectionsData[] | []> => {
    setLoading(true);

    const response = await get_collections()
      .then((response) => {
        if (response) {
          if (response.status_code === 204) {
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
            const data = response.data as ListCollectionsData[];
            const sortResp = data.sort((a, b) => b.created_at.localeCompare(a.created_at));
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
  return { handleGetCollections, loading };
};
