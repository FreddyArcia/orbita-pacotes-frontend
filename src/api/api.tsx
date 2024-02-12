/*
import axios from "axios";
import { DataItem, GetDataById } from "./types";

const API_URL = "https://arciait.com";

export const getData = async (): Promise<DataItem[]> => {
  try {
    const response = await axios.get<GetDataById[]>(`${API_URL}/id`);
    return response.data;
  } catch (error) {
    console.error("[getData]", error);
    throw error;
  }
};

export const createData = async (data: DataItem): Promise<DataItem[]> => {
  try {
    const response = await axios.post(`${API_URL}/data`, data);
    return response.data;
  } catch (error) {
    console.error("[createData]", error);
    throw error;
  }
};

export const updateData = async (
  id: number,
  data: Partial<DataItem>
): Promise<DataItem> => {
  try {
    const response = await axios.put(`${API_URL}/data/${id}`, data);
    return response.data;
  } catch (error) {
    console.error("[updateData]", error);
    throw error;
  }
};

export const deleteData = async ({id}: GetDataById): Promise<void> => {
  try {
    const response = await axios.delete(`${API_URL}/data/${id}`);
    return response.data;
  } catch (error) {
    console.error("[deleteData]", error);
    throw error;
  }
};
*/
