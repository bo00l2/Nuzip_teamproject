// src/api/scrapApi.js
import axiosInstance from "./axiosInstance";

// userId를 받아서 조회
export const getScraps = async (userId = "testUser") => {
  const res = await axiosInstance.get(`/scraps/user/${userId}`);
  return res.data;
};

export const addScrap = async (scrap) => {
  const res = await axiosInstance.post("/scraps", scrap);
  return res.data;
};

export const deleteScrap = async (id) => {
  await axiosInstance.delete(`/scraps/${id}`);
};
