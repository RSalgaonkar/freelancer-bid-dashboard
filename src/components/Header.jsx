function Header({
  title = 'Freelancer Bid Dashboard',
  subtitle = 'Track bids, manage clients, and monitor project progress.',
  onAddNew,
  actionLabel = 'Add New Bid',
}) {
  return (
    <div className="card border-0 shadow-sm mb-4">
      <div className="card-body d-flex justify-content-between align-items-center flex-wrap gap-3">
        <div>
          <h2 className="mb-1">{title}</h2>
          <p className="text-muted mb-0">{subtitle}</p>
        </div>

        {onAddNew ? (
          <button className="btn btn-primary" onClick={onAddNew}>
            {actionLabel}
          </button>
        ) : null}
      </div>
    </div>
  )
}

export default Header