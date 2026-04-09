import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuth } from '../context/AuthContext'

function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: 'admin@bidstudio.com',
    password: '123456',
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const newErrors = {}
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    if (!formData.password.trim()) newErrors.password = 'Password is required'

    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    const result = login(formData.email, formData.password)

    if (result.success) {
      toast.success('Login successful')
      navigate('/')
    } else {
      toast.error(result.message)
    }
  }

  return (
    <div className="login-page d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="card border-0 shadow login-card">
        <div className="card-body p-4 p-md-5">
          <div className="text-center mb-4">
            <h2 className="mb-2">Bid Studio</h2>
            <p className="text-muted mb-0">Sign in to access your dashboard</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group mb-3">
              <label>Email</label>
              <input
                type="email"
                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <div className="invalid-feedback">{errors.email}</div>}
            </div>

            <div className="form-group mb-4">
              <label>Password</label>
              <input
                type="password"
                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                name="password"
                value={formData.password}
                onChange={handleChange}
              />
              {errors.password && <div className="invalid-feedback">{errors.password}</div>}
            </div>

            <button type="submit" className="btn btn-primary btn-block w-100">
              Sign In
            </button>
          </form>

          <div className="mt-4 small text-muted text-center">
            Demo credentials: admin@bidstudio.com / 123456
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login