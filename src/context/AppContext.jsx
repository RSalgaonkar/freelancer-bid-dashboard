import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { recentBids } from '../data/dashboardData'
import { projectsData } from '../data/projectsData'
import { getStoredBids, setStoredBids } from '../utils/storage'
import { toast } from 'react-toastify'

const PROJECTS_KEY = 'bidStudioProjects'
const NOTIFICATIONS_KEY = 'bidStudioNotifications'
const CLIENT_PROFILES_KEY = 'bidStudioClientProfiles'
const CLIENT_TIMELINE_KEY = 'bidStudioClientTimeline'
const CLIENT_ATTACHMENTS_KEY = 'bidStudioClientAttachments'

const AppContext = createContext(null)

function getStoredProjects(fallbackData = []) {
  const saved = localStorage.getItem(PROJECTS_KEY)
  return saved ? JSON.parse(saved) : fallbackData
}

function getStoredNotifications(fallbackData = []) {
  const saved = localStorage.getItem(NOTIFICATIONS_KEY)
  return saved ? JSON.parse(saved) : fallbackData
}

function getStoredClientProfiles(fallbackData = {}) {
  const saved = localStorage.getItem(CLIENT_PROFILES_KEY)
  return saved ? JSON.parse(saved) : fallbackData
}

function getStoredClientTimeline(fallbackData = []) {
  const saved = localStorage.getItem(CLIENT_TIMELINE_KEY)
  return saved ? JSON.parse(saved) : fallbackData
}

function getStoredClientAttachments(fallbackData = {}) {
  const saved = localStorage.getItem(CLIENT_ATTACHMENTS_KEY)
  return saved ? JSON.parse(saved) : fallbackData
}

const INVOICES_KEY = 'bidStudioInvoices'

function getStoredInvoices(fallbackData = []) {
  const saved = localStorage.getItem(INVOICES_KEY)
  return saved ? JSON.parse(saved) : fallbackData
}

const initialNotifications = [
  {
    id: 1,
    title: 'New bid created',
    message: 'A new bid was added for Acme Corp.',
    time: '2 hours ago',
    read: false,
    type: 'primary',
  },
  {
    id: 2,
    title: 'Project updated',
    message: 'Mobile App Redesign moved to Review stage.',
    time: '5 hours ago',
    read: false,
    type: 'warning',
  },
  {
    id: 3,
    title: 'Analytics refreshed',
    message: 'Monthly bid value has been recalculated.',
    time: 'Today',
    read: true,
    type: 'success',
  },
]

const initialClientProfiles = {
  'Acme Corp': {
    contactName: 'Rohit Sharma',
    email: 'rohit@acme.com',
    phone: '+91 9876543210',
    notes: 'Priority client focused on web redesign and recurring support.',
    tags: ['Enterprise', 'Hot Lead'],
  },
  'NovaTech Solutions': {
    contactName: 'Priya Mehta',
    email: 'priya@novatech.com',
    phone: '+91 9988776655',
    notes: 'Interested in analytics improvements and reporting.',
    tags: ['Analytics', 'B2B'],
  },
}

const initialTimeline = [
  {
    id: 1,
    clientName: 'Acme Corp',
    type: 'bid',
    title: 'Bid created',
    description: 'A new bid was added for Acme Corp.',
    time: '2 hours ago',
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    clientName: 'Acme Corp',
    type: 'project',
    title: 'Project updated',
    description: 'Mobile App Redesign moved to Review stage.',
    time: '5 hours ago',
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    clientName: 'NovaTech Solutions',
    type: 'profile',
    title: 'Client profile added',
    description: 'Contact and notes were added for NovaTech Solutions.',
    time: 'Today',
    createdAt: new Date().toISOString(),
  },
]

const initialClientAttachments = {
  'Acme Corp': [
    {
      id: 1,
      name: 'Acme-Proposal.pdf',
      size: 245760,
      type: 'application/pdf',
      uploadedAt: new Date().toISOString(),
    },
  ],
}

const initialInvoices = [
  {
    id: 1,
    client: 'Acme Corp',
    project: 'Admin Dashboard Build',
    amount: 1200,
    status: 'Pending',
    issuedDate: '2026-04-01',
    dueDate: '2026-04-15',
  },
  {
    id: 2,
    client: 'NovaTech Solutions', 
    project: 'Analytics Panel',
    amount: 1800,
    status: 'Paid',
    issuedDate: '2026-03-01',
    dueDate: '2026-03-10',
  },
  {
    id: 3,
    client: 'SkyLabs',
    project: 'Mobile App Redesign', 
    amount: 2100,
    status: 'Overdue',
    issuedDate: '2026-03-20',
    dueDate: '2026-04-02',
  },
]

export function AppProvider({ children }) {
  const [bids, setBids] = useState(() => getStoredBids(recentBids))
  const [projects, setProjects] = useState(() => getStoredProjects(projectsData))
  const [notifications, setNotifications] = useState(() =>
    getStoredNotifications(initialNotifications)
  )
  const [clientProfiles, setClientProfiles] = useState(() =>
    getStoredClientProfiles(initialClientProfiles)
  )
  const [clientTimeline, setClientTimeline] = useState(() =>
    getStoredClientTimeline(initialTimeline)
  )
  const [clientAttachments, setClientAttachments] = useState(() =>
    getStoredClientAttachments(initialClientAttachments)
  )

  const [invoices, setInvoices] = useState(() =>
    getStoredInvoices(initialInvoices)
  )

  useEffect(() => {
    localStorage.setItem(INVOICES_KEY, JSON.stringify(invoices))
  }, [invoices])

  const addInvoice = (invoice) => {
    const newInvoice = {
      id: Date.now(),
      ...invoice,
    }

    setInvoices((prev) => [newInvoice, ...prev])

    addTimelineEvent({
      clientName: invoice.client,
      type: 'invoice',
      title: 'Invoice created',
      description: `Invoice created for ${invoice.project}.`,
    })

    setNotifications((prev) => [
      {
        id: Date.now() + 2,
        title: 'Invoice created',
        message: `Invoice added for ${invoice.client}.`,
        time: 'Just now',
        read: false,
        type: 'primary',
      },
      ...prev,
    ])

    toast.success('Invoice created successfully')

  }

  const updateInvoiceStatus = (id, status) => {
    const existing = invoices.find((item) => item.id === id)
    if (!existing) return

    setInvoices((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    )

    addTimelineEvent({
      clientName: existing.client,
      type: 'invoice',
      title: 'Invoice updated',
      description: `${existing.project} invoice marked as ${status}.`,
    })
  }

  const deleteInvoice = (id) => {
    setInvoices(prev => prev.filter(invoice => invoice.id !== id))
    toast.success('Invoice deleted')
  }


  useEffect(() => {
    setStoredBids(bids)
  }, [bids])

  useEffect(() => {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects))
  }, [projects])

  useEffect(() => {
    localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notifications))
  }, [notifications])

  useEffect(() => {
    localStorage.setItem(CLIENT_PROFILES_KEY, JSON.stringify(clientProfiles))
  }, [clientProfiles])

  useEffect(() => {
    localStorage.setItem(CLIENT_TIMELINE_KEY, JSON.stringify(clientTimeline))
  }, [clientTimeline])

  useEffect(() => {
    localStorage.setItem(CLIENT_ATTACHMENTS_KEY, JSON.stringify(clientAttachments))
  }, [clientAttachments])

  const addTimelineEvent = ({ clientName, type, title, description }) => {
    if (!clientName) return

    setClientTimeline((prev) => [
      {
        id: Date.now(),
        clientName,
        type,
        title,
        description,
        time: 'Just now',
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ])
  }

  const updateClientProfile = (clientName, updatedProfile) => {
    const previousProfile = clientProfiles[clientName]

    setClientProfiles((prev) => ({
      ...prev,
      [clientName]: updatedProfile,
    }))

    setNotifications((prev) => [
      {
        id: Date.now(),
        title: 'Client updated',
        message: `${clientName} profile was updated.`,
        time: 'Just now',
        read: false,
        type: 'primary',
      },
      ...prev,
    ])

    addTimelineEvent({
      clientName,
      type: 'profile',
      title: 'Client profile updated',
      description: `${clientName} profile details were updated.`,
    })

    if ((previousProfile?.notes || '') !== (updatedProfile?.notes || '')) {
      addTimelineEvent({
        clientName,
        type: 'note',
        title: 'Client notes changed',
        description: `Notes were updated for ${clientName}.`,
      })
    }
  }

  const addClientNote = (clientName, noteText) => {
    if (!noteText.trim()) return

    const previousProfile = clientProfiles[clientName] || {
      contactName: '',
      email: '',
      phone: '',
      notes: '',
      tags: [],
    }

    const updatedNotes = previousProfile.notes
      ? `${previousProfile.notes}\n• ${noteText}`
      : `• ${noteText}`

    setClientProfiles((prev) => ({
      ...prev,
      [clientName]: {
        ...previousProfile,
        notes: updatedNotes,
      },
    }))

    addTimelineEvent({
      clientName,
      type: 'note',
      title: 'Note added',
      description: noteText,
    })

    setNotifications((prev) => [
      {
        id: Date.now(),
        title: 'Client note added',
        message: `A note was added for ${clientName}.`,
        time: 'Just now',
        read: false,
        type: 'primary',
      },
      ...prev,
    ])
  }

  const addClientAttachment = (clientName, file) => {
    if (!file || !clientName) return

    const newAttachment = {
      id: Date.now(),
      name: file.name,
      size: file.size,
      type: file.type || 'Unknown',
      uploadedAt: new Date().toISOString(),
    }

    setClientAttachments((prev) => ({
      ...prev,
      [clientName]: [newAttachment, ...(prev[clientName] || [])],
    }))

    addTimelineEvent({
      clientName,
      type: 'file',
      title: 'Attachment added',
      description: `${file.name} was attached to ${clientName}.`,
    })

    setNotifications((prev) => [
      {
        id: Date.now() + 1,
        title: 'Attachment uploaded',
        message: `${file.name} was added for ${clientName}.`,
        time: 'Just now',
        read: false,
        type: 'primary',
      },
      ...prev,
    ])
  }

  const removeClientAttachment = (clientName, attachmentId) => {
    const target = (clientAttachments[clientName] || []).find(
      (item) => item.id === attachmentId
    )

    setClientAttachments((prev) => ({
      ...prev,
      [clientName]: (prev[clientName] || []).filter((item) => item.id !== attachmentId),
    }))

    if (target) {
      addTimelineEvent({
        clientName,
        type: 'file',
        title: 'Attachment removed',
        description: `${target.name} was removed from ${clientName}.`,
      })
    }
  }

  const addBid = (bid) => {
    setBids((prev) => [bid, ...prev])

    setNotifications((prev) => [
      {
        id: Date.now(),
        title: 'New bid created',
        message: `A new bid was added for ${bid.client}.`,
        time: 'Just now',
        read: false,
        type: 'primary',
      },
      ...prev,
    ])

    addTimelineEvent({
      clientName: bid.client,
      type: 'bid',
      title: 'Bid created',
      description: `A new bid was added for ${bid.client}.`,
    })
  }

  const updateBid = (updatedBid) => {
    setBids((prev) =>
      prev.map((bid) => (bid.id === updatedBid.id ? updatedBid : bid))
    )
  }

  const deleteBid = (id) => {
    setBids((prev) => prev.filter((bid) => bid.id !== id))
  }

  const markProjectComplete = (id) => {
    const project = projects.find((item) => item.id === id)
    if (!project) return

    setProjects((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: 'Completed', progress: 100 } : item
      )
    )

    addTimelineEvent({
      clientName: project.client,
      type: 'project',
      title: 'Project completed',
      description: `${project.name} was marked as completed.`,
    })

    setNotifications((prev) => [
      {
        id: Date.now(),
        title: 'Project completed',
        message: `${project.name} has been marked as completed.`,
        time: 'Just now',
        read: false,
        type: 'success',
      },
      ...prev,
    ])
  }

  const markNotificationRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, read: true } : item))
    )
  }

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })))
  }

  const unreadCount = notifications.filter((item) => !item.read).length

  const value = useMemo(
    () => ({
      bids,
      projects,
      notifications,
      unreadCount,
      addBid,
      updateBid,
      deleteBid,
      setProjects,
      markProjectComplete,
      markNotificationRead,
      markAllNotificationsRead,
      clientProfiles,
      updateClientProfile,
      clientTimeline,
      addTimelineEvent,
      addClientNote,
      clientAttachments,
      addClientAttachment,
      removeClientAttachment,
      invoices,
      addInvoice,
      updateInvoiceStatus,
      deleteInvoice,
    }),
    [
      bids,
      projects,
      notifications,
      unreadCount,
      clientProfiles,
      clientTimeline,
      clientAttachments,
    ]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppContext() {
  const context = useContext(AppContext)

  if (context === null) {
    throw new Error('useAppContext must be used inside AppProvider')
  }

  return context
}

