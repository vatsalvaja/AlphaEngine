export const adminOverviewStats = [
  {
    label: "Total Revenue",
    value: "$284.5K",
    change: "+12.4%",
    detail: "vs last month",
  },
  {
    label: "Active Customers",
    value: "8,492",
    change: "+5.1%",
    detail: "314 new this week",
  },
  {
    label: "Pending Reviews",
    value: "126",
    change: "-18.2%",
    detail: "ops queue status",
  },
  {
    label: "Failed Payments",
    value: "23",
    change: "-2.8%",
    detail: "last 24 hours",
  },
];

export const adminUsers = [
  {
    id: "USR-1001",
    name: "Riya Shah",
    email: "riya@northstar.io",
    plan: "Enterprise",
    status: "Active",
    joinedAt: "12 Apr 2026",
    mrr: "$3,200",
  },
  {
    id: "USR-1002",
    name: "Marcus Reed",
    email: "marcus@deltaflow.com",
    plan: "Pro",
    status: "Trial",
    joinedAt: "10 Apr 2026",
    mrr: "$640",
  },
  {
    id: "USR-1003",
    name: "Aanya Patel",
    email: "aanya@fincrest.ai",
    plan: "Pro",
    status: "Active",
    joinedAt: "09 Apr 2026",
    mrr: "$640",
  },
  {
    id: "USR-1004",
    name: "Daniel Brooks",
    email: "daniel@hedgesync.io",
    plan: "Starter",
    status: "Past Due",
    joinedAt: "07 Apr 2026",
    mrr: "$149",
  },
  {
    id: "USR-1005",
    name: "Neha Verma",
    email: "neha@signalgrid.in",
    plan: "Enterprise",
    status: "Active",
    joinedAt: "05 Apr 2026",
    mrr: "$4,800",
  },
  {
    id: "USR-1006",
    name: "Omar Hassan",
    email: "omar@tradelogix.co",
    plan: "Starter",
    status: "Suspended",
    joinedAt: "02 Apr 2026",
    mrr: "$0",
  },
];

export const adminOrders = [
  {
    id: "ORD-48392",
    customer: "Northstar Capital",
    amount: "$12,840",
    status: "Settled",
    method: "Card",
    date: "27 Apr 2026",
  },
  {
    id: "ORD-48370",
    customer: "SignalGrid",
    amount: "$4,800",
    status: "Processing",
    method: "Wire",
    date: "27 Apr 2026",
  },
  {
    id: "ORD-48312",
    customer: "HedgeSync",
    amount: "$149",
    status: "Failed",
    method: "Card",
    date: "26 Apr 2026",
  },
  {
    id: "ORD-48284",
    customer: "DeltaFlow",
    amount: "$640",
    status: "Refunded",
    method: "UPI",
    date: "25 Apr 2026",
  },
  {
    id: "ORD-48230",
    customer: "Fincrest AI",
    amount: "$640",
    status: "Settled",
    method: "Card",
    date: "24 Apr 2026",
  },
  {
    id: "ORD-48177",
    customer: "Volta Markets",
    amount: "$2,240",
    status: "Settled",
    method: "ACH",
    date: "23 Apr 2026",
  },
];

export const adminActivity = [
  {
    title: "Billing webhook retried",
    detail: "Stripe invoice INV-2011 reprocessed successfully.",
    time: "5 minutes ago",
  },
  {
    title: "New enterprise workspace",
    detail: "SignalGrid invited 12 operators and enabled SSO.",
    time: "22 minutes ago",
  },
  {
    title: "High-value refund flagged",
    detail: "Manual review required for ORD-48284.",
    time: "1 hour ago",
  },
  {
    title: "Usage threshold crossed",
    detail: "Northstar Capital exceeded API credits by 14%.",
    time: "3 hours ago",
  },
];

export const adminSegments = [
  { name: "Enterprise", accounts: 42, growth: "+8.2%" },
  { name: "Pro", accounts: 318, growth: "+4.7%" },
  { name: "Starter", accounts: 1194, growth: "+2.1%" },
];
