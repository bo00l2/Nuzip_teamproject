import MemoPane from "./MemoPane";
import { useEffect, useState } from "react";
import { Star, X } from "lucide-react";
import axios from "axios";

export default function ScrapView({ article }) {
  const [rating, setRating] = useState(0); // 실제 선택된 별점
  const [hover, setHover] = useState(null); // 마우스 오버 시 임시 별점
  const [showRating, setShowRating] = useState(false); // 별점 UI 토글

  const [feedback, setFeedback] = useState(""); // 피드백

  // 기사 바뀔 때 별점 초기화
  useEffect(() => {
    setRating(0);
    setHover(null);
    setShowRating(false);
    setFeedback("");
  }, [article]);

  if (!article)
    return (
      <div className="p-10 text-gray-500 text-center">
        📭 스크랩을 선택하면 내용이 여기에 표시됩니다.
      </div>
    );

  const handleRate = (value) => {
    setRating(value);
    // 나중에 연동할 때 여기서 API 호출
    console.log(`"${article.title}" 평점: ${value}`);
  };

  const handleSaveFeedback = async () => {
    if (rating === 0 ) return;
    try {
      const res = await axios.post("/api/ratings", {
        scrapId: article.id,
        rating,
        feedback,
      });
      alert("저장 완료!")
      console.log("저장 완료:", res.data);
    } catch (err) {
      console.error("저장 실패:", err);
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* 왼쪽: 기사 내용 */}
      <div className="w-1/2 border-r overflow-y-auto p-6 bg-white">
        <h1 className="text-2xl font-bold mb-4">{article.title}</h1>
        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
          {article.content}
        </p>

        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline mt-4 inline-block"
        >
          🔗 원문 보기
        </a>

        {/* ⭐ 별점 버튼 (오른쪽 하단 고정) */}
        <div className="flex justify-end mt-6">
          <button
            onClick={() => setShowRating(true)}
            className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded-lg shadow transition"
          >
            ⭐
          </button>
        </div>

        {/* ⭐ 별점 UI */}
        {showRating && (
          <div className="mt-3 flex flex-col items-end">
            <div className="flex items-center bg-white border rounded-xl shadow-md p-3 space-x-2 w-full max-w-xs">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={28}
                  className={`cursor-pointer transition-colors ${
                    star <= (hover || rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-400"
                  }`}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHover(star)}
                  onMouseLeave={() => setHover(null)}
                />
              ))}

              {/* 닫기 버튼 */}
              <button
                onClick={() => setShowRating(false)}
                className="ml-3 text-gray-500 hover:text-red-500 transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* ⭐ 피드백 박스 */}
            {rating > 0 && (
              <div className="mt-2 w-full max-w-xs flex flex-col">
                <textarea
                  className="w-full border border-gray-300 rounded-lg p-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="별점에 대한 피드백을 작성하세요..."
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                />
                <button
                  onClick={(handleSaveFeedback)}
                  className="mt-2 bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg"
                >
                  저장
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 오른쪽: 메모장 */}
      <div className="w-1/2 p-6 bg-gray-100">
        <MemoPane newsId={article.id} />
      </div>
    </div>
  );
}
