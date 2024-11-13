import { DialogAtom } from "@/components/atoms";
import { Courier } from "@/lib/CourierContext";

export const DialogModal = (dialogData: Courier) => {
  return (
    <DialogAtom
      size={dialogData.size!}
      isDialogOpen={dialogData.isOpen}
      title={dialogData.title!}
      type={dialogData.severity!}
      description={dialogData.contentNode ?? <>{dialogData.message}</>}
      actionDialog={dialogData.actionDialog}
      onCallBack={(e) => {
        console.info("[DialogAtom callBackGoBack]", e);
      }}
    />
  );
};
