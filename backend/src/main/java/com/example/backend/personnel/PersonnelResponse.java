package com.example.backend.personnel;

import java.time.LocalDate;
import java.util.UUID;

public record PersonnelResponse(
		UUID id,
		String firstName,
		String lastName,
		String email,
		String phone,
		String department,
		String position,
		String employmentType,
		Long salary,
		LocalDate hireDate,
		String status,
		String officeLocation
) {
	static PersonnelResponse from(Personnel p) {
		return new PersonnelResponse(
				p.getId(),
				p.getFirstName(),
				p.getLastName(),
				p.getEmail(),
				p.getPhone(),
				p.getDepartment(),
				p.getPosition(),
				p.getEmploymentType(),
				p.getSalary(),
				p.getHireDate(),
				p.getStatus(),
				p.getOfficeLocation()
		);
	}
}

