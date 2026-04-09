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

      map[bid.client].revenue += Number(bid.amount)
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

  return (
    <div className="d-flex dashboard-layout">
      <Sidebar />
      <div className="flex-grow-1 min-vh-100 p-4 bg-light">
        {/* existing header and summary cards */}

        <div className="row">
          {clientStats.map((client) => (
            <div className="col-md-6 col-xl-4 mb-4" key={client.name}>
              <div className="card border-0 shadow-sm h-100 client-card">
                <div className="card-body">
                  <h5 className="mb-1">{client.name}</h5>
                  <p className="text-muted small mb-3">
                    Latest status: {client.lastStatus}
                  </p>

                  <button
                    className="btn btn-outline-primary btn-sm mt-2 w-100"
                    onClick={() =>
                      navigate(`/clients/${encodeURIComponent(client.name)}`)
                    }
                  >
                    View Client
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Clients