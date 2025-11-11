import { useState, useEffect } from "react";
import { useScrap } from "../context/ScrapContext";
import ScrapView from "../components/ScrapView";

export default function ScrapPage() {
  const { scraps, setScraps } = useScrap();
  const [selectedArticle, setSelectedArticle] = useState(null);

  // 🔹 더미 데이터 (초기 테스트용)
  useEffect(() => {
    if (scraps.length === 0) {
      const dummyData = [
        {
          id: 1,
          title: "AI 보안의 새로운 패러다임",
          content: "AI 기술이 발전하면서 보안 위협도 함께 진화하고 있다...",
          url: "https://news.example.com/ai-security",
        },
        {
          id: 2,
          title: "2025년 사이버 공격 트렌드",
          content: "기업 대상 랜섬웨어 공격이 증가하고 있다...",
          url: "https://news.example.com/cyber-trends",
        },
        {
          id: 3,
          title: "개인정보 보호 강화법 시행",
          content:
            "새로운 개인정보 보호법이 발효되어 기업들의 대응이 요구된다...",
          url: "https://news.example.com/privacy-law",
        },
      ];
      setScraps(dummyData);
      setSelectedArticle(dummyData[0]); // 첫 번째 기사 자동 선택
    }
  }, [scraps, setScraps]);

  return (
    <div className="flex h-screen w-screen bg-gray-100">
      {/* 왼쪽: 스크랩 목록 */}
      <div className="w-1/4 border-r bg-gray-100 p-4 overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">📑 스크랩 목록</h2>
        <ul className="space-y-2">
          {scraps.map((article) => (
            <li
              key={article.id}
              className={`cursor-pointer p-3 rounded-lg ${
                selectedArticle?.id === article.id
                  ? "bg-blue-100 border border-blue-400"
                  : "hover:bg-gray-200"
              }`}
              onClick={() => setSelectedArticle(article)}
            >
              {article.title}
            </li>
          ))}
          ~
        </ul>
      </div>

      {/* 오른쪽: 기사 + 메모 */}
      <div className="flex-1">
        <ScrapView article={selectedArticle} />~
      </div>
    </div>
  );
}
