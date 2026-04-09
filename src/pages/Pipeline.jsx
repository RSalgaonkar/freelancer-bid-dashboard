import { useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import StatCard from '../components/StatCard'
import { useAppContext } from '../context/AppContext'

const PIPELINE_COLUMNS = [
  { key: 'Draft', label: 'Draft', color: 'secondary' },
  { key: 'Sent', label: 'Sent', color: 'primary' },
  { key: 'Negotiation', label: 'Negotiation', color: 'warning' },
  { key: 'Won', label: 'Won', color: 'success' },
  { key: 'Lost', label: 'Lost', color: 'danger' },
]

function Pipeline() {
  const { bids, updateBid } = useAppContext()

  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('latest')

  const filteredBids = useMemo(() => {
    const result = bids.filter((bid) => {
      const term = searchTerm.toLowerCase()
      return (
        bid.client.toLowerCase().includes(term) ||
        bid.project.toLowerCase().includes(term)
      )
    })

    if (sortBy === 'latest') {
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    } else if (sortBy === 'oldest') {
      result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
    } else if (sortBy === 'amountHigh') {
      result.sort((a, b) => b.amount - a.amount)
    } else if (sortBy === 'amountLow') {
      result.sort((a, b) => a.amount - b.amount)
    }

    return result
  }, [bids, searchTerm, sortBy])

  const groupedBids = useMemo(() => {
    return PIPELINE_COLUMNS.reduce((acc, column) => {
      acc[column.key] = filteredBids.filter((bid) => bid.status === column.key)
      return acc
    }, {})
  }, [filteredBids])

  const totalValue = useMemo(() => {
    return bids.reduce((sum, bid) => sum + Number(bid.amount || 0), 0)
  }, [bids])

  const wonCount = useMemo(() => {
    return bids.filter((bid) => bid.status === 'Won').length
  }, [bids])

  const negotiationCount = useMemo(() => {
    return bids.filter((bid) => bid.status === 'Negotiation').length
  }, [bids])

  const sentCount = useMemo(() => {
    return bids.filter((bid) => bid.status === 'Sent').length
  }, [bids])

  const stats = useMemo(() => {
    return [
      { id: 1, title: 'Total Bids', value: bids.length, color: 'primary' },
      { id: 2, title: 'Sent', value: sentCount, color: 'info' },
      { id: 3, title: 'Negotiation', value: negotiationCount, color: 'warning' },
      { id: 4, title: 'Won Deals', value: wonCount, color: 'success' },
      { id: 5, title: 'Pipeline Value', value: `$${totalValue.toLocaleString()}`, color: 'dark' },
    ]
  }, [bids, sentCount, negotiationCount, wonCount, totalValue])

  const handleStatusChange = (bid, nextStatus) => {
    updateBid({
      ...bid,
      status: nextStatus,
    })
    toast.success(`Bid moved to ${nextStatus}`)
  }

  return (
    <div className="d-flex dashboard-layout">
      <Sidebar />

      <div className="flex-grow-1 bg-light min-vh-100 p-4">
        <Header
          title="Pipeline"
          subtitle="Track bid progress from draft to closed outcome."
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

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-8">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by client or project..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="col-md-4">
                <select
                  className="form-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="latest">Sort by Latest</option>
                  <option value="oldest">Sort by Oldest</option>
                  <option value="amountHigh">Amount: High to Low</option>
                  <option value="amountLow">Amount: Low to High</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {PIPELINE_COLUMNS.map((column) => (
            <div className="col-md-6 col-xl" key={column.key}>
              <div className="card border-0 shadow-sm pipeline-column h-100">
                <div className={`pipeline-column-header bg-${column.color}`}>
                  <div className="d-flex justify-content-between align-items-center">
                    <h6 className="text-white mb-0">{column.label}</h6>
                    <span className="badge bg-white text-dark">
                      {groupedBids[column.key]?.length || 0}
                    </span>
                  </div>
                </div>

                <div className="card-body">
                  {groupedBids[column.key]?.length ? (
                    groupedBids[column.key].map((bid) => (
                      <div
                        className="card border-0 shadow-sm mb-3 pipeline-bid-card"
                        key={bid.id}
                      >
                        <div className="card-body">
                          <p className="text-muted small mb-1">{bid.client}</p>
                          <h6 className="mb-2">{bid.project}</h6>

                          <div className="d-flex justify-content-between align-items-center mb-2">
                            <span className="fw-bold">${bid.amount}</span>
                            <span className={`badge bg-${column.color}`}>
                              {bid.status}
                            </span>
                          </div>

                          <p className="text-muted small mb-3">
                            Created: {bid.createdAt}
                          </p>

                          <select
                            className="form-select form-select-sm"
                            value={bid.status}
                            onChange={(e) =>
                              handleStatusChange(bid, e.target.value)
                            }
                          >
                            {PIPELINE_COLUMNS.map((item) => (
                              <option key={item.key} value={item.key}>
                                Move to {item.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center text-muted py-4">
                      No bids in {column.label}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Pipeline