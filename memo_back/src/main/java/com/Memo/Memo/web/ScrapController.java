package com.Memo.Memo.web;

import com.Memo.Memo.Dto.ScrapRequest;
import com.Memo.Memo.Dto.ScrapResponse;
import com.Memo.Memo.service.ScrapService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/scraps")
@RequiredArgsConstructor
public class ScrapController {
    private final ScrapService scrapService;

    // 스크랩 등록
    @PostMapping
    public ResponseEntity<ScrapResponse> createScrap(@RequestBody ScrapRequest request) {
        ScrapResponse response = scrapService.createScrap(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // 사용자별 스크랩 목록 조회
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<ScrapResponse>> getScraps(@PathVariable String userId) {
        return ResponseEntity.ok(scrapService.getScrapsByUser(userId));
    }

    // 단일 스크랩 조회
    @GetMapping("/{id}")
    public ResponseEntity<ScrapResponse> getScrap(@PathVariable Long id) {
        ScrapResponse response = scrapService.getScraps(id);
        return ResponseEntity.ok(response);
    }


    // 스크랩 삭제
    @DeleteMapping("/{id}")
    public ResponseEntity<ScrapResponse> deleteScrap(@PathVariable Long id) {
        scrapService.deleteScrap(id);
        return ResponseEntity.noContent().build();
    }
}
