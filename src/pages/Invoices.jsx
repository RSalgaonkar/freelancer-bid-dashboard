import { useMemo } from 'react'
import { toast } from 'react-toastify'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import StatCard from '../components/StatCard'
import { useAppContext } from '../context/AppContext'

function Invoices() {
  const { invoices = [], updateInvoiceStatus } = useAppContext()

  const paidCount = useMemo(() => {
    return invoices.filter((invoice) => invoice.status === 'Paid').length
  }, [invoices])

  const pendingCount = useMemo(() => {
    return invoices.filter((invoice) => invoice.status === 'Pending').length
  }, [invoices])

  const overdueCount = useMemo(() => {
    return invoices.filter((invoice) => invoice.status === 'Overdue').length
  }, [invoices])

  const totalAmount = useMemo(() => {
    return invoices.reduce((sum, invoice) => sum + Number(invoice.amount || 0), 0)
  }, [invoices])

  const stats = useMemo(() => {
    return [
      { id: 1, title: 'Total Invoices', value: invoices.length, color: 'primary' },
      { id: 2, title: 'Paid', value: paidCount, color: 'success' },
      { id: 3, title: 'Pending', value: pendingCount, color: 'warning' },
      { id: 4, title: 'Overdue', value: overdueCount, color: 'danger' },
      { id: 5, title: 'Invoice Value', value: `$${totalAmount.toLocaleString()}`, color: 'dark' },
    ]
  }, [invoices, paidCount, pendingCount, overdueCount, totalAmount])

  const handleStatusChange = (invoiceId, status) => {
    updateInvoiceStatus(invoiceId, status)
    toast.success(`Invoice marked as ${status}`)
  }

  return (
    <div className="d-flex dashboard-layout">
      <Sidebar />

      <div className="flex-grow-1 bg-light min-vh-100 p-4">
        <Header
          title="Invoices"
          subtitle="Manage billing, payment status, and overdue invoice tracking."
        />

        <div className="row">
          {stats.map((item) => (
            <StatCard
              key={item.id}
              title={item.title}
              value={item.value}
              color={item.color}
            />
          ))}
        </div>

        <div className="card border-0 shadow-sm">
          <div className="card-body">
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead>
                  <tr>
                    <th>Client</th>
                    <th>Project</th>
                    <th>Amount</th>
                    <th>Issued Date</th>
                    <th>Due Date</th>
                    <th>Status</th>
                    <th>Update</th>
                  </tr>
                </thead>

                <tbody>
                  {invoices.length ? (
                    invoices.map((invoice) => (
                      <tr key={invoice.id}>
                        <td>{invoice.client}</td>
                        <td>{invoice.project}</td>
                        <td>${invoice.amount}</td>
                        <td>{invoice.issuedDate}</td>
                        <td>{invoice.dueDate}</td>
                        <td>
                          <span
                            className={`badge bg-${
                              invoice.status === 'Paid'
                                ? 'success'
                                : invoice.status === 'Overdue'
                                ? 'danger'
                                : 'warning'
                            }`}
                          >
                            {invoice.status}
                          </span>
                        </td>
                        <td>
                          <select
                            className="form-select form-select-sm"
                            value={invoice.status}
                            onChange={(e) =>
                              handleStatusChange(invoice.id, e.target.value)
                            }
                          >
                            <option value="Pending">Pending</option>
                            <option value="Paid">Paid</option>
                            <option value="Overdue">Overdue</option>
                          </select>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="text-center text-muted py-4">
                        No invoices available
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Invoices