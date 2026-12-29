
import { useEffect, useState } from 'react'
import {
    Mail,
    Phone,
    MapPin,
    Code2,
    Server,
    Database,
    Globe,
    BriefcaseBusiness,
    CheckCircle,
} from 'lucide-react'

import api from '../services/api'

const About = () => {
    const [profile, setProfile] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')
    const [avatarError, setAvatarError] = useState(false)

    // Fetch Profile Information
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get('/portfolio/profile/')
                setProfile(response.data)
            } catch (err) {
                console.error('Profile API Error:', err)
                setError('Failed to load profile information.')
            } finally {
                setIsLoading(false)
            }
        }

        fetchProfile()
    }, [])

    // Build Correct Avatar URL
    const avatarUrl = profile?.avatar
        ? profile.avatar.startsWith('http')
            ? profile.avatar
           : `${import.meta.env.VITE_API_URL}${profile.avatar}`
        : null

    // Technical Expertise
    const expertise = [
        {
            title: 'Frontend Development',
            description:
                'Creating modern, responsive and interactive user interfaces.',
            icon: Code2,
            technologies: [
                'HTML',
                'CSS',
                'JavaScript',
                'React',
                'Tailwind CSS',
            ],
        },
        {
            title: 'Backend Development',
            description:
                'Building secure, scalable and powerful backend applications.',
            icon: Server,
            technologies: [
                'Python',
                'Django',
                'Django REST Framework',
            ],
        },
        {
            title: 'Database Management',
            description:
                'Designing and managing reliable relational databases.',
            icon: Database,
            technologies: [
                'PostgreSQL',
                'SQLite',
            ],
        },
    ]

    // Loading State
    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center">
                <p className="text-orange-500 text-lg">
                    Loading profile...
                </p>
            </div>
        )
    }

    // Error State
    if (error || !profile) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center px-6">
                <p className="text-red-400">
                    {error || 'Profile not found.'}
                </p>
            </div>
        )
    }

    return (
        <section className="min-h-screen bg-gray-900 px-5 sm:px-8 py-20">

            <div className="max-w-7xl mx-auto">

                {/* Page Heading */}
                <div className="text-center mb-14">

                    <p className="text-orange-500 font-bold tracking-[0.25em] text-sm mb-3">
                        GET TO KNOW ME
                    </p>

                    <h1 className="text-4xl sm:text-5xl font-bold text-white">
                        About <span className="text-orange-500">Me</span>
                    </h1>

                    <p className="text-gray-400 mt-5 max-w-2xl mx-auto leading-7">
                        Discover my background, technical expertise and passion
                        for building modern web applications.
                    </p>

                </div>

                {/* Profile Section */}
                <div className="bg-gray-950 border border-gray-800 rounded-3xl p-7 sm:p-10 lg:p-12 mb-10 shadow-xl">

                    <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">

                        {/* Profile Information */}
                        <div>

                            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center mb-7">

                                {/* Profile Avatar */}
                                <div className="relative w-32 h-32 shrink-0 rounded-2xl p-1 bg-gradient-to-br from-orange-400 via-amber-500 to-pink-500 shadow-xl shadow-orange-500/20">

                                    <div className="w-full h-full rounded-xl bg-gray-900 overflow-hidden flex items-center justify-center">

                                        {avatarUrl && !avatarError ? (

                                            <img
                                                src={avatarUrl}
                                                alt={profile.full_name}
                                                onError={() => {
                                                    setAvatarError(true)
                                                }}
                                                className="w-full h-full object-cover"
                                            />

                                        ) : (

                                            <Code2
                                                size={45}
                                                className="text-orange-500"
                                            />

                                        )}

                                    </div>

                                    {/* Online Indicator */}
                                    {profile.is_available && (
                                        <span className="absolute bottom-2 right-2 w-4 h-4 rounded-full bg-green-400 border-2 border-gray-950" />
                                    )}

                                </div>

                                {/* Name and Headline */}
                                <div>

                                    <p className="text-orange-500 text-sm font-semibold mb-2">
                                        HELLO, I'M
                                    </p>

                                    <h2 className="text-3xl sm:text-4xl font-bold text-white">
                                        {profile.full_name}
                                    </h2>

                                    <p className="text-orange-400 font-semibold mt-2">
                                        {profile.headline}
                                    </p>

                                </div>

                            </div>

                            {/* Biography */}
                            <p className="text-gray-400 leading-8 text-base whitespace-pre-line">
                                {profile.bio}
                            </p>

                            {/* Social Links */}
                            <div className="flex flex-wrap gap-3 mt-8">

                                {profile.github_url && (
                                    <a
                                        href={profile.github_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gray-800 text-gray-300 hover:bg-orange-500 hover:text-white transition"
                                    >
                                        <Code2 size={18} />
                                        GitHub
                                    </a>
                                )}

                                {profile.linkedin_url && (
                                    <a
                                        href={profile.linkedin_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gray-800 text-gray-300 hover:bg-orange-500 hover:text-white transition"
                                    >
                                        <BriefcaseBusiness size={18} />
                                        LinkedIn
                                    </a>
                                )}

                                {profile.website_url && (
                                    <a
                                        href={profile.website_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gray-800 text-gray-300 hover:bg-orange-500 hover:text-white transition"
                                    >
                                        <Globe size={18} />
                                        Website
                                    </a>
                                )}

                            </div>

                        </div>

                        {/* Contact Information */}
                        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-7">

                            <h3 className="text-white text-xl font-bold mb-6">
                                Contact Information
                            </h3>

                            <div className="space-y-5">

                                {/* Email */}
                                <div className="flex items-center gap-4">

                                    <div className="p-3 rounded-xl bg-orange-500/10">
                                        <Mail
                                            size={20}
                                            className="text-orange-500"
                                        />
                                    </div>

                                    <div className="min-w-0">

                                        <p className="text-gray-500 text-xs mb-1">
                                            Email Address
                                        </p>

                                        <p className="text-gray-200 text-sm break-all">
                                            {profile.email}
                                        </p>

                                    </div>

                                </div>

                                {/* Phone */}
                                {profile.phone && (
                                    <div className="flex items-center gap-4">

                                        <div className="p-3 rounded-xl bg-orange-500/10">
                                            <Phone
                                                size={20}
                                                className="text-orange-500"
                                            />
                                        </div>

                                        <div>

                                            <p className="text-gray-500 text-xs mb-1">
                                                Phone Number
                                            </p>

                                            <p className="text-gray-200 text-sm">
                                                {profile.phone}
                                            </p>

                                        </div>

                                    </div>
                                )}

                                {/* Location */}
                                {profile.location && (
                                    <div className="flex items-center gap-4">

                                        <div className="p-3 rounded-xl bg-orange-500/10">
                                            <MapPin
                                                size={20}
                                                className="text-orange-500"
                                            />
                                        </div>

                                        <div>

                                            <p className="text-gray-500 text-xs mb-1">
                                                Location
                                            </p>

                                            <p className="text-gray-200 text-sm">
                                                {profile.location}
                                            </p>

                                        </div>

                                    </div>
                                )}

                                {/* Availability */}
                                <div className="flex items-center gap-4">

                                    <div className="p-3 rounded-xl bg-orange-500/10">
                                        <BriefcaseBusiness
                                            size={20}
                                            className="text-orange-500"
                                        />
                                    </div>

                                    <div>

                                        <p className="text-gray-500 text-xs mb-1">
                                            Availability
                                        </p>

                                        <p
                                            className={`text-sm font-semibold ${profile.is_available
                                                ? 'text-green-400'
                                                : 'text-red-400'
                                                }`}
                                        >
                                            {profile.is_available
                                                ? 'Available for Work'
                                                : 'Currently Unavailable'}
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

                {/* Technical Expertise */}
                <div className="mb-10">

                    <div className="text-center mb-9">

                        <p className="text-orange-500 text-sm font-semibold tracking-widest mb-2">
                            WHAT I DO
                        </p>

                        <h2 className="text-3xl font-bold text-white">
                            My Technical{' '}
                            <span className="text-orange-500">
                                Expertise
                            </span>
                        </h2>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {expertise.map((item) => {

                            const Icon = item.icon

                            return (
                                <div
                                    key={item.title}
                                    className="group bg-gray-950 border border-gray-800 rounded-2xl p-7 hover:border-orange-500/60 hover:-translate-y-2 transition duration-300"
                                >

                                    <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-orange-500/10 mb-6 group-hover:bg-orange-500 transition">

                                        <Icon
                                            size={27}
                                            className="text-orange-500 group-hover:text-white transition"
                                        />

                                    </div>

                                    <h3 className="text-xl font-bold text-white mb-3">
                                        {item.title}
                                    </h3>

                                    <p className="text-gray-400 text-sm leading-7 mb-6">
                                        {item.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2">

                                        {item.technologies.map((technology) => (

                                            <span
                                                key={technology}
                                                className="text-xs bg-gray-800 border border-gray-700 text-gray-300 px-3 py-2 rounded-lg"
                                            >
                                                {technology}
                                            </span>

                                        ))}

                                    </div>

                                </div>
                            )
                        })}

                    </div>

                </div>

                {/* Statistics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                    {/* Experience */}
                    <div className="bg-gray-950 border border-gray-800 rounded-2xl p-7 flex items-center gap-5">

                        <div className="w-14 h-14 rounded-xl bg-orange-500/10 flex items-center justify-center">

                            <BriefcaseBusiness
                                size={27}
                                className="text-orange-500"
                            />

                        </div>

                        <div>

                            <h3 className="text-3xl font-bold text-white">
                                {profile.years_of_experience}+
                            </h3>

                            <p className="text-gray-400 text-sm mt-1">
                                Years of Experience
                            </p>

                        </div>

                    </div>

                    {/* Availability */}
                    <div className="bg-gray-950 border border-gray-800 rounded-2xl p-7 flex items-center gap-5">

                        <div className="w-14 h-14 rounded-xl bg-green-500/10 flex items-center justify-center">

                            <CheckCircle
                                size={27}
                                className="text-green-400"
                            />

                        </div>

                        <div>

                            <h3 className="text-xl font-bold text-white">
                                {profile.is_available
                                    ? 'Available'
                                    : 'Unavailable'}
                            </h3>

                            <p className="text-gray-400 text-sm mt-1">
                                Work Availability
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    )
}

export default About
