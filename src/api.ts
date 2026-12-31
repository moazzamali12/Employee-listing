export type DepartmentName = "IT" | "HR" | "Sales";
export type EmployeeStatus = "Active" | "Inactive";
export interface Employee {
	id: number;
	name: string;
	department: DepartmentName;
	status: EmployeeStatus;
	salary: number;
	address?: { city: string };
}

// The server creates the id, so new data has none
export type NewEmployee = Omit<Employee, "id">;

const BASE_URL = `${import.meta.env.VITE_API_URL}/employees`;

async function request<T>(url: string, options?: RequestInit): Promise<T> {
	const response = await fetch(url, options);
	if (!response.ok) throw new Error(`Request failed (${response.status})`);
	return response.json() as Promise<T>;
}

function withJson(method: string, data: NewEmployee): RequestInit {
	return {
		method,
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(data),
	};
}

export const getEmployees = () => request<Employee[]>(BASE_URL);
export const createEmployee = (data: NewEmployee) =>
	request<Employee>(BASE_URL, withJson("POST", data));
export const updateEmployee = (id: number, data: NewEmployee) =>
	request<Employee>(`${BASE_URL}/${id}`, withJson("PUT", data));
export const deleteEmployee = (id: number) =>
	request<unknown>(`${BASE_URL}/${id}`, { method: "DELETE" });
