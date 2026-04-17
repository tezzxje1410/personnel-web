package com.example.backend.personnel;

import jakarta.validation.Valid;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/personnel")
@CrossOrigin(origins = { "http://localhost:5173", "http://127.0.0.1:5173" })
public class PersonnelController {

	private final PersonnelRepository repo;

	public PersonnelController(PersonnelRepository repo) {
		this.repo = repo;
	}

	@GetMapping
	public List<PersonnelResponse> list() {
		return repo.findAll().stream().map(PersonnelResponse::from).toList();
	}

	@PostMapping
	public ResponseEntity<PersonnelResponse> create(@Valid @RequestBody CreatePersonnelRequest req) {
		var saved = repo.save(new Personnel(
				req.firstName(),
				req.lastName(),
				req.email(),
				req.phone(),
				req.department(),
				req.position(),
				req.employmentType(),
				req.salary(),
				req.hireDate(),
				req.status(),
				req.officeLocation()
		));
		return ResponseEntity.status(HttpStatus.CREATED).body(PersonnelResponse.from(saved));
	}

	@PutMapping("/{id}")
	public ResponseEntity<PersonnelResponse> update(
			@PathVariable UUID id,
			@Valid @RequestBody CreatePersonnelRequest req
	) {
		var p = repo.findById(id).orElse(null);
		if (p == null) {
			return ResponseEntity.notFound().build();
		}

		p.updateFrom(
				req.firstName(),
				req.lastName(),
				req.email(),
				req.phone(),
				req.department(),
				req.position(),
				req.employmentType(),
				req.salary(),
				req.hireDate(),
				req.status(),
				req.officeLocation()
		);
		var saved = repo.save(p);
		return ResponseEntity.ok(PersonnelResponse.from(saved));
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> delete(@PathVariable UUID id) {
		if (!repo.existsById(id)) {
			return ResponseEntity.notFound().build();
		}
		repo.deleteById(id);
		return ResponseEntity.noContent().build();
	}
}

