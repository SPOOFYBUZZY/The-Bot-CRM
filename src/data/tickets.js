export const tickets = [
  { id: "TICK-001", title: "Login Issues", client: "Acme Corp", priority: "High", status: "Open", date: "2024-01-28", assignedTo: "John Employee" },
  { id: "TICK-002", title: "Feature Request", client: "TechStart Inc", priority: "Low", status: "In Progress", date: "2024-01-29", assignedTo: "John Employee" },
  { id: "TICK-003", title: "Bug Report", client: "Global Solutions", priority: "Medium", status: "Resolved", date: "2024-01-30", assignedTo: "John Employee" },
  { id: "TICK-004", title: "Payment Gateway Issue", client: "Innovation Labs", priority: "High", status: "Open", date: "2024-01-31", assignedTo: "John Employee" },
  { id: "TICK-005", title: "Account Access", client: "NextGen Systems", priority: "Medium", status: "In Progress", date: "2024-02-01", assignedTo: "John Employee" }
];

export const tasks = [
  { id: 1, title: "Prepare monthly report", dueDate: "2024-02-05", priority: "High", status: "In Progress", assignedTo: "John Employee" },
  { id: 2, title: "Client meeting preparation", dueDate: "2024-02-03", priority: "High", status: "Pending", assignedTo: "John Employee" },
  { id: 3, title: "Update CRM records", dueDate: "2024-02-07", priority: "Medium", status: "Completed", assignedTo: "John Employee" },
  { id: 4, title: "Review proposals", dueDate: "2024-02-10", priority: "Low", status: "Pending", assignedTo: "John Employee" }
];

export const visitNotes = [
  { id: 1, client: "Acme Corp", date: "2024-01-20", visitedBy: "John Employee", notes: "Discussed project requirements and timeline", outcome: "Positive" },
  { id: 2, client: "TechStart Inc", date: "2024-01-22", visitedBy: "John Employee", notes: "Presented product demo and answered questions", outcome: "Very Positive" },
  { id: 3, client: "Global Solutions", date: "2024-01-25", visitedBy: "John Employee", notes: "Contract negotiation meeting", outcome: "Neutral" }
];

export const expenses = [
  { id: 1, category: "Travel", amount: "$450", date: "2024-01-15", description: "Client visit - Acme Corp", status: "Approved" },
  { id: 2, category: "Meals", amount: "$120", date: "2024-01-18", description: "Business lunch", status: "Approved" },
  { id: 3, category: "Software", amount: "$299", date: "2024-01-20", description: "Tool subscription", status: "Pending" },
  { id: 4, category: "Office Supplies", amount: "$85", date: "2024-01-22", description: "Presentation materials", status: "Approved" }
];
