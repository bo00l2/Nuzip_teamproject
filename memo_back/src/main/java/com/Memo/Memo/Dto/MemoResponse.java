package com.Memo.Memo.Dto;

public record MemoResponse(
        Long id,
        String userId,
        String content,
        String updatedAt
) {

}
