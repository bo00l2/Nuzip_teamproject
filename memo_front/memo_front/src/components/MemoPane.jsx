import { useEffect, useState } from "react";
import axios from "axios";
import styles from "./MemoPane.module.css";

// API 호출 함수
// 외부 파일 의존성을 제거하고 이 파일 내부에 정의
const BASE_URL = "/api/memos";

const getMemos = (scrapId) => {
  // 메모 목록 조회: GET /api/memos/scrap/{scrapId}
  return axios.get(`${BASE_URL}/scrap/${scrapId}`).then((res) => res.data);
};

const addMemo = (memoData) => {
  // 메모 추가: POST /api/memos
  return axios.post(BASE_URL, memoData).then((res) => res.data);
};

const updateMemo = (id, memoData) =>
  axios.put(`${BASE_URL}/${id}`, memoData).then((res) => res.data);

const deleteMemo = (id) => {
  // 메모 삭제: DELETE /api/memos/{id}
  return axios.delete(`${BASE_URL}/${id}`);
};

// 500 에러 방지 유효성 검사 함수
// scrapId가 유효한 DB ID(1 이상의 숫자)인지 확인
const isValidId = (id) => id && typeof id === "number" && id > 0;

export default function MemoPane({newsId}) {
  const scrapId = newsId;


  const [memos, setMemos] = useState([]);
  const [newMemo, setNewMemo] = useState("");
  const [editingId, setEditingId] = useState(null) // 수정 중인 메모 ID
  // 어떤 메모를 수정 중인지 표시하는 상태
  const [editContent, setEditContent] = useState("");


  // 메모 불러오기 (Read)
  useEffect(() => {
    // 1. scrapId가 유효한 ID일 때만 DB에서 메모를 불러옵니다.
    if (isValidId(scrapId)) {
      getMemos(scrapId)
        .then(setMemos)
        .catch((err) => {
          console.warn("⚠️ 메모 불러오기 실패");
          // 서버 응답 오류 발생 시 상세 로그 출력
          if (axios.isAxiosError(err) && err.response?.status !== 404) {
            console.error(
              "메모 로드 중 심각한 오류 (500 에러 가능성):",
              err.response?.data
            );
          }
        });
    } else {
      setMemos([]); // ID가 없거나 유효하지 않으면 목록을 비웁니다.
    }
  }, [scrapId]);

  // 메모 추가 (Create)
  const handleAddMemo = async () => {
    if (!newMemo.trim()) return;

    // 2. 유효성 검사: scrapId가 유효하지 않으면 요청을 보내지 않습니다. (Scrap not found 500 에러 방지)
    if (!isValidId(scrapId)) {
      console.warn(
        "🚨 스크랩 ID가 유효하지 않아 메모를 저장할 수 없습니다. (ID:",
        scrapId,
        ")"
      );
      return;
    }

    try {
      // scrapId를 scrapId로 사용하여 저장
      const saved = await addMemo({ scrapId: scrapId, content: newMemo });
      setMemos((prev) => [saved, ...prev]);
      setNewMemo("");
    } catch (err) {
      // 저장 실패 시 상세 응답 데이터 출력
      if (axios.isAxiosError(err) && err.response) {
        console.error("메모 저장 실패: 서버 응답:", err.response.data);
      } else {
        console.error("메모 저장 실패:", err);
      }
    }
  };

  // 메모 수정(Edit)
  const handleEditStart = (memo) => {
    setEditingId(memo.id);
    setEditContent(memo.content);
  }

  // 메모 수정 취소
  const handleEditCancel = () => {
    setEditingId(null);
    setEditContent("");
  }

  // 메모 수정 저장
  const handleEditSave = async (id) => {
    if (!editContent.trim()) return;
    try {
      const updated = await updateMemo(id, {
        scrapId,
        content: editContent,
      });
      setMemos((prev) =>
        prev.map((m) => (m.id === id ? updated : m))
    );
    setEditingId(null);
    setEditContent("");
    } catch (err) {
      console.error("메모 수정 실패: ", err)
    }
  }

  // 메모 삭제 (Delete)
  const handleDeleteMemo = async (id) => {
    try {
      await deleteMemo(id);
      setMemos((prev) => prev.filter((memo) => memo.id !== id));
    } catch (err) {
      console.error("메모 삭제 실패:", err);
    }
  };

  const currentScrapIdDisplay = isValidId(scrapId) ? scrapId : "ID 없음";

  return (
    <div className="h-full overflow-y-auto bg-gray-50 p-4 rounded-xl shadow-lg flex flex-col items-center">
      <h2 className="text-xl font-bold mb-4 text-gray-800">
        📝 {currentScrapIdDisplay} 님의 메모
      </h2>

      {/* 메모 입력창 */}
      <div className="w-3/4 mb-6 flex flex-col items-center">
        <textarea
          type="text"
          value={newMemo}
          onChange={(e) => setNewMemo(e.target.value)}
          placeholder={
            isValidId(scrapId)
              ? "메모를 입력하세요"
              : "스크랩 ID가 유효하지 않아 작성 불가"
          }
          disabled={!isValidId(scrapId)} // ID가 없으면 입력 비활성화
          rows={5}
          className="w-full h-32 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 
          disabled:bg-gray-200 resize-none shadow-sm bg-yellow-50"
        />
        <button
          onClick={handleAddMemo}
          disabled={!isValidId(scrapId)} // ID가 없으면 버튼 비활성화
          className={styles.memoButton}
        >
          저장
        </button>
      </div>

      {/* 메모 목록 */}
      <div className="w-3/4 space-y-2">
        {memos.length > 0 ? (
          memos.map((memo) => (
            <div
              key={memo.id}
              className="bg-white p-3 rounded-lg shadow flex justify-between items-center border border-gray-100"
            >
              {editingId === memo.id ? (
                // 수정 모드
                <div className="flex-1 flex items-center gap-2">
                  <input
                    type="text"
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="flex-1 border border-gray-300 rounded px-2 py-1 resize-none"
                  />
                  <button
                    onClick={() => handleEditSave(memo.id)}
                    className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                  >
                    저장
                  </button>
                  <button
                    onClick={handleEditCancel}
                    className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500"
                  >
                    취소
                  </button>
                </div>
              ) : (
                // 일반 모드
                <>
                  <div className="flex-1">
                    <p className="text-gray-800">{memo.content}</p>
                    <span className="text-xs text-gray-500">
                      {memo.updatedAt}
                    </span>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => handleEditStart(memo)}
                      className="text-blue-500 text-sm hover:text-blue-700"
                    >
                      수정
                    </button>
                    <button
                      onClick={() => handleDeleteMemo(memo.id)}
                      className="text-red-500 text-sm p-1 hover:text-red-700"
                    >
                      삭제
                    </button>
                  </div>
                </>
              )}
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center mt-6">
            {isValidId(scrapId)
              ? "작성된 메모가 없습니다."
              : "스크랩 ID가 유효해야 메모를 볼 수 있습니다."}
          </p>
        )}
      </div>
    </div>
  );}