import { useEffect, useState } from 'react'

function EditClientModal({ isOpen, onClose, clientName, initialData, onSave }) {
  const [formData, setFormData] = useState({
    contactName: '',
    email: '',
    phone: '',
    notes: '',
    tags: '',
  })

  useEffect(() => {
    if (initialData && isOpen) {
      setFormData({
        contactName: initialData.contactName || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        notes: initialData.notes || '',
        tags: initialData.tags ? initialData.tags.join(', ') : '',
      })
    }
  }, [initialData, isOpen])

  if (!isOpen) return null

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    e.stopPropagation()

    const tags = formData.tags
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean)

    onSave(clientName, {
      contactName: formData.contactName,
      email: formData.email,
      phone: formData.phone,
      notes: formData.notes,
      tags,
    })

    onClose()
  }

  return (
    <>
      <div 
        className="modal fade show d-block" 
        tabIndex="-1" 
        style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
        onClick={onClose}
      >
        <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
          <div className="modal-content">
            <div className="modal-header">
              <div>
                <h5 className="modal-title mb-1">Edit Client</h5>
                <p className="text-muted mb-0 small">{clientName}</p>
              </div>
              <button 
                type="button" 
                className="btn-close" 
                onClick={onClose}
                aria-label="Close"
              />
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Contact Name</label>
                  <input
                    type="text"
                    className="form-control"
                    name="contactName"
                    value={formData.contactName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Phone</label>
                  <input
                    type="tel"
                    className="form-control"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Tags (comma separated)</label>
                  <input
                    type="text"
                    className="form-control"
                    name="tags"
                    placeholder="Enterprise, Priority, Design"
                    value={formData.tags}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-0">
                  <label className="form-label">Notes</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-outline-secondary" 
                  onClick={onClose}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default EditClientModal