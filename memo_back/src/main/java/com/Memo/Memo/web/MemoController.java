package com.Memo.Memo.web;

import com.Memo.Memo.Dto.MemoRequest;
import com.Memo.Memo.Dto.MemoResponse;
import com.Memo.Memo.service.MemoService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/memos")
public class MemoController {

    private final MemoService memoService;

    @PostMapping
    public ResponseEntity<MemoResponse> create(@RequestBody MemoRequest request) {
        // 성공적인 자원 생성 시 HTTP 201 Created를 반환하도록 수정
        return ResponseEntity.status(201).body(memoService.createMemo(request));
    }

    // 특정 기사에 해당하는 메모 전체 조회
    @GetMapping("/scrap/{scrapId}")
    public ResponseEntity<List<MemoResponse>> getMemosByArticleId(@PathVariable Long scrapId) {
        List<MemoResponse> responses = memoService.getMemos(scrapId);
        return ResponseEntity.ok(responses);
    }

    @PutMapping("/{id}")
    public ResponseEntity<MemoResponse> update(@PathVariable Long id, @RequestBody MemoRequest request) {
        return ResponseEntity.ok(memoService.updateMemo(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        memoService.deleteMemo(id);
        return ResponseEntity.noContent().build();
    }
}
