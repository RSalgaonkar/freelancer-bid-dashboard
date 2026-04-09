function getStatusBadge(status) {
  switch (status) {
    case 'Won':
      return 'success'
    case 'Sent':
      return 'primary'
    case 'Negotiation':
      return 'warning'
    case 'Draft':
      return 'secondary'
    case 'Lost':
      return 'danger'
    default:
      return 'dark'
  }
}

function BidsTable({ bids, onEdit, onDelete }) {
  return (
    <div className="card border-0 shadow-sm mt-4">
      <div className="card-header bg-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Recent Bids</h5>
        <span className="text-muted small">{bids.length} records</span>
      </div>

      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table mb-0">
            <thead className="table-light">
              <tr>
                <th>Client</th>
                <th>Project</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {bids.length > 0 ? (
                bids.map((bid) => (
                  <tr key={bid.id}>
                    <td>{bid.client}</td>
                    <td>{bid.project}</td>
                    <td>{bid.createdAt}</td>
                    <td>${bid.amount}</td>
                    <td>
                      <span className={`badge badge-${getStatusBadge(bid.status)}`}>
                        {bid.status}
                      </span>
                    </td>
                    <td className="text-center">
                      <button
                        className="btn btn-sm btn-outline-primary mr-2"
                        onClick={() => onEdit(bid)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => onDelete(bid.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-muted">
                    No bids found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default BidsTable