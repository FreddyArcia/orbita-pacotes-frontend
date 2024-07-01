import { GridAtom, TitleAtom } from "../../../atoms";
import { LoadingAnimation } from "./render/loagingAnimation";
import "./style.css";
// OLD import { AlertColor } from "@mui/material";
// import { apiReserveCheckOut } from "@/api/apiQuery";
// import { useContext, useState } from "react";
// import { CheckoutMainContext } from "../../../organisms/checkOut";
// import { useAtom } from "jotai";
// import {
//   HotelSelectedType,
//   hotelSelectedDataAtom,
// } from "@/store/hotelSelectedAtom";
// import { navigateTo } from "@/utils";
// import { dialogContent } from "./hooks";
// import { ActionDialog } from "./components/ActionDialog";

const FinalStep = () => {
  // OLD const [hotelSelectedData] = useAtom<HotelSelectedType>(hotelSelectedDataAtom);
  // const actualPrice = hotelSelectedData.hotel.price;
  // const propsContext = useContext(CheckoutMainContext);
  // const [isDialogOpen, setIsDialogOpen] = useState(false);
  // const [typeDialog, setTypeDialog] = useState<AlertColor>("info");
  // const [errorMessage, setErrorMessage] = useState("");
  // const [newPrice, setNewPrice] = useState(0);
  // const handleResearch = async () => {
  //   const newData = propsContext?.formData!;
  //   localStorage.setItem("reserveDataCollected", JSON.stringify(newData));
  //   return apiReserveCheckOut(newData);
  // };

  // OLD useEffect(() => {
  //   if (!isDialogOpen) {
  //     if (import.meta.env.MODE !== "development") {
  //       handleResearch()
  //         .then((result) => {
  //           if (
  //             result.message.status_code == 400 ||
  //             result.status_code != 200
  //           ) {
  //             setErrorMessage(`Message: ${result?.message?.detail}`);
  //             setTypeDialog("error");
  //             setIsDialogOpen(true);
  //             console.error("[FinalStep -> then -> 400]", result);
  //           } else if (result.message.status_code == 409) {
  //             setNewPrice(result.message.detail.new_price);
  //             setIsDialogOpen(true);
  //             console.warn("[FinalStep -> then -> 409]", result);
  //           } else {
  //             setTypeDialog("info");
  //             console.info("[FinalStep -> then -> result]", result);
  //             navigateTo("booking/result");
  //           }
  //         })
  //         .catch((err) => {
  //           setErrorMessage(`Message: ${err?.error?.message}`);
  //           setTypeDialog("error");
  //           setIsDialogOpen(true);
  //           console.error("[FinalStep -> apiReserveCheckOut -> error]", err);
  //         });
  //     } else {
  //       const newData = propsContext?.formData!;
  //       localStorage.setItem("reserveDataCollected", JSON.stringify(newData));
  //       setTimeout(() => {
  //         navigateTo("booking/result");
  //       }, 1000);
  //     }
  //   }
  // }, [isDialogOpen]);
  // const handleChangeValue = (newPaymentType: boolean) => {
  //   propsContext?.upDateFormData({
  //     ...propsContext?.formData,
  //     forced: newPaymentType,
  //   });
  // };
  // const handleOnCallBack = (inst: string) => {
  //   if (inst === "continue") {
  //     handleChangeValue(true);
  //     navigateTo("/check_out");
  //   }
  //   if (inst === "try_again") {
  //     navigateTo("/check_out");
  //   }
  //   if (inst === "go_back") {
  //     navigateTo("/");
  //   }
  //   setIsDialogOpen(false);
  // };

  return (
    <GridAtom nameClass="finalStep" gap={12}>
      <LoadingAnimation />
      <TitleAtom type="h1" style={{ color: "#5EBBE3" }}>
        Planeando a próxima aventura...
      </TitleAtom>
      {/* <DialogAtom
        title={typeDialog === "error" ? "Erro de pesquisa" : "Atenção!"}
        description={dialogContent(
          newPrice,
          actualPrice,
          typeDialog,
          errorMessage
        )}
        type={typeDialog}
        isDialogOpen={isDialogOpen}
        onCallBack={handleOnCallBack}
        actionDialog={<ActionDialog onCallBack={handleOnCallBack} />}
      /> */}
    </GridAtom>
  );
};

export default FinalStep;
