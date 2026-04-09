import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import EditClientModal from '../components/EditClientModal'
import { useAppContext } from '../context/AppContext'

function ClientDetails() {
  const { clientName } = useParams()
  const navigate = useNavigate()

  const {
    bids,
    projects,
    clientProfiles,
    updateClientProfile,
    clientTimeline,
    addClientNote,
    clientAttachments,
    addClientAttachment,
    removeClientAttachment,
  } = useAppContext()

  const [activeTab, setActiveTab] = useState('overview')
  const [activityFilter, setActivityFilter] = useState('all')
  const [showEditModal, setShowEditModal] = useState(false)
  const [newNote, setNewNote] = useState('')

  const safeClientName = decodeURIComponent(clientName || '').trim()
  const normalizedClientName = safeClientName.toLowerCase()

  const profile = clientProfiles[safeClientName] || {
    contactName: '',
    email: '',
    phone: '',
    notes: '',
    tags: [],
  }

  const clientBids = useMemo(() => {
    return (bids || []).filter((bid) => {
      const currentName = String(
        bid?.clientName ?? bid?.client ?? bid?.name ?? ''
      ).toLowerCase()
      return currentName === normalizedClientName
    })
  }, [bids, normalizedClientName])

  const clientProjects = useMemo(() => {
    return (projects || []).filter((project) => {
      const currentName = String(
        project?.clientName ?? project?.client ?? project?.name ?? ''
      ).toLowerCase()
      return currentName === normalizedClientName
    })
  }, [projects, normalizedClientName])

  const clientActivity = useMemo(() => {
    return (clientTimeline || []).filter(
      (item) => String(item?.clientName || '').toLowerCase() === normalizedClientName
    )
  }, [clientTimeline, normalizedClientName])

  const attachments = clientAttachments?.[safeClientName] || []

  const filteredActivity = useMemo(() => {
    if (activityFilter === 'all') return clientActivity
    return clientActivity.filter((item) => item.type === activityFilter)
  }, [clientActivity, activityFilter])

  const groupedActivity = useMemo(() => {
    const groups = {
      Today: [],
      Yesterday: [],
      Earlier: [],
    }

    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const yesterday = new Date(today)
    yesterday.setDate(today.getDate() - 1)

    filteredActivity.forEach((item) => {
      const itemDate = item.createdAt ? new Date(item.createdAt) : new Date()
      const itemDay = new Date(
        itemDate.getFullYear(),
        itemDate.getMonth(),
        itemDate.getDate()
      )

      if (itemDay.getTime() === today.getTime()) {
        groups.Today.push(item)
      } else if (itemDay.getTime() === yesterday.getTime()) {
        groups.Yesterday.push(item)
      } else {
        groups.Earlier.push(item)
      }
    })

    return groups
  }, [filteredActivity])

  const totalRevenue = clientBids.reduce(
    (sum, bid) => sum + Number(bid.amount || 0),
    0
  )

  const wonDeals = clientBids.filter((bid) => bid.status === 'Won').length
  const winRate = clientBids.length ? ((wonDeals / clientBids.length) * 100).toFixed(1) : 0

  const handleAddNote = (e) => {
    e.preventDefault()
    if (!newNote.trim()) return
    addClientNote(safeClientName, newNote)
    setNewNote('')
  }

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    addClientAttachment(safeClientName, file)
    e.target.value = ''
  }

  return (
    <div className="d-flex dashboard-layout">
      <Sidebar />
      <main className="flex-grow-1 p-4 bg-light client-details-page">
        {/* Page Header */}
        <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-4 clients-page-header">
          <div>
            <button 
              className="btn back-btn px-3 py-2 mb-3" 
              onClick={() => navigate('/clients')}
            >
              ← Back to Clients
            </button>
            <h2 className="mb-1">{safeClientName}</h2>
            <p className="text-muted mb-0">
              {clientBids.length} bids • ${totalRevenue.toLocaleString()} revenue • {clientProjects.length} projects
            </p>
          </div>
          <div className="d-flex gap-2">
            <button 
              className="tab-btn px-4 py-2" 
              onClick={() => setShowEditModal(true)}
            >
              Edit Client
            </button>
          </div>
        </div>

        {/* KPI Summary Cards */}
        <div className="row g-4 mb-5">
          <div className="col-lg-3 col-md-6">
            <div className="card stats-card h-100">
              <div className="card-body">
                <p className="mb-2">Total Revenue</p>
                <h3>${totalRevenue.toLocaleString()}</h3>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="card stats-card h-100">
              <div className="card-body">
                <p className="mb-2">Total Bids</p>
                <h3>{clientBids.length}</h3>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="card stats-card h-100">
              <div className="card-body">
                <p className="mb-2">Win Rate</p>
                <h3>{winRate}%</h3>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="card stats-card h-100">
              <div className="card-body">
                <p className="mb-2">Projects</p>
                <h3>{clientProjects.length}</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="client-tabs mb-4">
          {['overview', 'projects', 'activity', 'attachments'].map((tab) => (
            <button
              key={tab}
              className={`tab-btn px-4 py-2 fw-semibold ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <section className="client-panel">
            <div className="row g-4">
              <div className="col-lg-8">
                <div className="client-item-card h-100">
                  <div className="row g-4">
                    <div className="col-md-6">
                      <p className="text-muted mb-2 fw-semibold">Contact Name</p>
                      <h6 className="mb-0">{profile.contactName || '—'}</h6>
                    </div>
                    <div className="col-md-6">
                      <p className="text-muted mb-2 fw-semibold">Email</p>
                      <h6 className="mb-0">{profile.email || '—'}</h6>
                    </div>
                    <div className="col-md-6">
                      <p className="text-muted mb-2 fw-semibold">Phone</p>
                      <h6 className="mb-0">{profile.phone || '—'}</h6>
                    </div>
                    <div className="col-md-6">
                      <p className="text-muted mb-2 fw-semibold">Tags</p>
                      <div className="d-flex gap-2 flex-wrap client-tag-row">
                        {(profile.tags || []).length ? (
                          profile.tags.map((tag) => (
                            <span key={tag} className="badge bg-primary-subtle text-primary-emphasis px-2 py-1">
                              {tag}
                            </span>
                          ))
                        ) : (
                          <span className="text-muted small">No tags</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="client-item-card h-100">
                  <p className="text-muted mb-3 fw-semibold">Notes</p>
                  <p className="mb-0 lh-sm">{profile.notes || 'No notes added yet.'}</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'projects' && (
          <section className="client-panel">
            {clientProjects.length ? (
              <div className="row g-4 client-list-grid">
                {clientProjects.map((project) => (
                  <div key={project.id} className="col-xl-4 col-lg-6 col-md-12">
                    <div className="client-item-card h-100">
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <h6 className="mb-0 flex-grow-1">{project.name}</h6>
                        <span className={`badge px-3 py-1 fw-semibold ${
                          project.status === 'Active' ? 'bg-success text-white' :
                          project.status === 'Completed' ? 'bg-primary text-white' :
                          'bg-secondary text-white'
                        }`}>
                          {project.status}
                        </span>
                      </div>
                      <div className="progress mb-2" style={{height: '8px'}}>
                        <div 
                          className="progress-bar bg-primary" 
                          style={{width: `${project.progress ?? 0}%`}}
                          role="progressbar"
                        />
                      </div>
                      <small className="text-muted">
                        {project.progress ?? 0}% complete
                      </small>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state text-center py-5">
                <h5 className="text-muted mb-3">No projects yet</h5>
                <p className="text-muted mb-4">Projects for this client will appear here</p>
              </div>
            )}
          </section>
        )}

        {activeTab === 'activity' && (
          <section className="client-panel">
            <div className="activity-header mb-4">
              <div>
                <h5 className="mb-1">Activity Timeline</h5>
                <p className="text-muted mb-0">Recent client interactions and updates</p>
              </div>
              <div className="timeline-filters">
                {['all', 'bid', 'project', 'profile', 'note', 'file'].map((filter) => (
                  <button
                    key={filter}
                    className={`filter-btn px-3 py-1 ${activityFilter === filter ? 'active' : ''}`}
                    onClick={() => setActivityFilter(filter)}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <form className="note-form mb-4" onSubmit={handleAddNote}>
              <input
                type="text"
                className="form-control"
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Add a quick note about this client..."
              />
              <button type="submit" className="btn btn-primary px-4">Add Note</button>
            </form>

            {Object.entries(groupedActivity).map(([groupLabel, items]) =>
              items.length ? (
                <div key={groupLabel} className="mb-5">
                  <div className="timeline-group-title mb-3">{groupLabel}</div>
                  <div className="timeline-list">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className={`timeline-item timeline-${item.type} mb-3 p-3 border rounded-3`}
                      >
                        <div className="timeline-dot me-3" />
                        <div className="flex-grow-1">
                          <div className="d-flex justify-content-between align-items-start gap-3 mb-2">
                            <strong className="h6 mb-0">{item.title}</strong>
                            <span className="text-muted small">{item.time}</span>
                          </div>
                          <p className="mb-2">{item.description}</p>
                          <span className={`badge bg-light text-dark px-2 py-1 fs-6 fw-semibold`}>
                            {item.type}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null
            )}

            {!filteredActivity.length && (
              <div className="empty-state text-center py-5">
                <h5 className="text-muted mb-3">No activity yet</h5>
                <p className="text-muted mb-4">Add your first note above</p>
              </div>
            )}
          </section>
        )}

        {activeTab === 'attachments' && (
          <section className="client-panel">
            <div className="attachments-header mb-4">
              <div>
                <h5 className="mb-1">File Attachments</h5>
                <p className="text-muted mb-0">Proposals, contracts, invoices</p>
              </div>
              <label className="upload-btn px-4 py-2 cursor-pointer">
                Upload File
                <input type="file" hidden onChange={handleFileUpload} />
              </label>
            </div>

            <div className="attachment-list">
              {attachments.length ? (
                attachments.map((file) => (
                  <div key={file.id} className="attachment-card p-3 border rounded-3 mb-3">
                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
                      <div>
                        <strong className="h6 mb-1 d-block">{file.name}</strong>
                        <small className="text-muted">
                          {file.type} • {(file.size / 1024).toFixed(1)} KB
                        </small>
                      </div>
                      <button
                        className="delete-btn px-3 py-1"
                        onClick={() => removeClientAttachment(safeClientName, file.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-state text-center py-5">
                  <h5 className="text-muted mb-3">No files uploaded</h5>
                  <p className="text-muted mb-4">Upload proposals and contracts here</p>
                </div>
              )}
            </div>
          </section>
        )}

        <EditClientModal
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          clientName={safeClientName}
          initialData={profile}
          onSave={updateClientProfile}
        />
      </main>
    </div>
  )
}

export default ClientDetails