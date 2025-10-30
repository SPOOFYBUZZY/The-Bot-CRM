export const invoices = [
  { id: "INV-001", client: "Acme Corp", amount: "$25,000", date: "2024-01-10", dueDate: "2024-02-10", status: "Paid" },
  { id: "INV-002", client: "TechStart Inc", amount: "$37,500", date: "2024-01-15", dueDate: "2024-02-15", status: "Pending" },
  { id: "INV-003", client: "Global Solutions", amount: "$60,000", date: "2024-01-20", dueDate: "2024-02-20", status: "Overdue" },
  { id: "INV-004", client: "Innovation Labs", amount: "$45,000", date: "2024-01-25", dueDate: "2024-02-25", status: "Pending" },
  { id: "INV-005", client: "NextGen Systems", amount: "$75,000", date: "2024-01-28", dueDate: "2024-02-28", status: "Paid" }
];

export const payments = [
  { id: 1, invoice: "INV-001", client: "Acme Corp", amount: "$25,000", date: "2024-02-08", method: "Bank Transfer", status: "Completed" },
  { id: 2, invoice: "INV-005", client: "NextGen Systems", amount: "$75,000", date: "2024-02-10", method: "Credit Card", status: "Completed" },
  { id: 3, invoice: "INV-002", client: "TechStart Inc", amount: "$37,500", date: "2024-02-12", method: "PayPal", status: "Processing" }
];

export const estimates = [
  { id: "EST-001", client: "Acme Corp", amount: "$50,000", date: "2024-01-05", validUntil: "2024-02-05", status: "Accepted" },
  { id: "EST-002", client: "TechStart Inc", amount: "$75,000", date: "2024-01-12", validUntil: "2024-02-12", status: "Pending" },
  { id: "EST-003", client: "Global Solutions", amount: "$120,000", date: "2024-01-18", validUntil: "2024-02-18", status: "Rejected" }
];
