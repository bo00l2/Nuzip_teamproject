package com.Memo.Memo;

import lombok.Data;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

@Data
@Component
@ConfigurationProperties(prefix = "gemini") // application.yml 설정 기준
public class GeminiConfig {
    private String apiKey;
    private String model;
    private int maxTokens;
    private double temperature;
    private int timeoutSeconds;
}