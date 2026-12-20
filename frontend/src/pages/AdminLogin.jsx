
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LockKeyhole, User, Eye, EyeOff, Terminal, ArrowLeft } from 'lucide-react'
import api from '../services/api'

const AdminLogin = () => {
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        username: '',
        password: '',
    })

    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value,
        })
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError('')
        setLoading(true)

        try {
            const response = await api.post('/auth/login/', formData)

            localStorage.setItem('access_token', response.data.access)
            localStorage.setItem('refresh_token', response.data.refresh)
            localStorage.setItem('admin_user', JSON.stringify(response.data.user))

            navigate('/admin/dashboard')
        } catch (error) {
            const message = error.response?.data?.detail ||
                error.response?.data?.non_field_errors?.[0] ||
                'Invalid username or password.'

            setError(message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-[#090d18] flex items-center justify-center px-4 py-12 relative overflow-hidden">

            <div className="absolute w-80 h-80 bg-orange-500/10 blur-[120px] rounded-full -top-20 -left-20" />
            <div className="absolute w-80 h-80 bg-purple-500/10 blur-[120px] rounded-full -bottom-20 -right-20" />

            <div className="w-full max-w-md relative z-10">

                <button
                    onClick={() => navigate('/')}
                    className="flex items-center gap-2 text-gray-400 hover:text-orange-400 mb-8 transition cursor-pointer"
                >
                    <ArrowLeft size={18} />
                    Back to Home
                </button>

                <div className="bg-[#111827] border border-gray-800 rounded-2xl p-7 sm:p-9 shadow-2xl">

                    <div className="flex justify-center mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                            <Terminal size={32} className="text-orange-500" />
                        </div>
                    </div>

                    <div className="text-center mb-8">
                        <p className="text-orange-400 text-sm font-semibold tracking-widest uppercase mb-2">
                            Admin Portal
                        </p>

                        <h1 className="text-3xl font-bold text-white">
                            Welcome Back
                        </h1>

                        <p className="text-gray-400 text-sm mt-2">
                            Sign in to access your dashboard.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div>
                            <label className="block text-gray-300 text-sm mb-2">
                                Username
                            </label>

                            <div className="relative">
                                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                                <input
                                    type="text"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    placeholder="Enter your username"
                                    required
                                    autoComplete="username"
                                    className="w-full bg-[#090d18] border border-gray-700 rounded-lg py-3 pl-11 pr-4 text-white outline-none focus:border-orange-500 transition"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-gray-300 text-sm mb-2">
                                Password
                            </label>

                            <div className="relative">
                                <LockKeyhole size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Enter your password"
                                    required
                                    autoComplete="current-password"
                                    className="w-full bg-[#090d18] border border-gray-700 rounded-lg py-3 pl-11 pr-12 text-white outline-none focus:border-orange-500 transition"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-orange-400 cursor-pointer"
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {error && (
                            <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition cursor-pointer"
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>

                    </form>

                    <p className="text-center text-gray-500 text-xs mt-7">
                        <LockKeyhole size={12} className="inline mr-1" />
                        Restricted access for authorized administrators only.
                    </p>

                </div>
            </div>
        </div>
    )
}

export default AdminLogin
