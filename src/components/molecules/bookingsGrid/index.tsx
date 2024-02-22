import { useEffect, useState } from "react";

import {
  TitleAtom,
  GridAtom,
  TableAtom,
} from "../../atoms";

import "./style.css";
import { defautColDefs, testData } from "./defaultData";
import {
  apiGetReservationDetails,
  apiQueryReservationList,
} from "../../../api/apiQuery";
import defaultResultApi from "./defaultData/defaultResultApi.json";
import reservationsDefaultResultApi from "./defaultData/reservationsDefaultResultApi.json";
import { ResultReservationListApiType } from "./type";
import { useAtom } from "jotai";
import { newReservationDetailsDataAtom } from "../../../store/reservationDetails";
import { navigateTo } from "../../../utils";
import { decodeState } from "../bookingDetail/hook/decodeState";

export const BookingsGridMolecule = () => {
  const devMode = import.meta.env.MODE === "development";
  const [, setReservationDetailsData] = useAtom(newReservationDetailsDataAtom);
  const [rowData, setRowData] = useState(testData);
 
  const onCellClicked = (params: any) => {
    if (params.colDef.field) {
      handleGotoResult(params.data);
    }
  };

  const handleResearch = async () => {
    if (!devMode) {
      return await apiQueryReservationList();
    } else {
      return defaultResultApi;
    }
  };

  const handleReservationDetails = async (id: number) => {
    if (!devMode) {
      return await apiGetReservationDetails(id);
    } else if (devMode) {
      return reservationsDefaultResultApi;
    }
  };

  const handleGotoResult = (data: any) => {
    handleReservationDetails(data.id)
      .then((result: any) => {
        console.log("\n[apiGetReservationDetails result]", result);
        setReservationDetailsData(result);
        localStorage.setItem("reservationDetailsData", JSON.stringify(result));
        navigateTo("/booking/detail");
      })
      .catch((error) => {
        console.error("\n[apiGetReservationDetails error]", error);
      });
  };

  const handleRowData = (data: ResultReservationListApiType[]) => {
    return data?.map((item: ResultReservationListApiType) => {
      return {
        id: item?.reserve_id,
        reserva: item?.reserve_created_at.split(" ")[0],
        referencia: `${item?.reserve_uuid.split("-")[0]}...`,
        estado: decodeState(item.active, item.archived, item.cancelled),
        titular: `${item?.holder_details[0]?.name} ${item?.holder_details[0]?.last_name}`,
        check_in: item?.checkin_date,
        check_out: item?.checkout_date,
        cancelamento: item?.cancellation_terms[0]?.cancellation_date,
      };
    });
  };

  useEffect(() => {
    if (rowData) {
      handleResearch()
        .then((result: any) => {
          if (result.error) {
            setRowData([]);
            console.error("[apiQueryReservationList Error]", result);
          } else {
            setRowData(handleRowData(result));
            console.log("[apiQueryReservationList result]", result);
          }
        })
        .catch((err: any) => {
          console.error("[handleResearch apiQueryReservationList Error]", err);
        });
    }
  }, []);

  return (
    <GridAtom gap={7} p={2} nameClass="comparatorGridResultMolecule">
      <TitleAtom type="h1">Reservas</TitleAtom>
      <GridAtom gap={3}>
        
        <TableAtom
          mainColDefs={defautColDefs}
          rowData={rowData ?? []}
          onCellClicked={onCellClicked}
          tableStyle="table"
        />
      </GridAtom>
    </GridAtom>
  );
};

export default BookingsGridMolecule;
