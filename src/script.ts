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
