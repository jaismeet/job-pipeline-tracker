export function getFilteredApplications(applications, filters) {
  const normalizedQuery = filters.query.trim().toLowerCase()

  return applications
    .filter((application) => {
      const matchesQuery = [
        application.company,
        application.role,
        application.location,
        application.source,
        application.notes,
      ]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery)
      const matchesStatus =
        filters.statusFilter === 'All statuses' ||
        application.status === filters.statusFilter
      const matchesPriority =
        filters.priorityFilter === 'All priority' ||
        application.priority === filters.priorityFilter

      return matchesQuery && matchesStatus && matchesPriority
    })
    .sort((a, b) => {
      if (filters.sortBy === 'Company') return a.company.localeCompare(b.company)
      if (filters.sortBy === 'Follow-up') {
        return (a.followUpDate || '9999-12-31').localeCompare(
          b.followUpDate || '9999-12-31',
        )
      }
      return b.appliedDate.localeCompare(a.appliedDate)
    })
}

export function getSourceInsights(applications) {
  const counts = applications.reduce((acc, application) => {
    const source = application.source || 'Not added'
    acc[source] = (acc[source] || 0) + 1
    return acc
  }, {})

  return Object.entries(counts)
    .map(([source, count]) => ({ source, count }))
    .sort((a, b) => b.count - a.count)
}
