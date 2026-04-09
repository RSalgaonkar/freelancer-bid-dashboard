import { useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import Sidebar from '../components/Sidebar'
import ProjectCard from '../components/ProjectCard'
import { useAppContext } from '../context/AppContext'

function Projects() {
  const { projects, markProjectComplete } = useAppContext()
  const [filter, setFilter] = useState('All')

  const filteredProjects = useMemo(() => {
    if (filter === 'All') return projects
    return projects.filter((project) => project.status === filter)
  }, [projects, filter])

  const handleMarkComplete = (id) => {
    markProjectComplete(id)
    toast.success('Project marked as completed')
  }

  const handleEditProject = (project) => {
    toast.info(`Edit action for ${project.name}`)
  }

  const summary = useMemo(() => {
    return {
      total: projects.length,
      completed: projects.filter((p) => p.status === 'Completed').length,
      active: projects.filter((p) => p.status === 'In Progress').length,
      review: projects.filter((p) => p.status === 'Review').length,
    }
  }, [projects])

  return (
    <div className="d-flex dashboard-layout">
      <Sidebar />

      <div className="flex-grow-1 bg-light min-vh-100 p-4">
        <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
          <div className="mb-3 mb-md-0">
            <h2 className="mb-1">Projects</h2>
            <p className="text-muted mb-0">Track delivery progress, budgets, and priorities</p>
          </div>

          <select
            className="form-control projects-filter"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Projects</option>
            <option value="Planning">Planning</option>
            <option value="In Progress">In Progress</option>
            <option value="Review">Review</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="row mb-2">
          <div className="col-md-6 col-xl-3 mb-4">
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <p className="text-muted mb-2">Total Projects</p>
                <h3 className="mb-0">{summary.total}</h3>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-xl-3 mb-4">
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <p className="text-muted mb-2">Completed</p>
                <h3 className="mb-0 text-success">{summary.completed}</h3>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-xl-3 mb-4">
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <p className="text-muted mb-2">In Progress</p>
                <h3 className="mb-0 text-primary">{summary.active}</h3>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-xl-3 mb-4">
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <p className="text-muted mb-2">Review</p>
                <h3 className="mb-0 text-warning">{summary.review}</h3>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onMarkComplete={handleMarkComplete}
              onEdit={handleEditProject}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Projects