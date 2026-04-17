package com.example.backend.personnel;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

public record CreatePersonnelRequest(
		@NotBlank String firstName,
		@NotBlank String lastName,
		@NotBlank @Email String email,
		@NotBlank String phone,
		@NotBlank String department,
		@NotBlank String position,
		@NotBlank String employmentType,
		@NotNull @Min(0) Long salary,
		@NotNull LocalDate hireDate,
		@NotBlank String status,
		@NotBlank String officeLocation
) {
}

