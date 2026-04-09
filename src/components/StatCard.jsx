function StatCard({ title, value, color }) {
  return (
    <div className="col-md-6 col-xl-3 mb-4">
      <div className="card border-0 shadow-sm h-100 stat-card">
        <div className={`stat-card-accent bg-${color}`}></div>
        <div className="card-body">
          <p className="text-muted mb-2">{title}</p>
          <h3 className="mb-0 font-weight-bold">{value}</h3>
        </div>
      </div>
    </div>
  )
}

export default StatCard