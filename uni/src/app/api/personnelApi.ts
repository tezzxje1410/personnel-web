import { Personnel } from "../components/personnel-data";

const API_BASE_URL =
	(import.meta as any).env?.VITE_API_URL ?? "http://localhost:8080";

function toCreatePayload(person: Personnel) {
	// Backend generates `id`, so we intentionally omit it here.
	return {
		firstName: person.firstName,
		lastName: person.lastName,
		email: person.email,
		phone: person.phone,
		department: person.department,
		position: person.position,
		employmentType: person.employmentType,
		salary: person.salary,
		hireDate: person.hireDate,
		status: person.status,
		officeLocation: person.officeLocation,
	};
}

async function handleJsonResponse(res: Response) {
	if (!res.ok) {
		let message = `Request failed: ${res.status}`;
		try {
			const text = await res.text();
			if (text) message = `${message} - ${text}`;
		} catch {
			// ignore
		}
		throw new Error(message);
	}
	return res.json();
}

export async function getPersonnel(): Promise<Personnel[]> {
	const res = await fetch(`${API_BASE_URL}/api/personnel`);
	return handleJsonResponse(res);
}

export async function createPersonnel(person: Personnel): Promise<Personnel> {
	const res = await fetch(`${API_BASE_URL}/api/personnel`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(toCreatePayload(person)),
	});
	return handleJsonResponse(res);
}

export async function updatePersonnel(
	id: string,
	person: Personnel
): Promise<Personnel> {
	const res = await fetch(`${API_BASE_URL}/api/personnel/${id}`, {
		method: "PUT",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(toCreatePayload(person)),
	});
	return handleJsonResponse(res);
}

export async function deletePersonnel(id: string): Promise<void> {
	const res = await fetch(`${API_BASE_URL}/api/personnel/${id}`, {
		method: "DELETE",
	});
	if (!res.ok && res.status !== 204) {
		await handleJsonResponse(res);
	}
}

