function getStatusBadge(status) {
  switch (status) {
    case 'Completed':
      return 'success'
    case 'In Progress':
      return 'primary'
    case 'Review':
      return 'warning'
    case 'Planning':
      return 'secondary'
    default:
      return 'dark'
  }
}

function getPriorityBadge(priority) {
  switch (priority) {
    case 'High':
      return 'danger'
    case 'Medium':
      return 'warning'
    case 'Low':
      return 'info'
    default:
      return 'secondary'
  }
}

function ProjectCard({ project, onMarkComplete, onEdit }) {
  return (
    <div className="col-md-6 col-xl-4 mb-4">
      <div className="card border-0 shadow-sm h-100 project-card">
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-3">
            <div>
              <p className="text-muted small mb-1">{project.client}</p>
              <h5 className="mb-0">{project.name}</h5>
            </div>
            <span className={`badge badge-${getStatusBadge(project.status)}`}>
              {project.status}
            </span>
          </div>

          <div className="mb-3">
            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted small">Progress</span>
              <span className="font-weight-bold small">{project.progress}%</span>
            </div>

            <div className="progress" style={{ height: '8px' }}>
              <div
                className={`progress-bar bg-${getStatusBadge(project.status)}`}
                role="progressbar"
                style={{ width: `${project.progress}%` }}
                aria-valuenow={project.progress}
                aria-valuemin="0"
                aria-valuemax="100"
              />
            </div>
          </div>

          <div className="row text-sm mb-3">
            <div className="col-6 mb-2">
              <p className="text-muted small mb-1">Budget</p>
              <p className="mb-0 font-weight-bold">${project.budget}</p>
            </div>
            <div className="col-6 mb-2">
              <p className="text-muted small mb-1">Due Date</p>
              <p className="mb-0 font-weight-bold">{project.dueDate}</p>
            </div>
            <div className="col-12">
              <p className="text-muted small mb-1">Priority</p>
              <span className={`badge badge-${getPriorityBadge(project.priority)}`}>
                {project.priority}
              </span>
            </div>
          </div>

          <div className="mt-auto d-flex">
            <button className="btn btn-outline-primary btn-sm mr-2 flex-fill">
              View
            </button>
            <button
              className="btn btn-outline-secondary btn-sm mr-2 flex-fill"
              onClick={() => onEdit(project)}
            >
              Edit
            </button>
            <button
              className="btn btn-success btn-sm flex-fill"
              onClick={() => onMarkComplete(project.id)}
              disabled={project.status === 'Completed'}
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectCard