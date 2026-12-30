// Reusable type aliases
type EmployeeId = number;
type DepartmentName = "IT" | "HR" | "Sales";
type EmployeeStatus = "Active" | "Inactive";

interface Address {
	city: string;
}

interface Employee {
	id: EmployeeId;
	name: string;
	department: DepartmentName;
	status: EmployeeStatus;
	salary: number;
	address?: Address;
}

const employees: Employee[] = [
	{
		id: 1,
		name: "Ali Khan",
		department: "IT",
		status: "Active",
		salary: 90000,
		address: { city: "Lahore" },
	},
	{
		id: 2,
		name: "Sara Ahmed",
		department: "HR",
		status: "Active",
		salary: 70000,
		address: { city: "Karachi" },
	},
	{
		id: 3,
		name: "Usman Tariq",
		department: "Sales",
		status: "Inactive",
		salary: 60000,
		address: { city: "Lahore" },
	},
	{
		id: 4,
		name: "Ayesha Noor",
		department: "IT",
		status: "Active",
		salary: 95000,
		address: { city: "Islamabad" },
	},
	{
		id: 5,
		name: "Bilal Aslam",
		department: "Sales",
		status: "Active",
		salary: 65000,
		address: { city: "Multan" },
	},
	{
		id: 6,
		name: "Hina Shah",
		department: "HR",
		status: "Inactive",
		salary: 72000,
		address: { city: "Lahore" },
	},
	{
		id: 7,
		name: "Hamza Iqbal",
		department: "IT",
		status: "Active",
		salary: 85000,
		address: { city: "Faisalabad" },
	},
	{
		id: 8,
		name: "Maryam Ali",
		department: "Sales",
		status: "Active",
		salary: 68000,
		address: { city: "Karachi" },
	},
	{
		id: 9,
		name: "Zain Malik",
		department: "IT",
		status: "Inactive",
		salary: 80000,
		address: { city: "Lahore" },
	},
	{
		id: 10,
		name: "Fatima Raza",
		department: "HR",
		status: "Active",
		salary: 75000,
		address: { city: "Islamabad" },
	},
	{
		id: 11,
		name: "Ahmed Butt",
		department: "Sales",
		status: "Active",
		salary: 62000,
		address: { city: "Sialkot" },
	},
	{
		id: 12,
		name: "Noor Fatima",
		department: "IT",
		status: "Active",
		salary: 100000,
		address: { city: "Lahore" },
	},
	{
		id: 13,
		name: "Omar Farooq",
		department: "HR",
		status: "Active",
		salary: 71000,
		address: { city: "Peshawar" },
	},
	{
		id: 14,
		name: "Sana Javed",
		department: "Sales",
		status: "Inactive",
		salary: 64000,
		address: { city: "Karachi" },
	},
	{ id: 15, name: "Danish Ali", department: "IT", status: "Active", salary: 88000 },
];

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

render(employees);
