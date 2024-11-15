// import { DialogTemplate } from "@/components/atoms/dialog/components/templates";
import {
  delete_parser_result,
  get_parsed_files,
} from "@/api/packages/digitizers";
import { GetDigitizersData } from "@/api/packages/digitizers/type";
import { DialogTemplate } from "@/components/atoms/dialog/components/templates";
import { useCourier } from "@/lib/CourierContext";
import { fetchAndDownloadFile } from "@/utils";

export type ActionType = "download" | "delete";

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
      object_ids: calData.object_id,
      request_uuid: calData.request_uuid,
      bucket_name: calData.bucket_name,
    };
    onCallBack("download", digitizer_uuid);
    setCourier({ isOpen: false, type: "dialog", contentNode: undefined });

    await get_parsed_files(preData).then((response) => {
      const repData = response.data as Array<{
        url: string;
        file_name: string;
      }>;
      if (repData) {
        showSnackbar(`O documento está a ser descarregado.`);
        repData.forEach((item, index) => {
          const prefixName = repData.length === index + 1 ? '' : `file_${index + 1}_${repData.length}_`
          fetchAndDownloadFile(
            item.url,
            `${prefixName}${item.file_name}`
          );
        });
      }
    });
  };
  const handleDelete = async (calData: GetDigitizersData) => {
    if (setAnchorEl) {
      setAnchorEl!(null);
    }
    try {
      const preData = {
        request_uuid: calData.request_uuid,
        bucket_name: calData.bucket_name,
      };
      const response = await delete_parser_result(preData);
      if (response) {
        onCallBack('delete', digitizer_uuid);
        showSnackbar(`A reserva foi desassociada.`);
        setCourier({ isOpen: false, type: "dialog", contentNode: undefined });
      }
    } catch (error) {
      console.error(error);
    }
  };
  const handleDeleteDialog = async (calData: GetDigitizersData) => {
    setCourier({
      isOpen: true,
      type: "dialog",
      size: 'small',
      contentNode: (
        <DialogTemplate
          title="Eliminar digitalização de reserva?"
          description="Esta ação será permanente."
          textBtn="Eliminar"
          actionBtnColor="warning"
          onCallBack={() => handleDelete(calData)}
          onCancelBack={() =>
            setCourier({
              isOpen: false,
              type: "dialog",
              contentNode: undefined,
            })
          }
        />
      ),
    });
  };

  return {
    handleDownload,
    handleDeleteDialog,
  };
};
