package com.Memo.Memo.web;

import com.Memo.Memo.Entity.Rating;
import com.Memo.Memo.Entity.RatingRepository;
import com.Memo.Memo.service.GeminiService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ratings")
@RequiredArgsConstructor
public class RatingController {

    private final RatingRepository repository;
    private final GeminiService geminiService;

    @PostMapping
    public ResponseEntity<Rating> saveRating(@RequestBody Rating rating) {
        if (rating.getScrapId() == null) {
            return ResponseEntity.badRequest().build();
        }

        // 1️⃣ DB 저장 또는 업데이트
        Rating savedRating = repository.findByScrapId(rating.getScrapId())
                .map(existing -> {
                    existing.setRating(rating.getRating());
                    existing.setFeedback(rating.getFeedback());
                    return repository.save(existing);
                })
                .orElseGet(() -> repository.save(rating));

        // 2️⃣ Gemini 학습 호출 (응답 무시)
        try {
            String feedbackForGemini = "별점: " + savedRating.getRating() +
                    ", 피드백: " + savedRating.getFeedback();
            geminiService.trainFeedback(feedbackForGemini);
        } catch (Exception ignored) {
            // 학습 실패시 무시
        }

        return ResponseEntity.ok(savedRating);
    }
}
