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
    if (initialData) {
      setFormData({
        contactName: initialData.contactName || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        notes: initialData.notes || '',
        tags: initialData.tags ? initialData.tags.join(', ') : '',
      })
    }
  }, [initialData])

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

    onSave(clientName, {
      contactName: formData.contactName,
      email: formData.email,
      phone: formData.phone,
      notes: formData.notes,
      tags: formData.tags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
    })

    onClose()
  }

  return (
    <div className="custom-modal-backdrop">
      <div className="custom-modal-card">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h4 className="mb-1">Edit Client</h4>
            <p className="text-muted mb-0 small">{clientName}</p>
          </div>
          <button className="btn btn-sm btn-outline-secondary" onClick={onClose}>
            Close
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group mb-3">
            <label>Contact Name</label>
            <input
              type="text"
              className="form-control"
              name="contactName"
              value={formData.contactName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group mb-3">
            <label>Email</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group mb-3">
            <label>Phone</label>
            <input
              type="text"
              className="form-control"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group mb-3">
            <label>Tags</label>
            <input
              type="text"
              className="form-control"
              name="tags"
              placeholder="Enterprise, Priority, Design"
              value={formData.tags}
              onChange={handleChange}
            />
          </div>

          <div className="form-group mb-4">
            <label>Notes</label>
            <textarea
              className="form-control"
              rows="4"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
            />
          </div>

          <div className="d-flex justify-content-end">
            <button type="submit" className="btn btn-primary">
              Save Client
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditClientModal