package com.example.backend.users;

import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
public class UserAccountController {

	private final UserAccountRepository repo;

	public UserAccountController(UserAccountRepository repo) {
		this.repo = repo;
	}

	@GetMapping
	public List<UserAccountResponse> list() {
		return repo.findAll().stream().map(UserAccountResponse::from).toList();
	}

	@PostMapping
	public ResponseEntity<?> create(@Valid @RequestBody CreateUserRequest req) {
		try {
			var saved = repo.save(new UserAccount(req.email().trim()));
			return ResponseEntity.created(URI.create("/api/users/" + saved.getId()))
					.body(UserAccountResponse.from(saved));
		} catch (DataIntegrityViolationException e) {
			// e.g. unique constraint on email
			var problem = ProblemDetail.forStatus(HttpStatus.CONFLICT);
			problem.setTitle("Email already exists");
			problem.setDetail("A user with that email already exists.");
			return ResponseEntity.status(HttpStatus.CONFLICT).body(problem);
		}
	}
}

