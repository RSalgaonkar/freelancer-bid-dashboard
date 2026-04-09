import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import { useAppContext } from '../context/AppContext'

function Clients() {
  const { bids, projects } = useAppContext()
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const clientStats = useMemo(() => {
    const map = {}

    bids.forEach((bid) => {
      if (!map[bid.client]) {
        map[bid.client] = {
          name: bid.client,
          revenue: 0,
          bids: 0,
          wonDeals: 0,
          projects: 0,
          lastStatus: bid.status,
        }
      }

      map[bid.client].revenue += Number(bid.amount || 0)
      map[bid.client].bids += 1
      if (bid.status === 'Won') map[bid.client].wonDeals += 1
      map[bid.client].lastStatus = bid.status
    })

    projects.forEach((project) => {
      if (!map[project.client]) {
        map[project.client] = {
          name: project.client,
          revenue: 0,
          bids: 0,
          wonDeals: 0,
          projects: 0,
          lastStatus: 'No bids',
        }
      }
      map[project.client].projects += 1
    })

    return Object.values(map)
      .filter((client) =>
        client.name.toLowerCase().includes(search.toLowerCase())
      )
      .sort((a, b) => b.revenue - a.revenue)
  }, [bids, projects, search])

  const totalClients = clientStats.length
  const totalRevenue = clientStats.reduce((sum, client) => sum + client.revenue, 0)
  const winRate = clientStats.length ? 
    (clientStats.reduce((sum, c) => sum + c.wonDeals, 0) / 
     clientStats.reduce((sum, c) => sum + c.bids, 0) * 100).toFixed(1) : 0

  return (
    <div className="d-flex dashboard-layout">
      <Sidebar />
      <div className="flex-grow-1 min-vh-100 p-4 bg-light">
        {/* Page Header */}
        <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-4 clients-page-header">
          <div>
            <h2 className="mb-1">Clients</h2>
            <p className="text-muted mb-0">
              {totalClients} active clients • ${totalRevenue.toLocaleString()} total revenue
            </p>
          </div>
          <div className="clients-search-box">
            <input
              type="text"
              className="form-control"
              placeholder="Search clients..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* KPI Summary Cards */}
        <div className="row g-4 mb-5">
          <div className="col-md-6 col-lg-3">
            <div className="card stats-card h-100">
              <div className="card-body">
                <p className="mb-2">Total Clients</p>
                <h3>{totalClients}</h3>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="card stats-card h-100">
              <div className="card-body">
                <p className="mb-2">Total Revenue</p>
                <h3>${totalRevenue.toLocaleString()}</h3>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="card stats-card h-100">
              <div className="card-body">
                <p className="mb-2">Win Rate</p>
                <h3>{winRate}%</h3>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="card stats-card h-100">
              <div className="card-body">
                <p className="mb-2">Active Projects</p>
                <h3>{clientStats.reduce((sum, c) => sum + c.projects, 0)}</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Clients Grid */}
        <div className="row g-4">
          {clientStats.length === 0 ? (
            <div className="col-12">
              <div className="card border-0 shadow-sm empty-clients-state text-center py-5">
                <h5 className="text-muted mb-3">No clients found</h5>
                <p className="text-muted mb-4">Try adjusting your search terms</p>
                <button 
                  className="btn btn-primary px-4"
                  onClick={() => setSearch('')}
                >
                  Clear Search
                </button>
              </div>
            </div>
          ) : (
            clientStats.map((client) => (
              <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12 mb-4" key={client.name}>
                <div className="card upgraded-client-card h-100">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <h5 className="mb-2">{client.name}</h5>
                      <span className={`badge px-3 py-1 client-badge fw-semibold ${
                        client.lastStatus === 'Won' ? 'bg-success text-white' :
                        client.lastStatus === 'Lost' ? 'bg-danger text-white' :
                        'bg-primary text-white'
                      }`}>
                        {client.lastStatus}
                      </span>
                    </div>

                    {/* Metrics Grid */}
                    <div className="client-metrics-grid mb-4">
                      <div className="metric-box">
                        <span className="metric-label">Revenue</span>
                        <strong>${client.revenue.toLocaleString()}</strong>
                      </div>
                      <div className="metric-box">
                        <span className="metric-label">Bids</span>
                        <strong>{client.bids}</strong>
                      </div>
                      <div className="metric-box">
                        <span className="metric-label">Won</span>
                        <strong>{client.wonDeals}</strong>
                      </div>
                      <div className="metric-box">
                        <span className="metric-label">Projects</span>
                        <strong>{client.projects}</strong>
                      </div>
                    </div>

                    <button
                      className="btn btn-primary w-100"
                      onClick={() =>
                        navigate(`/clients/${encodeURIComponent(client.name)}`)
                      }
                    >
                      View Client Details
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default Clients