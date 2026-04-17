package com.example.backend.personnel;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "personnel")
public class Personnel {

	@Id
	@GeneratedValue
	private UUID id;

	@Column(nullable = false, length = 120)
	private String firstName;

	@Column(nullable = false, length = 120)
	private String lastName;

	@Column(nullable = false, length = 320)
	private String email;

	@Column(nullable = false, length = 80)
	private String phone;

	@Column(nullable = false, length = 120)
	private String department;

	@Column(nullable = false, length = 120)
	private String position;

	@Column(nullable = false, length = 50)
	private String employmentType;

	@Column(nullable = false)
	private Long salary;

	@Column(nullable = false)
	private LocalDate hireDate;

	@Column(nullable = false, length = 50)
	private String status;

	@Column(nullable = false, length = 200)
	private String officeLocation;

	protected Personnel() {
		// JPA
	}

	public Personnel(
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
		this.firstName = firstName;
		this.lastName = lastName;
		this.email = email;
		this.phone = phone;
		this.department = department;
		this.position = position;
		this.employmentType = employmentType;
		this.salary = salary;
		this.hireDate = hireDate;
		this.status = status;
		this.officeLocation = officeLocation;
	}

	public UUID getId() {
		return id;
	}

	public String getFirstName() {
		return firstName;
	}

	public String getLastName() {
		return lastName;
	}

	public String getEmail() {
		return email;
	}

	public String getPhone() {
		return phone;
	}

	public String getDepartment() {
		return department;
	}

	public String getPosition() {
		return position;
	}

	public String getEmploymentType() {
		return employmentType;
	}

	public Long getSalary() {
		return salary;
	}

	public LocalDate getHireDate() {
		return hireDate;
	}

	public String getStatus() {
		return status;
	}

	public String getOfficeLocation() {
		return officeLocation;
	}

	public void updateFrom(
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
		this.firstName = firstName;
		this.lastName = lastName;
		this.email = email;
		this.phone = phone;
		this.department = department;
		this.position = position;
		this.employmentType = employmentType;
		this.salary = salary;
		this.hireDate = hireDate;
		this.status = status;
		this.officeLocation = officeLocation;
	}
}

