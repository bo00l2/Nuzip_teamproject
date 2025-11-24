import requests
from transformers import pipeline



# 백엔드 URL 설정 (전체 뉴스)
BACKEND_URL = "http://localhost:8080/api/news?page=0&size=10"

# 감정 분석 모델 로드 
sentiment_analyzer = pipeline("sentiment-analysis", model="nlptown/bert-base-multilingual-uncased-sentiment")



# 긍정/부정/중립 매핑
score_mapping = {
  "1 star": "부정",
  "2 stars": "약간 부정",
  "3 stars": "중립",
  "4 stars": "약간 긍정",
  "5 stars": "긍정"
}

# 기사 본문 감정 분석 함수
def analyze_summary(summary):
  
  if not summary:
    return "중립"
  
  analysis = sentiment_analyzer(summary[:512])[0]
  return score_mapping.get(analysis["label"], "중립")


# 백엔드에서 뉴스 가져오기(예외처리)
try:
    response = requests.get(BACKEND_URL)
    data = response.json()  # List[NewsArticleDto]
except Exception as e:
    print(f"❌ 백엔드 호출 실패: {e}")
    exit()

if not data or len(data) == 0:
    print("❌ 백엔드에서 뉴스 데이터가 없습니다.")
    exit()


# 전체 기사 감정 분석 수행
sentiments = []
for article in data:
  summary = article.get("summary", "")
  sentiment_label = analyze_summary(summary)
  sentiments.append(sentiment_label)

# 결과 출력
for sentiment in sentiments:
  print(f"감정 분석: {sentiment}")