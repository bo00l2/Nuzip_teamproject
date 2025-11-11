package com.Memo.Memo.service;

import com.Memo.Memo.GeminiConfig;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

@Service
public class GeminiService {

    private final GeminiConfig config;
    private final HttpClient httpClient;
    private final ObjectMapper objectMapper;

    public GeminiService(GeminiConfig config) {
        this.config = config;
        this.httpClient = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(config.getTimeoutSeconds()))
                .build();
        this.objectMapper = new ObjectMapper();
    }

    /**
     * 사용자 피드백 학습용 호출 (응답 무시)
     */
    public void trainFeedback(String feedback) {
        try {
            String apiKey = config.getApiKey();
            if (apiKey == null || apiKey.isEmpty()) {
                return; // API 키 없으면 무시
            }

            String url = "https://generativelanguage.googleapis.com/v1beta/models/"
                    + config.getModel() + ":generateContent";

            // JSON body에 별점/피드백 그대로 전송
            String jsonBody = """
                {
                  "contents": [
                    { "parts": [{ "text": "%s" }] }
                  ],
                  "generationConfig": {
                    "temperature": %s,
                    "maxOutputTokens": %s
                  }
                }
                """.formatted(feedback, config.getTemperature(), config.getMaxTokens());

            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(url))
                    .header("Content-Type", "application/json; charset=utf-8")
                    .header("x-goog-api-key", apiKey)
                    .POST(HttpRequest.BodyPublishers.ofString(jsonBody))
                    .timeout(Duration.ofSeconds(30))
                    .build();

            // 응답 무시
            httpClient.send(request, HttpResponse.BodyHandlers.discarding());

        } catch (Exception ignored) {
            // 실패 시 무시
        }
    }
}
