
import { useEffect, useState } from 'react'
import {
    MessageSquare,
    CheckCircle,
    Clock,
    Trash2,
    RefreshCw,
    Check,
} from 'lucide-react'

import api from '../services/api'

const CommentManagement = () => {
    const [comments, setComments] = useState([])
    const [activeTab, setActiveTab] = useState('all')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [processingId, setProcessingId] = useState(null)

    const getHeaders = () => ({
        Authorization: `Bearer ${localStorage.getItem('access_token')}`,
    })

    const fetchComments = async () => {
        setLoading(true)
        setError('')

        try {
            const response = await api.get(
                '/blog/comments/moderation/',
                { headers: getHeaders() }
            )

            setComments(
                Array.isArray(response.data)
                    ? response.data
                    : response.data.results || []
            )
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                err.response?.data?.error ||
                'Failed to load comments.'
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchComments()
    }, [])

    const handleApprove = async (comment) => {
        setProcessingId(comment.id)
        setError('')
        setSuccess('')

        try {
            await api.patch(
                `/blog/comments/${comment.id}/moderate/`,
                { is_approved: true },
                { headers: getHeaders() }
            )

            setSuccess('Comment approved successfully.')
            await fetchComments()
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                err.response?.data?.error ||
                'Failed to approve comment.'
            )
        } finally {
            setProcessingId(null)
        }
    }

    const handleDelete = async (comment) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this comment?'
        )

        if (!confirmed) return

        setProcessingId(comment.id)
        setError('')
        setSuccess('')

        try {
            await api.delete(
                `/blog/comments/${comment.id}/moderate/`,
                { headers: getHeaders() }
            )

            setSuccess('Comment deleted successfully.')
            await fetchComments()
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                err.response?.data?.error ||
                'Failed to delete comment.'
            )
        } finally {
            setProcessingId(null)
        }
    }

    const pendingComments = comments.filter(
        (comment) => !comment.is_approved
    )

    const approvedComments = comments.filter(
        (comment) => comment.is_approved
    )

    const filteredComments =
        activeTab === 'pending'
            ? pendingComments
            : activeTab === 'approved'
                ? approvedComments
                : comments

    const formatDate = (date) => {
        if (!date) return 'N/A'

        return new Date(date).toLocaleString()
    }

    return (
        <section className="mt-8 bg-[#111827] border border-gray-800 rounded-2xl p-6 sm:p-8">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">

                <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-orange-500/10 flex items-center justify-center">
                        <MessageSquare
                            className="text-orange-500"
                            size={23}
                        />
                    </div>

                    <div>
                        <h3 className="text-xl font-bold text-white">
                            Comment Moderation
                        </h3>

                        <p className="text-gray-400 text-sm">
                            Review, approve and manage blog comments.
                        </p>
                    </div>
                </div>

                <button
                    onClick={fetchComments}
                    disabled={loading}
                    className="flex items-center justify-center gap-2 border border-gray-700 hover:border-orange-500 text-gray-300 px-4 py-2 rounded-lg transition disabled:opacity-50"
                >
                    <RefreshCw size={16} />
                    Refresh
                </button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">

                <div className="bg-[#0b1220] border border-gray-800 rounded-xl p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-gray-400 text-sm">
                            Total Comments
                        </p>
                        <MessageSquare className="text-orange-500" />
                    </div>

                    <h3 className="text-2xl font-bold text-white mt-3">
                        {comments.length}
                    </h3>
                </div>

                <div className="bg-[#0b1220] border border-gray-800 rounded-xl p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-gray-400 text-sm">
                            Pending
                        </p>
                        <Clock className="text-yellow-500" />
                    </div>

                    <h3 className="text-2xl font-bold text-white mt-3">
                        {pendingComments.length}
                    </h3>
                </div>

                <div className="bg-[#0b1220] border border-gray-800 rounded-xl p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-gray-400 text-sm">
                            Approved
                        </p>
                        <CheckCircle className="text-green-500" />
                    </div>

                    <h3 className="text-2xl font-bold text-white mt-3">
                        {approvedComments.length}
                    </h3>
                </div>
            </div>

            {/* Messages */}
            {error && (
                <div className="mb-5 p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400">
                    {error}
                </div>
            )}

            {success && (
                <div className="mb-5 p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400">
                    {success}
                </div>
            )}

            {/* Tabs */}
            <div className="flex flex-wrap gap-3 mb-6">

                {[
                    { value: 'all', label: 'All Comments' },
                    { value: 'pending', label: 'Pending' },
                    { value: 'approved', label: 'Approved' },
                ].map((tab) => (
                    <button
                        key={tab.value}
                        onClick={() => setActiveTab(tab.value)}
                        className={`px-5 py-2.5 rounded-lg font-semibold transition ${activeTab === tab.value
                                ? 'bg-orange-500 text-white'
                                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Comment List */}
            <div className="space-y-4">

                {loading ? (
                    <p className="text-gray-400 text-center py-10">
                        Loading comments...
                    </p>
                ) : filteredComments.length === 0 ? (
                    <div className="text-center py-10 bg-[#0b1220] border border-gray-800 rounded-xl">
                        <MessageSquare
                            size={35}
                            className="mx-auto text-gray-600 mb-3"
                        />

                        <p className="text-gray-400">
                            No comments found.
                        </p>
                    </div>
                ) : (
                    filteredComments.map((comment) => (
                        <div
                            key={comment.id}
                            className="bg-[#0b1220] border border-gray-800 rounded-xl p-5"
                        >
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">

                                <div className="min-w-0 flex-1">

                                    <div className="flex flex-wrap items-center gap-3 mb-3">

                                        <h4 className="text-white font-semibold">
                                            {comment.name ||
                                                comment.author_name ||
                                                comment.user_name ||
                                                'Anonymous'}
                                        </h4>

                                        <span className={`text-xs px-3 py-1 rounded-full ${comment.is_approved
                                                ? 'bg-green-500/10 text-green-400'
                                                : 'bg-yellow-500/10 text-yellow-400'
                                            }`}>
                                            {comment.is_approved
                                                ? 'Approved'
                                                : 'Pending'}
                                        </span>
                                    </div>

                                    {comment.email && (
                                        <p className="text-gray-500 text-sm mb-2">
                                            {comment.email}
                                        </p>
                                    )}

                                    <p className="text-gray-300 text-sm leading-relaxed break-words">
                                        {comment.content ||
                                            comment.body ||
                                            comment.message ||
                                            'No comment content available.'}
                                    </p>

                                    <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4 text-xs text-gray-500">
                                        <span>
                                            Post ID: {comment.post}
                                        </span>

                                        <span>
                                            {formatDate(comment.created_at)}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 shrink-0">

                                    {!comment.is_approved && (
                                        <button
                                            onClick={() => handleApprove(comment)}
                                            disabled={processingId === comment.id}
                                            title="Approve Comment"
                                            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-green-500/10 text-green-400 hover:bg-green-500/20 disabled:opacity-50 transition"
                                        >
                                            <Check size={17} />
                                            Approve
                                        </button>
                                    )}

                                    <button
                                        onClick={() => handleDelete(comment)}
                                        disabled={processingId === comment.id}
                                        title="Delete Comment"
                                        className="p-2 rounded-lg text-red-400 hover:bg-red-500/10 disabled:opacity-50 transition"
                                    >
                                        <Trash2 size={18} />
                                    </button>

                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

        </section>
    )
}

export default CommentManagement
