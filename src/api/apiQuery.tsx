import { DataFormType } from "../components/organisms/checkOut/type";
import { executeWorkspaceScript, username } from "../utils";

const appfolder = "dev_orbita"

// []
// export const apiQueryComparator = async (data: any) => {
//   const {
//     hotel,
//     region,
//     country,
//     pensionType,
//     checkInDate,
//     checkOutDate,
//     distribution,
//     level,
//   } = data;

//   const response_result = await executeWorkspaceScript(
//     `f/${appfolder}/orbita_backendsearch`,
//     {
//       hotel: hotel,
//       region: region,
//       country: country,
//       check_in: checkInDate,
//       check_out: checkOutDate,
//       pension_type: pensionType,
//       distribution: distribution,
//       booking_type: level,
//       user_id: username,
//     }
//   );

//   return response_result;
// };

// export const apiQueryResearch = async () => {
//   const response_result = await executeWorkspaceScript(
//     `f/${appfolder}/getSearchesInTimeInterval`,
//     {
//       database: "$res:u/automacao/OrbitaDB",
//       user_id: username,
//     }
//   );
//   return response_result;
// };

// export const apiQueryReservationList = async () => {
//   const response_result = await executeWorkspaceScript(
//     `f/${appfolder}/ReservationList`,
//     {
//       database: "$res:u/automacao/OrbitaDB",
//       user_id: username,
//     }
//   );

//   return response_result;
// };

// export const apiComparatorGetResults = async (search_uuid: string) => {
//   try {
//     const response_result = await executeWorkspaceScript(
//       `f/${appfolder}/search_results_script`,
//       {
//         search_uuid: search_uuid,
//       }
//     );
//     return response_result;
//   } catch (error) {
//     return error;
//   }
// };

export const apiReserveCheckOut = async (data: DataFormType) => {
  try {
    const response_result = await executeWorkspaceScript(
      `f/${appfolder}/ReserveCheckOut`,
      {
        hotel_id: data.hotel_id,
        forced: data.forced,
        payment_type: data.payment_type,
        user_id: username,
        holder: data.holder,
        tax_info: data.tax_info,
        room_detail: data.room_detail,
      }
    );
    return response_result;
  } catch (error) {
    return error;
  }
};

// export const apiGetReservationDetails = async (reserve_id: number) => {
//   try {
//     const response_result = await executeWorkspaceScript(
//       `f/${appfolder}/get_reservation_details`,
//       {
//         reserve_id: reserve_id,
//       }
//     );
//     return response_result;
//   } catch (error) {
//     return error;
//   }
// };

// export const apiDeleteReservation = async (reserve_uuid: string) => {
//   try {
//     const response_result = await executeWorkspaceScript(
//       `f/${appfolder}/reserve_cancellation`,
//       {
//         confirm: true,
//         user_id: username,
//         reservation_uuid: reserve_uuid,
//       }
//     );
//     return response_result;
//   } catch (error) {
//     return error;
//   }
// };
