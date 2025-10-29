import { axiosInstance } from "./axiosInstance";

export const createShortUrl = async (longUrl) => {
  try {
    const response = await axiosInstance.post(`/shorten`, { longUrl });
    return response.data;
  } catch (error) {
    throw error?.response.data || error;
  }
};

export const clickShortenedLink = async (shortId) => {
  try {
    const response = await axiosInstance.get(`/${shortId}`);
    return response.data;
  } catch (error) {
    throw error?.response.data || error;
  }
};

export const getAnalytics = async () => {
  try {
    const response = await axiosInstance.get(`/analytics`);
    return response.data;
  } catch (error) {
    throw error?.response.data || error;
  }
};
