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
    <div className="dashboard-layout d-flex">
      <Sidebar />
      <main className="flex-grow-1 p-3 p-lg-4 client-details-page">
        <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-4">
          <div>
            <button className="back-btn mb-3" onClick={() => navigate('/clients')}>
              ← Back to Clients
            </button>
            <h2 className="mb-1">{safeClientName}</h2>
            <p className="text-muted mb-0">
              Review client performance, projects, and activity
            </p>
          </div>
          <button className="tab-btn active" onClick={() => setShowEditModal(true)}>
            Edit Client
          </button>
        </div>

        <div className="client-top-grid">
          <div className="client-summary-card">
            <p className="text-muted mb-1">Total Revenue</p>
            <h3>${totalRevenue.toLocaleString()}</h3>
          </div>
          <div className="client-summary-card">
            <p className="text-muted mb-1">Bids</p>
            <h3>{clientBids.length}</h3>
          </div>
          <div className="client-summary-card">
            <p className="text-muted mb-1">Won Deals</p>
            <h3>{wonDeals}</h3>
          </div>
        </div>

        <div className="client-tabs">
          {['overview', 'projects', 'activity', 'attachments'].map((tab) => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <section className="client-panel">
            <div className="client-list-grid">
              <div className="client-item-card">
                <p className="text-muted mb-1">Contact Name</p>
                <h6>{profile.contactName || '—'}</h6>
              </div>
              <div className="client-item-card">
                <p className="text-muted mb-1">Email</p>
                <h6>{profile.email || '—'}</h6>
              </div>
              <div className="client-item-card">
                <p className="text-muted mb-1">Phone</p>
                <h6>{profile.phone || '—'}</h6>
              </div>
              <div className="client-item-card">
                <p className="text-muted mb-2">Tags</p>
                <div className="d-flex gap-2 flex-wrap">
                  {(profile.tags || []).length ? (
                    profile.tags.map((tag) => (
                      <span key={tag} className="badge bg-primary-subtle text-primary-emphasis">
                        {tag}
                      </span>
                    ))
                  ) : (
                    <span className="text-muted">No tags added.</span>
                  )}
                </div>
              </div>
            </div>

            <div className="client-item-card mt-3">
              <p className="text-muted mb-2">Notes</p>
              <p className="mb-0">{profile.notes || 'No notes added yet.'}</p>
            </div>
          </section>
        )}

        {activeTab === 'projects' && (
          <section className="client-panel">
            {clientProjects.length ? (
              <div className="client-list-grid">
                {clientProjects.map((project) => (
                  <div key={project.id} className="client-item-card">
                    <div className="d-flex justify-content-between gap-3 mb-2">
                      <h6 className="mb-0">{project.name}</h6>
                      <span className="badge bg-light text-dark">{project.status}</span>
                    </div>
                    <p className="text-muted mb-0">
                      Progress: {project.progress ?? 0}%
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">No projects found.</div>
            )}
          </section>
        )}

        {activeTab === 'activity' && (
          <section className="client-panel">
            <div className="activity-header">
              <div>
                <h5 className="mb-1">Activity Timeline</h5>
                <p className="text-muted mb-0">
                  Add a note and push it into the client timeline
                </p>
              </div>

              <div className="timeline-filters">
                {['all', 'bid', 'project', 'profile', 'note', 'file'].map((filter) => (
                  <button
                    key={filter}
                    className={`filter-btn ${activityFilter === filter ? 'active' : ''}`}
                    onClick={() => setActivityFilter(filter)}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <form className="note-form" onSubmit={handleAddNote}>
              <input
                type="text"
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Write a quick client note"
              />
              <button type="submit">Add Note</button>
            </form>

            {Object.entries(groupedActivity).map(([groupLabel, items]) =>
              items.length ? (
                <div key={groupLabel} className="mb-4">
                  <div className="timeline-group-title">{groupLabel}</div>
                  <div className="timeline-list">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className={`timeline-item timeline-${item.type}`}
                      >
                        <div className="timeline-dot" />
                        <div className="timeline-content">
                          <div className="d-flex justify-content-between align-items-start gap-3 flex-wrap mb-1">
                            <strong>{item.title}</strong>
                            <span className="text-muted small">{item.time}</span>
                          </div>
                          <p className="mb-1">{item.description}</p>
                          <span className="badge bg-light text-dark text-uppercase">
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
              <div className="empty-state">No activity found for the selected filter.</div>
            )}
          </section>
        )}

        {activeTab === 'attachments' && (
          <section className="client-panel">
            <div className="attachments-header">
              <div>
                <h5 className="mb-1">Attachments</h5>
                <p className="text-muted mb-0">
                  Store proposal, invoice, and contract files for this client
                </p>
              </div>

              <label className="upload-btn mb-0">
                Upload file
                <input type="file" hidden onChange={handleFileUpload} />
              </label>
            </div>

            <div className="attachment-list">
              {attachments.length ? (
                attachments.map((file) => (
                  <div key={file.id} className="attachment-card">
                    <div>
                      <strong>{file.name}</strong>
                      <p className="text-muted mb-0">
                        {file.type} · {(file.size / 1024).toFixed(1)} KB
                      </p>
                    </div>
                    <button
                      className="delete-btn"
                      onClick={() => removeClientAttachment(safeClientName, file.id)}
                    >
                      Remove
                    </button>
                  </div>
                ))
              ) : (
                <div className="empty-state">No attachments added yet.</div>
              )}
            </div>
          </section>
        )}

        <EditClientModal
          isOpen={showEditModal}           // ← was: show
          onClose={() => setShowEditModal(false)}
          clientName={safeClientName}
          initialData={profile}            // ← was: profile  
          onSave={updateClientProfile}
        />
      </main>
    </div>
  )
}

export default ClientDetails