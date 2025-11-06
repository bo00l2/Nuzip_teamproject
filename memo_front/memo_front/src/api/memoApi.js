// src/api/memoApi.js
import api from "./axiosInstance";

// ✅ 메모 불러오기
export async function getMemos(scrapId) {
  const res = await api.get(`/api/memos/scrap/${scrapId}`);
  return res.data;
}

// ✅ 메모 추가
export async function addMemo({ scrapId, content }) {
  const res = await api.post("/api/memos", { scrapId, content });
  return res.data;
}

// ✅ 메모 삭제
export async function deleteMemo(memoId) {
  const res = await api.delete(`/api/memos/${memoId}`);
  return res.data;
}
