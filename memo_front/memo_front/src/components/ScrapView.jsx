import MemoPane from "./MemoPane";

export default function ScrapView({ article }) {
  if (!article)
    return (
      <div className="p-10 text-gray-500 text-center">
        📭 스크랩을 선택하면 내용이 여기에 표시됩니다.
      </div>
    );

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
      </div>

      {/* 오른쪽: 메모장 */}
      <div className="w-1/2 p-6 bg-gray-100">
        <MemoPane newsId={article.id} />
      </div>
    </div>
  );
}
