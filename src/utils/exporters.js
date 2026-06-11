export function exportApplicationsCsv(applications) {
  const headers = [
    'Company',
    'Role',
    'Status',
    'Priority',
    'Location',
    'Source',
    'Applied Date',
    'Follow-up Date',
    'Notes',
  ]
  const rows = applications.map((application) =>
    [
      application.company,
      application.role,
      application.status,
      application.priority,
      application.location,
      application.source,
      application.appliedDate,
      application.followUpDate,
      application.notes,
    ].map(csvCell),
  )

  downloadFile(
    'jobflow-applications.csv',
    [headers.map(csvCell), ...rows].map((row) => row.join(',')).join('\n'),
    'text/csv',
  )
}

export function printApplicationsReport(applications, stats) {
  const reportRows = applications
    .map(
      (application) => `
        <tr>
          <td><strong>${escapeHtml(application.company)}</strong><span>${escapeHtml(application.role)}</span></td>
          <td>${escapeHtml(application.status)}</td>
          <td>${escapeHtml(formatDate(application.followUpDate))}</td>
          <td>${escapeHtml(application.notes || 'No notes added')}</td>
        </tr>
      `,
    )
    .join('')
  const report = window.open('', '_blank')
  if (!report) return

  report.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>JobFlow Tracker Report</title>
        <style>
          body { margin: 0; padding: 32px; color: #0f172a; font-family: Arial, sans-serif; }
          header { border-bottom: 2px solid #0f766e; margin-bottom: 24px; padding-bottom: 16px; }
          h1 { margin: 0 0 8px; font-size: 28px; }
          p { margin: 0; color: #475569; }
          .summary { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 24px; }
          .summary div { border: 1px solid #dbe4ea; border-radius: 10px; padding: 12px; }
          .summary span { display: block; color: #64748b; font-size: 12px; font-weight: 700; }
          .summary strong { display: block; margin-top: 8px; font-size: 24px; }
          table { width: 100%; border-collapse: collapse; font-size: 13px; }
          th { background: #f0fdfa; color: #115e59; text-align: left; }
          th, td { border: 1px solid #dbe4ea; padding: 10px; vertical-align: top; }
          td span { display: block; color: #64748b; margin-top: 4px; }
        </style>
      </head>
      <body>
        <header>
          <h1>JobFlow Tracker Summary</h1>
          <p>Company list with follow-up dates, notes, and current status.</p>
        </header>
        <section class="summary">
          ${stats
            .slice(0, 4)
            .map(
              (item) =>
                `<div><span>${escapeHtml(item.label)}</span><strong>${item.value}</strong></div>`,
            )
            .join('')}
        </section>
        <table>
          <thead>
            <tr><th>Company / Role</th><th>Status</th><th>Follow-up</th><th>Notes</th></tr>
          </thead>
          <tbody>${reportRows}</tbody>
        </table>
      </body>
    </html>
  `)
  report.document.close()
  report.focus()
  report.print()
}

export function formatDate(date) {
  if (!date) return 'Not set'

  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(`${date}T00:00:00`))
}

function csvCell(value) {
  return `"${String(value || '').replaceAll('"', '""')}"`
}

function escapeHtml(value) {
  return String(value || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
