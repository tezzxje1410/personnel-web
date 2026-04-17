package com.example.backend.users;

import java.time.Instant;
import java.util.UUID;

public record UserAccountResponse(
		UUID id,
		String email,
		Instant createdAt
) {
	static UserAccountResponse from(UserAccount ua) {
		return new UserAccountResponse(ua.getId(), ua.getEmail(), ua.getCreatedAt());
	}
}

