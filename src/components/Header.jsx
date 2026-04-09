function Header({ onAddNew }) {
  return (
    <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">
      <div className="mb-3 mb-md-0">
        <h2 className="mb-1">Dashboard</h2>
        <p className="text-muted mb-0">Track bids, clients, and proposal progress</p>
      </div>

      <button className="btn btn-primary" onClick={onAddNew}>
        + New Bid
      </button>
    </div>
  )
}

export default Header