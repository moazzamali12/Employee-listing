import { getEmployees, type Employee } from "./api";

//pure utility functions
function getCity(employee: Employee): string {
	return employee.address?.city ?? "Not set";
}

function formatSalary(amount: number): string {
	return amount.toLocaleString("en-PK");
}
//render table
function render(list: Employee[]): void {
	const body = document.querySelector("#employee-body");
	if (!body) return;
	body.replaceChildren();

	list.forEach((employee) => {
		const row = document.createElement("tr");
		const values = [
			employee.id,
			employee.name,
			employee.department,
			employee.status,
			formatSalary(employee.salary),
			getCity(employee),
		];

		values.forEach((value) => {
			const cell = document.createElement("td");
			cell.textContent = String(value);
			row.append(cell);
		});

		body.append(row);
	});
}

getEmployees().then(render);
