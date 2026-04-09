import { useState } from 'react'
import { toast } from 'react-toastify'
import Sidebar from '../components/Sidebar'
import { useTheme } from '../context/ThemeContext'

function Settings() {
  const { theme, toggleTheme } = useTheme()

  const [profile, setProfile] = useState({
    fullName: 'Admin User',
    email: 'admin@bidstudio.com',
    company: 'Bid Studio',
  })

  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    weeklyReports: true,
    autoSave: true,
  })

  const handleProfileChange = (e) => {
    const { name, value } = e.target
    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handlePreferenceChange = (e) => {
    const { name, checked } = e.target
    setPreferences((prev) => ({
      ...prev,
      [name]: checked,
    }))
  }

  const handleSave = (e) => {
    e.preventDefault()
    toast.success('Settings saved successfully')
  }

  return (
    <div className="d-flex dashboard-layout">
      <Sidebar />

      <div className="flex-grow-1 min-vh-100 p-4 settings-page">
        <div className="mb-4">
          <h2 className="mb-1">Settings</h2>
          <p className="text-muted mb-0">Manage your profile and app preferences</p>
        </div>

        <div className="row">
          <div className="col-lg-7 mb-4">
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <h5 className="mb-4">Profile Information</h5>

                <form onSubmit={handleSave}>
                  <div className="form-group mb-3">
                    <label>Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="fullName"
                      value={profile.fullName}
                      onChange={handleProfileChange}
                    />
                  </div>

                  <div className="form-group mb-3">
                    <label>Email</label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={profile.email}
                      onChange={handleProfileChange}
                    />
                  </div>

                  <div className="form-group mb-4">
                    <label>Company</label>
                    <input
                      type="text"
                      className="form-control"
                      name="company"
                      value={profile.company}
                      onChange={handleProfileChange}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary">
                    Save Changes
                  </button>
                </form>
              </div>
            </div>
          </div>

          <div className="col-lg-5 mb-4">
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body">
                <h5 className="mb-4">Appearance</h5>

                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <p className="mb-1 font-weight-bold">Theme Mode</p>
                    <p className="text-muted mb-0 small">
                      Current theme: {theme}
                    </p>
                  </div>

                  <button
                    type="button"
                    className="btn btn-outline-dark"
                    onClick={toggleTheme}
                  >
                    Toggle Theme
                  </button>
                </div>
              </div>
            </div>

            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <h5 className="mb-4">Preferences</h5>

                <div className="custom-control custom-switch mb-3">
                  <input
                    type="checkbox"
                    className="custom-control-input"
                    id="emailNotifications"
                    name="emailNotifications"
                    checked={preferences.emailNotifications}
                    onChange={handlePreferenceChange}
                  />
                  <label className="custom-control-label" htmlFor="emailNotifications">
                    Email notifications
                  </label>
                </div>

                <div className="custom-control custom-switch mb-3">
                  <input
                    type="checkbox"
                    className="custom-control-input"
                    id="weeklyReports"
                    name="weeklyReports"
                    checked={preferences.weeklyReports}
                    onChange={handlePreferenceChange}
                  />
                  <label className="custom-control-label" htmlFor="weeklyReports">
                    Weekly reports
                  </label>
                </div>

                <div className="custom-control custom-switch">
                  <input
                    type="checkbox"
                    className="custom-control-input"
                    id="autoSave"
                    name="autoSave"
                    checked={preferences.autoSave}
                    onChange={handlePreferenceChange}
                  />
                  <label className="custom-control-label" htmlFor="autoSave">
                    Auto-save changes
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings