import { useMemo, useState } from 'react'
import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import Sidebar from '../components/Sidebar'
import { useAppContext } from '../context/AppContext'

const COLORS = ['#007bff', '#28a745', '#ffc107', '#dc3545', '#6c757d']

function formatMonth(dateString) {
  const date = new Date(dateString)
  return date.toLocaleString('en-US', { month: 'short', year: 'numeric' })
}

function Analytics() {
  const { bids: allBids } = useAppContext()
  const [range, setRange] = useState('all')

  const bids = useMemo(() => {
    if (range === 'all') return allBids

    const now = new Date()
    const monthsBack = range === '3m' ? 3 : range === '6m' ? 6 : 12

    return allBids.filter((bid) => {
      const bidDate = new Date(bid.createdAt)
      const cutoff = new Date(now.getFullYear(), now.getMonth() - monthsBack, now.getDate())
      return bidDate >= cutoff
    })
  }, [allBids, range])

  const monthlyTrendData = useMemo(() => {
    const grouped = bids.reduce((acc, bid) => {
      const month = formatMonth(bid.createdAt)
      acc[month] = (acc[month] || 0) + bid.amount
      return acc
    }, {})

    return Object.entries(grouped).map(([name, value]) => ({ name, value }))
  }, [bids])

  const statusData = useMemo(() => {
    const counts = bids.reduce((acc, bid) => {
      acc[bid.status] = (acc[bid.status] || 0) + 1
      return acc
    }, {})

    return Object.entries(counts).map(([name, value]) => ({ name, value }))
  }, [bids])

  const topClients = useMemo(() => {
    const grouped = bids.reduce((acc, bid) => {
      acc[bid.client] = (acc[bid.client] || 0) + bid.amount
      return acc
    }, {})

    return Object.entries(grouped)
      .map(([client, amount]) => ({ client, amount }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 4)
  }, [bids])

  return (
    <div className="d-flex dashboard-layout">
      <Sidebar />
      <div className="flex-grow-1 bg-light min-vh-100 p-4">
        <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
          <div className="mb-3 mb-md-0">
            <h2 className="mb-1">Analytics</h2>
            <p className="text-muted mb-0">Visual overview of bids, trends, and top clients</p>
          </div>

          <select
            className="form-control analytics-filter"
            value={range}
            onChange={(e) => setRange(e.target.value)}
          >
            <option value="all">All Time</option>
            <option value="3m">Last 3 Months</option>
            <option value="6m">Last 6 Months</option>
            <option value="12m">Last 12 Months</option>
          </select>
        </div>

        <div className="row">
          <div className="col-lg-8 mb-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <h5 className="mb-4">Monthly Bid Value</h5>
                <div style={{ width: '100%', height: 320 }}>
                  <ResponsiveContainer>
                    <BarChart data={monthlyTrendData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" fill="#007bff" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4 mb-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <h5 className="mb-4">Status Breakdown</h5>
                <div style={{ width: '100%', height: 320 }}>
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie data={statusData} dataKey="value" nameKey="name" outerRadius={100} label>
                        {statusData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          {topClients.map((client) => (
            <div className="col-md-6 col-xl-3 mb-4" key={client.client}>
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <p className="text-muted mb-2">Top Client</p>
                  <h5 className="mb-2">{client.client}</h5>
                  <h4 className="text-primary mb-0">${client.amount.toLocaleString()}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Analytics