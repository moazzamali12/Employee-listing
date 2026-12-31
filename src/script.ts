import {
	createEmployee,
	deleteEmployee,
	getEmployees,
	updateEmployee,
	type DepartmentName,
	type Employee,
	type EmployeeStatus,
} from "./api";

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
		const actions = document.createElement("td");
		actions.append(
			createButton("Edit", employee.name, () => startEdit(employee)),
			createButton("Delete", employee.name, () => removeEmployee(employee)),
		);
		row.append(actions);

		body.append(row);
	});
}

function showMessage(text: string): void {
	const message = document.querySelector("#message");
	if (message) message.textContent = text;
}

// Full list received from the server
let employees: Employee[] = [];

const searchInput = document.querySelector<HTMLInputElement>("#search")!;
const departmentSelect = document.querySelector<HTMLSelectElement>("#department")!;
const sortSelect = document.querySelector<HTMLSelectElement>("#sort")!;
const prevButton = document.querySelector<HTMLButtonElement>("#prev")!;
const nextButton = document.querySelector<HTMLButtonElement>("#next")!;
const pageInfo = document.querySelector("#page-info")!;

const PAGE_SIZE = 5;
let page = 1;

function showPage(): void {
	const text = searchInput.value.trim().toLowerCase();
	const department = departmentSelect.value;
	const sortBy = sortSelect.value;

	const matches = employees
		.filter((employee) => employee.name.toLowerCase().includes(text))
		.filter((employee) => !department || employee.department === department)
		.sort((a, b) => {
			if (sortBy === "name") return a.name.localeCompare(b.name);
			if (sortBy === "salary") return a.salary - b.salary;
			return a.id - b.id;
		});

	const totalPages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
	page = Math.min(page, totalPages);
	const start = (page - 1) * PAGE_SIZE;

	render(matches.slice(start, start + PAGE_SIZE));
	showMessage(matches.length ? "" : "No employees found.");
	pageInfo.textContent = `Page ${page} of ${totalPages}`;
	prevButton.disabled = page === 1;
	nextButton.disabled = page === totalPages;
}

function setupControls(): void {
	[searchInput, departmentSelect, sortSelect].forEach((control) => {
		control.addEventListener("input", () => {
			page = 1;
			showPage();
		});
	});
	prevButton.addEventListener("click", () => {
		page--;
		showPage();
	});
	nextButton.addEventListener("click", () => {
		page++;
		showPage();
	});
}

const form = document.querySelector("form")!;
const saveButton = form.querySelector("button")!;
const field = (id: string) => document.querySelector<HTMLInputElement>(id)!;

// 0 means adding, otherwise the id being edited
let editingId = 0;

function createButton(text: string, name: string, onClick: () => void): HTMLButtonElement {
	const button = document.createElement("button");
	button.type = "button";
	button.textContent = text;
	button.ariaLabel = `${text} ${name}`;
	button.onclick = onClick;
	return button;
}

function startEdit(employee: Employee): void {
	editingId = employee.id;
	field("#emp-name").value = employee.name;
	field("#emp-department").value = employee.department;
	field("#emp-status").value = employee.status;
	field("#emp-salary").value = String(employee.salary);
	field("#emp-name").focus();
}

// Used for add, update and delete
async function saveChange(change: () => Promise<unknown>): Promise<void> {
	saveButton.disabled = true;
	showMessage("Saving...");
	try {
		await change();
		employees = await getEmployees();
		form.reset();
		showPage();
	} catch {
		showMessage("Something went wrong. Please try again.");
	} finally {
		saveButton.disabled = false;
	}
}

function removeEmployee(employee: Employee): void {
	if (confirm(`Delete ${employee.name}?`)) saveChange(() => deleteEmployee(employee.id));
}

form.onreset = () => {
	editingId = 0;
};

form.onsubmit = (event) => {
	event.preventDefault();
	const data = {
		name: field("#emp-name").value.trim(),
		department: field("#emp-department").value as DepartmentName,
		status: field("#emp-status").value as EmployeeStatus,
		salary: Number(field("#emp-salary").value),
	};
	const old = employees.find((employee) => employee.id === editingId);
	saveChange(() => (old ? updateEmployee(old.id, { ...old, ...data }) : createEmployee(data)));
};

async function loadEmployees(): Promise<void> {
	showMessage("Loading employees...");
	try {
		employees = await getEmployees();
		showPage();
		setupControls();
	} catch {
		showMessage("Could not load employees. Check that the API is running, then refresh.");
	}
}

loadEmployees();
