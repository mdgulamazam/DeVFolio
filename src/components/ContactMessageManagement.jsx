
import { useEffect, useState } from 'react'
import {
    Mail,
    MailOpen,
    Clock,
    Trash2,
    RefreshCw,
    Eye,
    EyeOff,
    Inbox,
} from 'lucide-react'

import api from '../services/api'

const ContactMessageManagement = () => {
    const [messages, setMessages] = useState([])
    const [activeTab, setActiveTab] = useState('all')
    const [loading, setLoading] = useState(true)
    const [processingId, setProcessingId] = useState(null)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [selectedMessage, setSelectedMessage] = useState(null)

    const fetchMessages = async () => {
        try {
            setLoading(true)
            setError('')

            const response = await api.get('/contact/messages/')

            setMessages(
                Array.isArray(response.data)
                    ? response.data
                    : response.data.results || []
            )
        } catch (err) {
            console.error('Contact Messages Error:', err)
            setError(
                err.response?.data?.detail ||
                'Failed to load contact messages.'
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchMessages()
    }, [])

    const updateMessageStatus = async (message) => {
        try {
            setProcessingId(message.id)
            setError('')
            setSuccess('')

            await api.patch(`/contact/messages/${message.id}/`, {
                is_read: !message.is_read,
            })

            setSuccess(
                message.is_read
                    ? 'Message marked as unread.'
                    : 'Message marked as read.'
            )

            await fetchMessages()

            if (selectedMessage?.id === message.id) {
                setSelectedMessage({
                    ...message,
                    is_read: !message.is_read,
                })
            }
        } catch (err) {
            console.error('Update Message Error:', err)
            setError('Failed to update message status.')
        } finally {
            setProcessingId(null)
        }
    }

    const deleteMessage = async (message) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete the message from ${message.name}?`
        )

        if (!confirmed) return

        try {
            setProcessingId(message.id)
            setError('')
            setSuccess('')

            await api.delete(`/contact/messages/${message.id}/`)

            setMessages((prev) =>
                prev.filter((item) => item.id !== message.id)
            )

            if (selectedMessage?.id === message.id) {
                setSelectedMessage(null)
            }

            setSuccess('Contact message deleted successfully.')
        } catch (err) {
            console.error('Delete Message Error:', err)
            setError('Failed to delete contact message.')
        } finally {
            setProcessingId(null)
        }
    }

    const filteredMessages = messages.filter((message) => {
        if (activeTab === 'unread') return !message.is_read
        if (activeTab === 'read') return message.is_read
        return true
    })

    const unreadCount = messages.filter(
        (message) => !message.is_read
    ).length

    const formatDate = (date) => {
        if (!date) return 'Date unavailable'

        return new Date(date).toLocaleString()
    }

    return (
        <section className="bg-gray-950 border border-gray-800 rounded-2xl p-6 mt-10">

            {/* HEADER */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                        <Inbox className="text-orange-500" />
                        Contact Messages
                    </h2>

                    <p className="text-gray-400 text-sm mt-2">
                        Manage messages submitted through your contact form.
                    </p>
                </div>

                <button
                    onClick={fetchMessages}
                    disabled={loading}
                    className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition disabled:opacity-50"
                >
                    <RefreshCw
                        size={16}
                        className={loading ? 'animate-spin' : ''}
                    />
                    Refresh
                </button>
            </div>

            {/* STATISTICS */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">

                <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                    <p className="text-gray-400 text-sm">Total Messages</p>
                    <p className="text-2xl font-bold text-white mt-2">
                        {messages.length}
                    </p>
                </div>

                <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                    <p className="text-gray-400 text-sm">Unread Messages</p>
                    <p className="text-2xl font-bold text-orange-500 mt-2">
                        {unreadCount}
                    </p>
                </div>

                <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                    <p className="text-gray-400 text-sm">Read Messages</p>
                    <p className="text-2xl font-bold text-green-400 mt-2">
                        {messages.length - unreadCount}
                    </p>
                </div>

            </div>

            {/* TABS */}
            <div className="flex flex-wrap gap-3 mb-6">
                {[
                    { id: 'all', label: 'All Messages' },
                    { id: 'unread', label: 'Unread' },
                    { id: 'read', label: 'Read' },
                ].map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-5 py-2 rounded-lg text-sm font-medium transition ${activeTab === tab.id
                                ? 'bg-orange-500 text-white'
                                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* FEEDBACK */}
            {error && (
                <p className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg mb-5">
                    {error}
                </p>
            )}

            {success && (
                <p className="bg-green-500/10 border border-green-500/30 text-green-400 p-3 rounded-lg mb-5">
                    {success}
                </p>
            )}

            {/* MESSAGE DETAILS */}
            {selectedMessage && (
                <div className="bg-gray-900 border border-orange-500/30 rounded-xl p-6 mb-6">

                    <div className="flex justify-between items-start gap-4 mb-5">
                        <div>
                            <h3 className="text-xl font-bold text-white">
                                {selectedMessage.subject}
                            </h3>

                            <p className="text-gray-400 text-sm mt-2">
                                From: {selectedMessage.name} ({selectedMessage.email})
                            </p>
                        </div>

                        <button
                            onClick={() => setSelectedMessage(null)}
                            className="text-gray-400 hover:text-white"
                        >
                            Close
                        </button>
                    </div>

                    <p className="text-gray-300 leading-7 whitespace-pre-line">
                        {selectedMessage.message}
                    </p>

                    <p className="text-gray-500 text-sm mt-5">
                        <Clock size={14} className="inline mr-2" />
                        {formatDate(selectedMessage.created_at)}
                    </p>
                </div>
            )}

            {/* MESSAGE LIST */}
            {loading ? (
                <div className="text-center py-12 text-orange-500">
                    Loading messages...
                </div>
            ) : filteredMessages.length === 0 ? (
                <div className="text-center py-12">
                    <Mail className="mx-auto text-gray-600 mb-3" size={40} />

                    <p className="text-gray-400">
                        No messages found.
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {filteredMessages.map((message) => (
                        <div
                            key={message.id}
                            className="bg-gray-900 border border-gray-800 rounded-xl p-5"
                        >
                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">

                                <div className="flex-1 min-w-0">
                                    <div className="flex flex-wrap items-center gap-3 mb-2">

                                        <h3 className="text-white font-semibold">
                                            {message.name}
                                        </h3>

                                        <span
                                            className={`text-xs px-3 py-1 rounded-full ${message.is_read
                                                    ? 'bg-green-500/10 text-green-400'
                                                    : 'bg-orange-500/10 text-orange-400'
                                                }`}
                                        >
                                            {message.is_read ? 'Read' : 'Unread'}
                                        </span>
                                    </div>

                                    <p className="text-gray-400 text-sm break-all">
                                        {message.email}
                                    </p>

                                    <p className="text-gray-200 font-medium mt-3">
                                        {message.subject}
                                    </p>

                                    <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                                        {message.message}
                                    </p>

                                    <p className="text-gray-500 text-xs mt-3">
                                        <Clock size={13} className="inline mr-1" />
                                        {formatDate(message.created_at)}
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center gap-2">

                                    <button
                                        onClick={() => setSelectedMessage(message)}
                                        className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-3 py-2 rounded-lg text-sm transition"
                                    >
                                        <Eye size={15} />
                                        View
                                    </button>

                                    <button
                                        onClick={() => updateMessageStatus(message)}
                                        disabled={processingId === message.id}
                                        className="flex items-center gap-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 px-3 py-2 rounded-lg text-sm transition disabled:opacity-50"
                                    >
                                        {message.is_read ? (
                                            <>
                                                <EyeOff size={15} />
                                                Unread
                                            </>
                                        ) : (
                                            <>
                                                <MailOpen size={15} />
                                                Mark Read
                                            </>
                                        )}
                                    </button>

                                    <button
                                        onClick={() => deleteMessage(message)}
                                        disabled={processingId === message.id}
                                        className="flex items-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 px-3 py-2 rounded-lg text-sm transition disabled:opacity-50"
                                    >
                                        <Trash2 size={15} />
                                        Delete
                                    </button>

                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

        </section>
    )
}

export default ContactMessageManagement
