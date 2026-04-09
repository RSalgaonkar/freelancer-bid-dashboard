import { useEffect, useState } from 'react'

const initialForm = {
  client: '',
  project: '',
  amount: '',
  status: 'Draft',
  createdAt: '',
}

function BidFormModal({ show, onClose, onSave, editBid }) {
  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (editBid) {
      setFormData({
        client: editBid.client || '',
        project: editBid.project || '',
        amount: editBid.amount || '',
        status: editBid.status || 'Draft',
        createdAt: editBid.createdAt || '',
      })
    } else {
      setFormData({
        ...initialForm,
        createdAt: new Date().toISOString().split('T')[0],
      })
    }
  }, [editBid, show])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.client.trim()) newErrors.client = 'Client name is required'
    if (!formData.project.trim()) newErrors.project = 'Project name is required'
    if (!formData.amount || Number(formData.amount) <= 0) {
      newErrors.amount = 'Enter a valid amount'
    }
    if (!formData.createdAt) newErrors.createdAt = 'Date is required'

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const validationErrors = validateForm()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) return

    onSave({
      id: editBid ? editBid.id : Date.now(),
      client: formData.client,
      project: formData.project,
      amount: Number(formData.amount),
      status: formData.status,
      createdAt: formData.createdAt,
    })

    setFormData(initialForm)
    setErrors({})
    onClose()
  }

  const handleClose = () => {
    setFormData(initialForm)
    setErrors({})
    onClose()
  }

  if (!show) return null

  return (
    <div className="modal d-block modal-overlay" tabIndex="-1" role="dialog">
      <div className="modal-dialog modal-lg" role="document">
        <div className="modal-content border-0 shadow">
          <div className="modal-header">
            <h5 className="modal-title">{editBid ? 'Edit Bid' : 'Create New Bid'}</h5>
            <button type="button" className="close" onClick={handleClose}>
              <span>&times;</span>
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group col-md-6">
                  <label>Client Name</label>
                  <input
                    type="text"
                    className={`form-control ${errors.client ? 'is-invalid' : ''}`}
                    name="client"
                    value={formData.client}
                    onChange={handleChange}
                  />
                  {errors.client && <div className="invalid-feedback">{errors.client}</div>}
                </div>

                <div className="form-group col-md-6">
                  <label>Project Name</label>
                  <input
                    type="text"
                    className={`form-control ${errors.project ? 'is-invalid' : ''}`}
                    name="project"
                    value={formData.project}
                    onChange={handleChange}
                  />
                  {errors.project && <div className="invalid-feedback">{errors.project}</div>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group col-md-4">
                  <label>Bid Amount</label>
                  <input
                    type="number"
                    className={`form-control ${errors.amount ? 'is-invalid' : ''}`}
                    name="amount"
                    value={formData.amount}
                    onChange={handleChange}
                  />
                  {errors.amount && <div className="invalid-feedback">{errors.amount}</div>}
                </div>

                <div className="form-group col-md-4">
                  <label>Status</label>
                  <select
                    className="form-control"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="Draft">Draft</option>
                    <option value="Sent">Sent</option>
                    <option value="Negotiation">Negotiation</option>
                    <option value="Won">Won</option>
                    <option value="Lost">Lost</option>
                  </select>
                </div>

                <div className="form-group col-md-4">
                  <label>Bid Date</label>
                  <input
                    type="date"
                    className={`form-control ${errors.createdAt ? 'is-invalid' : ''}`}
                    name="createdAt"
                    value={formData.createdAt}
                    onChange={handleChange}
                  />
                  {errors.createdAt && <div className="invalid-feedback">{errors.createdAt}</div>}
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-outline-secondary" onClick={handleClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {editBid ? 'Update Bid' : 'Save Bid'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default BidFormModal