export const mockDashboardStats = {
  totalObservations: 156,
  safeObservations: 98,
  atRiskBehaviors: 42,
  unsafeConditions: 16,
  openActions: 23,
  overdueActions: 5,
  activePermits: 12,
  pendingApprovals: 8,
  highRiskPermits: 4,
  activeIsolations: 6,
}

export const mockRecentObservations = [
  {
    id: "1",
    observation_number: "OBS-2024-156",
    date: "2024-01-23",
    category: "safe",
    location: "Production Area A",
    observer_name: "John Smith",
    status: "closed",
  },
  {
    id: "2",
    observation_number: "OBS-2024-155",
    date: "2024-01-23",
    category: "at_risk",
    location: "Warehouse B",
    observer_name: "Sarah Johnson",
    status: "open",
  },
  {
    id: "3",
    observation_number: "OBS-2024-154",
    date: "2024-01-22",
    category: "unsafe_condition",
    location: "Maintenance Shop",
    observer_name: "Mike Davis",
    status: "in_progress",
  },
]

export const mockAlerts = [
  {
    id: "1",
    type: "overdue",
    message: "5 action items are overdue",
    severity: "high",
    timestamp: "2024-01-23T08:00:00Z",
  },
  {
    id: "2",
    type: "critical",
    message: "Critical observation requires immediate attention",
    severity: "critical",
    timestamp: "2024-01-23T10:30:00Z",
  },
]
