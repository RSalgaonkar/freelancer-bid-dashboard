import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import { useAppContext } from '../context/AppContext'

function Clients() {
  const { bids, projects, clientProfiles } = useAppContext()
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const clientStats = useMemo(() => {
    const map = {}

    bids.forEach((bid) => {
      const clientName = bid.client || bid.clientName
      if (!clientName) return

      if (!map[clientName]) {
        map[clientName] = {
          name: clientName,
          revenue: 0,
          bids: 0,
          wonDeals: 0,
          projects: 0,
          lastStatus: bid.status || 'New',
          contactName: clientProfiles?.[clientName]?.contactName || '',
          email: clientProfiles?.[clientName]?.email || '',
          tags: clientProfiles?.[clientName]?.tags || [],
        }
      }

      map[clientName].revenue += Number(bid.amount || 0)
      map[clientName].bids += 1
      if (bid.status === 'Won') map[clientName].wonDeals += 1
      map[clientName].lastStatus = bid.status || map[clientName].lastStatus
    })

    projects.forEach((project) => {
      const clientName = project.client || project.clientName
      if (!clientName) return

      if (!map[clientName]) {
        map[clientName] = {
          name: clientName,
          revenue: 0,
          bids: 0,
          wonDeals: 0,
          projects: 0,
          lastStatus: 'No bids',
          contactName: clientProfiles?.[clientName]?.contactName || '',
          email: clientProfiles?.[clientName]?.email || '',
          tags: clientProfiles?.[clientName]?.tags || [],
        }
      }

      map[clientName].projects += 1
    })

    return Object.values(map)
      .filter((client) =>
        client.name.toLowerCase().includes(search.toLowerCase())
      )
      .sort((a, b) => b.revenue - a.revenue)
  }, [bids, projects, search, clientProfiles])

  const totalClients = clientStats.length
  const totalRevenue = clientStats.reduce((sum, client) => sum + client.revenue, 0)
  const activeProjects = clientStats.reduce((sum, client) => sum + client.projects, 0)
  const totalWonDeals = clientStats.reduce((sum, client) => sum + client.wonDeals, 0)

  const getStatusBadgeClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'won':
        return 'bg-success-subtle text-success'
      case 'pending':
        return 'bg-warning-subtle text-warning'
      case 'lost':
        return 'bg-danger-subtle text-danger'
      case 'in progress':
        return 'bg-info-subtle text-info'
      default:
        return 'bg-secondary-subtle text-secondary'
    }
  }

  return (
    <div className="d-flex dashboard-layout">
      <Sidebar />

      <div className="flex-grow-1 min-vh-100 p-3 p-lg-4 bg-light">
        <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-4">
          <div>
            <p className="text-primary fw-semibold mb-2">Client Relationships</p>
            <h2 className="fw-bold mb-1">Clients Dashboard</h2>
            <p className="text-muted mb-0">
              Track client value, project activity, and deal progress in one place.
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

        <div className="row g-3 mb-4">
          <div className="col-12 col-md-6 col-xl-3">
            <div className="card border-0 shadow-sm h-100 stats-card">
              <div className="card-body">
                <p className="text-muted mb-2">Total Clients</p>
                <h3 className="fw-bold mb-0">{totalClients}</h3>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6 col-xl-3">
            <div className="card border-0 shadow-sm h-100 stats-card">
              <div className="card-body">
                <p className="text-muted mb-2">Total Revenue</p>
                <h3 className="fw-bold mb-0">${totalRevenue.toLocaleString()}</h3>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6 col-xl-3">
            <div className="card border-0 shadow-sm h-100 stats-card">
              <div className="card-body">
                <p className="text-muted mb-2">Active Projects</p>
                <h3 className="fw-bold mb-0">{activeProjects}</h3>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6 col-xl-3">
            <div className="card border-0 shadow-sm h-100 stats-card">
              <div className="card-body">
                <p className="text-muted mb-2">Won Deals</p>
                <h3 className="fw-bold mb-0">{totalWonDeals}</h3>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {clientStats.length ? (
            clientStats.map((client) => (
              <div className="col-12 col-md-6 col-xl-4" key={client.name}>
                <div className="card border-0 shadow-sm h-100 client-card upgraded-client-card">
                  <div className="card-body d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-start mb-3 gap-3">
                      <div>
                        <h5 className="mb-1 fw-bold">{client.name}</h5>
                        <p className="text-muted small mb-0">
                          {client.contactName || 'No contact added'}
                        </p>
                      </div>

                      <span className={`badge ${getStatusBadgeClass(client.lastStatus)}`}>
                        {client.lastStatus}
                      </span>
                    </div>

                    <div className="mb-3">
                      <p className="small text-muted mb-1">Email</p>
                      <p className="mb-0 text-dark">
                        {client.email || 'No email available'}
                      </p>
                    </div>

                    <div className="client-metrics-grid mb-3">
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

                    <div className="mb-4 d-flex flex-wrap gap-2">
                      {client.tags?.length ? (
                        client.tags.map((tag) => (
                          <span
                            key={tag}
                            className="badge rounded-pill bg-primary-subtle text-primary-emphasis"
                          >
                            {tag}
                          </span>
                        ))
                      ) : (
                        <span className="text-muted small">No tags added</span>
                      )}
                    </div>

                    <button
                      className="btn btn-primary w-100 mt-auto"
                      onClick={() =>
                        navigate(`/clients/${encodeURIComponent(client.name)}`)
                      }
                    >
                      View Full Client Profile
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12">
              <div className="card border-0 shadow-sm">
                <div className="card-body text-center py-5">
                  <h5 className="mb-2">No clients found</h5>
                  <p className="text-muted mb-0">
                    Try adjusting your search or add more bids and projects.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Clients