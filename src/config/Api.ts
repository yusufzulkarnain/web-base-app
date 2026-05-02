import axios from "axios";

// const API_BASE_URL_KOPERASI = 'http://103.245.39.149:3006';
const API_BASE_URL_KOPERASI = "http://192.168.100.240:3006"; // lokal
const BASE_URLDUMMY = "https://dummyjson.com";

export const postDataKoperasi = async (endpoint: string, data: object) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL_KOPERASI}${endpoint}`,
      data
    );
    return response.data;
  } catch (error: any) {
    const errorMessage =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      error?.message ||
      "Terjadi kesalahan";

    throw new Error(errorMessage);
  }
};

export const getDtaDummy = async (endpoint: string) => {
  try {
    const response = await axios.get(`${BASE_URLDUMMY}${endpoint}`);
    return response.data;
  } catch (error: any) {
    const errorMessage =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      error?.message ||
      "Terjadi kesalahan";

    throw new Error(errorMessage);
  }
};
