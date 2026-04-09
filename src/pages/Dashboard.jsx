import { useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import StatCard from '../components/StatCard'
import SearchFilterBar from '../components/SearchFilterBar'
import BidsTable from '../components/BidsTable'
import BidFormModal from '../components/BidFormModal'
import { useAppContext } from '../context/AppContext'

function Dashboard() {
  const { bids, addBid, updateBid, deleteBid } = useAppContext()

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [sortBy, setSortBy] = useState('latest')
  const [showModal, setShowModal] = useState(false)
  const [editBid, setEditBid] = useState(null)

  const filteredBids = useMemo(() => {
    const result = bids.filter((bid) => {
      const matchesSearch =
        bid.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bid.project.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesStatus = statusFilter === 'All' || bid.status === statusFilter
      return matchesSearch && matchesStatus
    })

    if (sortBy === 'latest') {
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    } else if (sortBy === 'oldest') {
      result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
    } else if (sortBy === 'amountHigh') {
      result.sort((a, b) => b.amount - a.amount)
    } else if (sortBy === 'amountLow') {
      result.sort((a, b) => a.amount - b.amount)
    }

    return result
  }, [bids, searchTerm, statusFilter, sortBy])

  const totalBidValue = useMemo(() => {
    return bids.reduce((sum, bid) => sum + Number(bid.amount), 0)
  }, [bids])

  const wonCount = useMemo(() => {
    return bids.filter((bid) => bid.status === 'Won').length
  }, [bids])

  const winRate = useMemo(() => {
    if (!bids.length) return 0
    return Math.round((wonCount / bids.length) * 100)
  }, [wonCount, bids])

  const stats = useMemo(() => {
    return [
      { id: 1, title: 'Total Bids', value: bids.length, color: 'primary' },
      { id: 2, title: 'Won Projects', value: wonCount, color: 'success' },
      { id: 3, title: 'Win Rate', value: `${winRate}%`, color: 'info' },
      { id: 4, title: 'Bid Value', value: `$${totalBidValue.toLocaleString()}`, color: 'dark' },
    ]
  }, [bids, wonCount, winRate, totalBidValue])

  const handleAddOrUpdateBid = (bidData) => {
    if (editBid) {
      updateBid(bidData)
      toast.success('Bid updated successfully')
    } else {
      addBid(bidData)
      toast.success('New bid added successfully')
    }

    setEditBid(null)
  }

  const handleEditBid = (bid) => {
    setEditBid(bid)
    setShowModal(true)
  }

  const handleDeleteBid = (id) => {
    const confirmed = window.confirm('Are you sure you want to delete this bid?')
    if (!confirmed) return

    deleteBid(id)
    toast.error('Bid deleted')
  }

  const handleOpenAddModal = () => {
    setEditBid(null)
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setEditBid(null)
    setShowModal(false)
  }

  return (
    <div className="d-flex dashboard-layout">
      <Sidebar />

      <div className="flex-grow-1 bg-light min-vh-100 p-4">
        <Header onAddNew={handleOpenAddModal} />

        <div className="row">
          {stats.map((item) => (
            <StatCard
              key={item.id}
              title={item.title}
              value={item.value}
              color={item.color}
            />
          ))}
        </div>

        <SearchFilterBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        <BidsTable
          bids={filteredBids}
          onEdit={handleEditBid}
          onDelete={handleDeleteBid}
        />

        <BidFormModal
          show={showModal}
          onClose={handleCloseModal}
          onSave={handleAddOrUpdateBid}
          editBid={editBid}
        />
      </div>
    </div>
  )
}

export default Dashboard