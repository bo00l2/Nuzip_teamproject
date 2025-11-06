import React from "react";
import { useScrap } from "../context/ScrapContext";

export default function ScrapList({ onSelect }) {
  const { scraps, loading } = useScrap();

  if (loading) return <p className="p-4">로딩중...</p>;

  return (
    <div className="w-1/4 border-r bg-gray-50 p-4">
      <h2 className="text-xl font-bold mb-4">📌 스크랩 목록</h2>
      <ul className="space-y-2">
        {scraps.map((scrap) => (
          <li
            key={scrap.id}
            onClick={() => onSelect(scrap)}
            className="cursor-pointer rounded-md p-3 hover:bg-gray-200"
          >
            <h3 className="font-semibold text-sm">{scrap.title}</h3>
            <p className="text-xs text-gray-500 mt-1 line-clamp-2">
              {scrap.content?.slice(0, 80)}
              {scrap.content && scrap.content.length > 80 ? "..." : ""}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
