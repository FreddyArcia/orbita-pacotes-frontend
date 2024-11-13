// import { DialogTemplate } from "@/components/atoms/dialog/components/templates";
import { GetDigitizersData } from "@/api/packages/digitizers/type";
import { useCourier } from "@/lib/CourierContext";

export type ActionType = "download" | "off";

export const useActionMenuTable = ({
  digitizer_uuid,
  setAnchorEl,
  onCallBack,
}: {
  digitizer_uuid: string;
  setAnchorEl?: React.Dispatch<React.SetStateAction<HTMLElement | null>>;
  onCallBack: (action: ActionType, digitizer_uuid: string) => void;
}) => {
  const { courier, setCourier } = useCourier();

  const showSnackbar = (message: string) => {
    setTimeout(() => {
      setCourier({
        ...courier,
        isOpen: true,
        duration: 3000,
        type: "snackbar",
        severity: "success",
        message,
      });
    }, 100);
  };

  const handleDownload = async (calData: GetDigitizersData) => {
    if (setAnchorEl) {
      setAnchorEl!(null);
    }
    const preData = {
      digitizer_uuid,
      object_id: calData.request_uuid,
      bucket_name: calData.bucket_name,
    };
    console.log("[handleDownload] [preData]", preData);
    onCallBack("download", digitizer_uuid);
    setCourier({ isOpen: false, type: "dialog", contentNode: undefined });
    showSnackbar(`A reserva foi desassociada com sucesso à coleção.`);
    // await get_collection_file({ data: preData }).then((response) => {
    //   const repData = response.data as GetCollectionFileResponse;
    //   fetchAndDownloadFile(repData.signed_url, calData.name.split('/')[3])
    // });
  };

  return {
    handleDownload,
  };
};
