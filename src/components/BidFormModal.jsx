import { useEffect, useState } from 'react'

function BidFormModal({ show, onClose, onSave, editBid }) {
  const [formData, setFormData] = useState({
    id: '',
    client: '',
    project: '',
    amount: '',
    status: 'Draft',
    description: '',
    createdAt: new Date().toISOString().split('T')[0]
  })

  useEffect(() => {
    if (editBid && show) {
      setFormData({
        id: editBid.id || '',
        client: editBid.client || '',
        project: editBid.project || '',
        amount: editBid.amount || '',
        status: editBid.status || 'Draft',
        description: editBid.description || '',
        createdAt: editBid.createdAt ? new Date(editBid.createdAt).toISOString().split('T')[0] : ''
      })
    } else if (show) {
      setFormData({
        id: '',
        client: '',
        project: '',
        amount: '',
        status: 'Draft',
        description: '',
        createdAt: new Date().toISOString().split('T')[0]
      })
    }
  }, [editBid, show])

  if (!show) return null

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const bidData = {
      ...formData,
      amount: parseFloat(formData.amount) || 0
    }
    onSave(bidData)
  }

  const isEditing = !!editBid

  return (
    <>
      <div 
        className="modal fade show d-block modal-overlay" 
        tabIndex="-1" 
        onClick={onClose}
      >
        <div 
          className="modal-dialog modal-dialog-centered modal-lg" 
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modal-content custom-modal-card">
            <div className="modal-header border-0 pb-0">
              <div>
                <h5 className="modal-title mb-1">
                  {isEditing ? 'Edit Bid' : 'New Bid'}
                </h5>
                {isEditing && (
                  <p className="text-muted mb-0 small">
                    Client: {editBid?.client}
                  </p>
                )}
              </div>
              <button 
                type="button" 
                className="btn-close close" 
                onClick={onClose}
                aria-label="Close"
              />
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body pt-0">
                <div className="row g-4">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Client Name <span className="text-danger">*</span></label>
                    <input
                      type="text"
                      className="form-control"
                      name="client"
                      value={formData.client}
                      onChange={handleChange}
                      required
                      placeholder="Acme Corp"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Project Name <span className="text-danger">*</span></label>
                    <input
                      type="text"
                      className="form-control"
                      name="project"
                      value={formData.project}
                      onChange={handleChange}
                      required
                      placeholder="Website Redesign"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Amount ($)</label>
                    <input
                      type="number"
                      className="form-control"
                      name="amount"
                      value={formData.amount}
                      onChange={handleChange}
                      placeholder="5000"
                      min="0"
                      step="0.01"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Status</label>
                    <select
                      className="form-select"
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                    >
                      <option value="Draft">Draft</option>
                      <option value="Sent">Sent</option>
                      <option value="Viewed">Viewed</option>
                      <option value="Negotiation">Negotiation</option>
                      <option value="Won">Won</option>
                      <option value="Lost">Lost</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Description</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Project scope, deliverables, timeline..."
                    />
                  </div>
                </div>
              </div>

              <div className="modal-footer border-0 pt-0">
                <button 
                  type="button" 
                  className="btn btn-outline-secondary px-4" 
                  onClick={onClose}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary px-5">
                  {isEditing ? 'Update Bid' : 'Create Bid'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default BidFormModal