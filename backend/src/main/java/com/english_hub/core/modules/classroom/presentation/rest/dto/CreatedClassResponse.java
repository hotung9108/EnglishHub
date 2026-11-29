package com.english_hub.core.modules.classroom.presentation.rest.dto;

public record CreatedClassResponse(String message, long id, String code) {
	public CreatedClassResponse(String message, long id) {
		this(message, id, "ENG-" + id);
	}
}
