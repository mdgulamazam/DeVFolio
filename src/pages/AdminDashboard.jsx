
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
    LayoutDashboard,
    FolderKanban,
    Code2,
    BookOpen,
    Mail,
    LogOut,
    RefreshCw,
    ShieldCheck,
    BriefcaseBusiness,
    GraduationCap,
    MessageSquare,
    CheckCircle,
    Clock,
} from 'lucide-react'

import api from '../services/api'

const AdminDashboard = () => {
    const navigate = useNavigate()

    const [dashboard, setDashboard] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const user = JSON.parse(
        localStorage.getItem('admin_user') || '{}'
    )

    // Fetch Dashboard Statistics
    const fetchDashboard = async () => {
        setLoading(true)
        setError('')

        try {
            const token = localStorage.getItem('access_token')

            if (!token) {
                navigate('/admin/login')
                return
            }

            const response = await api.get('/dashboard/', {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })

            setDashboard(response.data)

        } catch (error) {
            if (error.response?.status === 401) {
                localStorage.removeItem('access_token')
                localStorage.removeItem('refresh_token')
                localStorage.removeItem('admin_user')

                navigate('/admin/login')
                return
            }

            if (error.response?.status === 403) {
                setError('You do not have permission to access this dashboard.')
            } else {
                setError('Unable to load dashboard statistics.')
            }

        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchDashboard()
    }, [])

    // Logout
    const handleLogout = async () => {
        try {
            const refresh = localStorage.getItem('refresh_token')
            const token = localStorage.getItem('access_token')

            if (refresh && token) {
                await api.post(
                    '/auth/logout/',
                    { refresh },
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                )
            }

        } catch (error) {
            console.error('Logout error:', error)

        } finally {
            localStorage.removeItem('access_token')
            localStorage.removeItem('refresh_token')
            localStorage.removeItem('admin_user')

            navigate('/admin/login')
        }
    }

    // Statistics from Backend Nested Response
    const stats = [
        {
            title: 'Total Projects',
            value: dashboard?.portfolio?.total_projects ?? 0,
            icon: FolderKanban,
        },
        {
            title: 'Total Skills',
            value: dashboard?.portfolio?.total_skills ?? 0,
            icon: Code2,
        },
        {
            title: 'Blog Posts',
            value: dashboard?.blog?.total_posts ?? 0,
            icon: BookOpen,
        },
        {
            title: 'Total Messages',
            value: dashboard?.contact?.total_messages ?? 0,
            icon: Mail,
        },
        {
            title: 'Experiences',
            value: dashboard?.portfolio?.total_experiences ?? 0,
            icon: BriefcaseBusiness,
        },
        {
            title: 'Educations',
            value: dashboard?.portfolio?.total_educations ?? 0,
            icon: GraduationCap,
        },
        {
            title: 'Total Comments',
            value: dashboard?.comments?.total_comments ?? 0,
            icon: MessageSquare,
        },
        {
            title: 'Published Posts',
            value: dashboard?.blog?.published_posts ?? 0,
            icon: CheckCircle,
        },
    ]

    return (
        <div className="min-h-screen bg-[#090d18] text-white">

            {/* Header */}
            <header className="border-b border-gray-800 bg-[#111827]">
                <div className="max-w-7xl mx-auto px-5 py-5 flex items-center justify-between gap-4">

                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 bg-orange-500/10 rounded-xl flex items-center justify-center">
                            <LayoutDashboard className="text-orange-500" />
                        </div>

                        <div>
                            <h1 className="text-xl font-bold">
                                Admin Dashboard
                            </h1>

                            <p className="text-gray-400 text-xs">
                                DeVFolio Management
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white px-4 py-2 rounded-lg transition cursor-pointer"
                    >
                        <LogOut size={17} />
                        Logout
                    </button>

                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-5 py-10">

                {/* Welcome Section */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-10">

                    <div>
                        <h2 className="text-3xl font-bold">
                            Welcome,{' '}
                            <span className="text-orange-500">
                                {user.username || 'Admin'}
                            </span>
                        </h2>

                        <p className="text-gray-400 mt-2">
                            Manage your portfolio from one place.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 text-green-400 bg-green-500/10 border border-green-500/20 px-4 py-2 rounded-lg w-fit">
                        <ShieldCheck size={18} />
                        Superuser Access
                    </div>

                </div>

                {/* Loading */}
                {loading ? (

                    <div className="text-center py-20 text-orange-400">
                        <RefreshCw
                            className="animate-spin mx-auto mb-3"
                            size={28}
                        />

                        Loading dashboard...
                    </div>

                ) : error ? (

                    /* Error */
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl p-5">
                        {error}

                        <button
                            onClick={fetchDashboard}
                            className="block mt-3 underline cursor-pointer"
                        >
                            Try Again
                        </button>
                    </div>

                ) : (

                    /* Statistics Cards */
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

                        {stats.map((item) => {
                            const Icon = item.icon

                            return (
                                <div
                                    key={item.title}
                                    className="bg-[#111827] border border-gray-800 rounded-2xl p-6 hover:border-orange-500/40 transition"
                                >

                                    <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-5">
                                        <Icon
                                            className="text-orange-500"
                                            size={24}
                                        />
                                    </div>

                                    <p className="text-gray-400 text-sm">
                                        {item.title}
                                    </p>

                                    <h3 className="text-3xl font-bold mt-2">
                                        {item.value}
                                    </h3>

                                </div>
                            )
                        })}

                    </div>
                )}

                {/* Additional Statistics */}
                {!loading && !error && dashboard && (

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">

                        {/* Blog Details */}
                        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">

                            <h3 className="text-lg font-semibold mb-5">
                                Blog Overview
                            </h3>

                            <div className="space-y-4">

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">
                                        Published Posts
                                    </span>

                                    <span className="text-green-400 font-semibold">
                                        {dashboard.blog?.published_posts ?? 0}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">
                                        Draft Posts
                                    </span>

                                    <span className="text-yellow-400 font-semibold">
                                        {dashboard.blog?.draft_posts ?? 0}
                                    </span>
                                </div>

                            </div>
                        </div>

                        {/* Contact Overview */}
                        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">

                            <h3 className="text-lg font-semibold mb-5">
                                Contact Overview
                            </h3>

                            <div className="space-y-4">

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">
                                        Unread Messages
                                    </span>

                                    <span className="text-orange-400 font-semibold">
                                        {dashboard.contact?.unread_messages ?? 0}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">
                                        Read Messages
                                    </span>

                                    <span className="text-green-400 font-semibold">
                                        {dashboard.contact?.read_messages ?? 0}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">
                                        Pending Comments
                                    </span>

                                    <span className="text-yellow-400 font-semibold">
                                        {dashboard.comments?.pending_comments ?? 0}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">
                                        Approved Comments
                                    </span>

                                    <span className="text-green-400 font-semibold">
                                        {dashboard.comments?.approved_comments ?? 0}
                                    </span>
                                </div>

                            </div>
                        </div>

                    </div>
                )}

                {/* Administrator Information */}
                <div className="mt-8 bg-[#111827] border border-gray-800 rounded-2xl p-6">

                    <h3 className="text-lg font-semibold mb-4">
                        Administrator Information
                    </h3>

                    <div className="space-y-3 text-sm">

                        <p className="text-gray-400">
                            Username:
                            <span className="text-white ml-2">
                                {user.username || 'N/A'}
                            </span>
                        </p>

                        <p className="text-gray-400">
                            Email:
                            <span className="text-white ml-2">
                                {user.email || 'N/A'}
                            </span>
                        </p>

                        <p className="text-gray-400">
                            First Name:
                            <span className="text-white ml-2">
                                {user.first_name || 'N/A'}
                            </span>
                        </p>

                        <p className="text-gray-400">
                            Last Name:
                            <span className="text-white ml-2">
                                {user.last_name || 'N/A'}
                            </span>
                        </p>

                    </div>
                </div>

                {/* Refresh Button */}
                <div className="mt-8 flex justify-end">

                    <button
                        onClick={fetchDashboard}
                        disabled={loading}
                        className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 px-5 py-3 rounded-lg font-semibold transition cursor-pointer"
                    >
                        <RefreshCw size={17} />
                        Refresh Statistics
                    </button>

                </div>

            </main>
        </div>
    )
}

export default AdminDashboard
