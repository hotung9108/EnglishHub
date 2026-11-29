package com.english_hub.core.modules.classroom.presentation.rest.dto;

import com.english_hub.core.modules.classroom.domain.model.EnglishClass;

public record ClassSummaryResponse(
		Long id,
		String code,
		String name,
		String status,
		Long teacherId) {

	public static ClassSummaryResponse from(EnglishClass englishClass) {
		Long id = englishClass.getId();
		String code = id != null ? "ENG-" + id : null;
		return new ClassSummaryResponse(
				id,
				code,
				englishClass.getName(),
				englishClass.getStatus().name(),
				englishClass.getTeacherId());
	}
}
