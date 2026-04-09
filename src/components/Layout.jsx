import Sidebar from './Sidebar'

function Layout({ children }) {
  return (
    <div className="app-shell d-flex">
      <Sidebar />
      <main className="main-content flex-grow-1">
        <div className="content-wrapper p-4">
          {children}
        </div>
      </main>
    </div>
  )
}

export default Layout