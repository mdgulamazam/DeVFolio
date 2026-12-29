
// import { useEffect, useState } from 'react'
// import { Link } from 'react-router-dom'
// import { motion } from 'framer-motion'
// import {
//     Code2,
//     BriefcaseBusiness,
//     ArrowRight,
//     Terminal,
//     Sparkles,
//     CheckCircle2,
//     Database,
//     Globe,
//     Server,
//     Download,
//     MapPin,
//     Layers3,
//     ChevronDown,
// } from 'lucide-react'
// import api from '../services/api'

// const Home = () => {
//     const [profile, setProfile] = useState(null)
//     const [loading, setLoading] = useState(true)

//     useEffect(() => {
//         const fetchProfile = async () => {
//             try {
//                 const response = await api.get('/portfolio/profile/')
//                 setProfile(response.data)
//             } catch (error) {
//                 console.error('Profile loading error:', error)
//             } finally {
//                 setLoading(false)
//             }
//         }

//         fetchProfile()
//     }, [])

//     const name = profile?.full_name || 'Full Stack Developer'
//     const headline = profile?.headline || 'Full Stack Web Developer'

//     const bio = profile?.bio ||
//         'I build modern, responsive and user-friendly web applications using Python, Django, React and PostgreSQL.'

//     const shortBio = bio.length > 230
//         ? `${bio.slice(0, 230).trim()}...`
//         : bio

//     const skills = ['Python', 'Django', 'React', 'DRF', 'PostgreSQL']

//     return (
//         <section className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-[#090d18] text-white">

//             {/* Background Effects */}
//             <div className="absolute inset-0 pointer-events-none">
//                 <div className="absolute top-[-150px] left-[-100px] w-[450px] h-[450px] rounded-full bg-orange-500/10 blur-[150px]" />
//                 <div className="absolute bottom-[-150px] right-[-100px] w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[160px]" />
//                 <div className="absolute inset-0 opacity-[0.035] bg-[linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] bg-[size:50px_50px]" />
//             </div>

//             <div className="relative max-w-7xl mx-auto px-6 py-16 lg:py-24">

//                 <div className="grid lg:grid-cols-2 gap-16 xl:gap-20 items-center">

//                     {/* LEFT SIDE */}
//                     <motion.div
//                         initial={{ opacity: 0, x: -40 }}
//                         animate={{ opacity: 1, x: 0 }}
//                         transition={{ duration: 0.8 }}
//                         className="relative z-10"
//                     >

//                         {/* Welcome Badge */}
//                         <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-400/20 bg-orange-500/10 text-orange-300 text-sm font-medium shadow-lg shadow-orange-500/5">
//                             <Sparkles size={16} />
//                             <span>Welcome to my digital space</span>
//                             <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse ml-1" />
//                         </div>

//                         <p className="text-gray-400 text-lg mt-9 mb-3">
//                             Hello, I'm
//                         </p>

//                         {/* Animated Colorful Name */}
//                         <h1 className="text-5xl sm:text-6xl xl:text-7xl font-black tracking-tight leading-[1.12]">
//                             <span className="block relative pb-3">
//                                 <span className="animated-wave-text">
//                                     {loading ? 'Loading...' : name}
//                                 </span>
//                             </span>
//                         </h1>

//                         {/* Animated Colorful Profession */}
//                         <h2 className="text-3xl sm:text-4xl xl:text-[42px] font-bold mt-5 leading-tight">
//                             <span className="animated-wave-text">
//                                 {headline}
//                             </span>
//                             <span className="text-orange-500">.</span>
//                         </h2>

//                         <div className="flex items-center gap-3 mt-6">
//                             <div className="w-16 h-1 rounded-full bg-orange-500" />
//                             <div className="w-8 h-1 rounded-full bg-orange-500/40" />
//                             <div className="w-3 h-1 rounded-full bg-orange-500/20" />
//                         </div>

//                         {/* Bio */}
//                         <p className="text-gray-400 text-base sm:text-lg leading-8 mt-7 max-w-xl">
//                             {shortBio}
//                         </p>

//                         {/* Location */}
//                         {profile?.location && (
//                             <div className="flex items-center gap-2 text-gray-400 text-sm mt-5">
//                                 <MapPin size={16} className="text-orange-400" />
//                                 {profile.location}
//                             </div>
//                         )}

//                         {/* Availability */}
//                         {profile?.is_available && (
//                             <div className="inline-flex items-center gap-2 mt-5 px-3 py-2 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm">
//                                 <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
//                                 Available for opportunities
//                             </div>
//                         )}

//                         {/* Buttons */}
//                         <div className="flex flex-wrap gap-4 mt-9">

//                             <Link
//                                 to="/projects"
//                                 className="group inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold shadow-xl shadow-orange-500/20 hover:shadow-orange-500/40 hover:-translate-y-1 transition-all duration-300"
//                             >
//                                 Explore My Work
//                                 <ArrowRight size={19} className="group-hover:translate-x-1 transition-transform" />
//                             </Link>

//                             <Link
//                                 to="/contact"
//                                 className="group inline-flex items-center gap-3 px-7 py-4 rounded-xl border border-gray-700 bg-white/[0.03] hover:border-orange-500/60 hover:bg-orange-500/10 font-semibold transition-all duration-300"
//                             >
//                                 Let's Talk
//                                 <BriefcaseBusiness size={18} className="text-orange-400 group-hover:scale-110 transition-transform" />
//                             </Link>

//                             {profile?.resume && (
//                                 <a
//                                     href={profile.resume}
//                                     target="_blank"
//                                     rel="noreferrer"
//                                     className="inline-flex items-center gap-2 px-5 py-4 rounded-xl border border-gray-700 text-gray-300 hover:text-orange-400 hover:border-orange-500/50 transition-all"
//                                 >
//                                     <Download size={18} />
//                                     Resume
//                                 </a>
//                             )}
//                         </div>

//                         {/* Social Links */}
//                         <div className="flex items-center gap-4 mt-9">
//                             <span className="text-gray-500 text-sm">Connect with me</span>

//                             {profile?.github_url && (
//                                 <a
//                                     href={profile.github_url}
//                                     target="_blank"
//                                     rel="noreferrer"
//                                     aria-label="GitHub"
//                                     className="p-3 rounded-xl border border-gray-800 bg-white/[0.03] text-gray-400 hover:text-orange-400 hover:border-orange-500/50 transition-all"
//                                 >
//                                     <Code2 size={20} />
//                                 </a>
//                             )}

//                             {profile?.linkedin_url && (
//                                 <a
//                                     href={profile.linkedin_url}
//                                     target="_blank"
//                                     rel="noreferrer"
//                                     aria-label="LinkedIn"
//                                     className="p-3 rounded-xl border border-gray-800 bg-white/[0.03] text-gray-400 hover:text-orange-400 hover:border-orange-500/50 transition-all"
//                                 >
//                                     <BriefcaseBusiness size={20} />
//                                 </a>
//                             )}

//                             {profile?.website_url && (
//                                 <a
//                                     href={profile.website_url}
//                                     target="_blank"
//                                     rel="noreferrer"
//                                     aria-label="Website"
//                                     className="p-3 rounded-xl border border-gray-800 bg-white/[0.03] text-gray-400 hover:text-orange-400 hover:border-orange-500/50 transition-all"
//                                 >
//                                     <Globe size={20} />
//                                 </a>
//                             )}
//                         </div>
//                     </motion.div>

//                     {/* RIGHT SIDE - DEVELOPER CARD */}
//                     <motion.div
//                         initial={{ opacity: 0, y: 40, scale: 0.96 }}
//                         animate={{ opacity: 1, y: 0, scale: 1 }}
//                         transition={{ duration: 0.9, delay: 0.2 }}
//                         className="relative max-w-xl w-full mx-auto"
//                     >

//                         {/* Decorative Glow */}
//                         <div className="absolute -inset-4 bg-gradient-to-br from-orange-500/20 via-transparent to-blue-500/20 rounded-[35px] blur-2xl" />

//                         <div className="relative rounded-3xl border border-white/10 bg-[#111827]/90 backdrop-blur-xl shadow-2xl overflow-hidden">

//                             {/* Card Header */}
//                             <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-white/[0.025]">

//                                 <div className="flex items-center gap-2">
//                                     <span className="w-3 h-3 rounded-full bg-red-500" />
//                                     <span className="w-3 h-3 rounded-full bg-yellow-400" />
//                                     <span className="w-3 h-3 rounded-full bg-green-500" />
//                                 </div>

//                                 <div className="flex items-center gap-2 text-gray-400 text-xs sm:text-sm font-mono">
//                                     <Terminal size={15} className="text-orange-400" />
//                                     developer@devfolio
//                                 </div>

//                                 <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center">
//                                     <Code2 size={17} className="text-orange-400" />
//                                 </div>
//                             </div>

//                             {/* Terminal Body */}
//                             <div className="p-6 sm:p-8 font-mono text-sm space-y-7">

//                                 <div>
//                                     <p className="text-green-400 mb-3">$ whoami</p>
//                                     <p className="text-white text-lg font-bold pl-4">
//                                         {loading ? 'Loading...' : name}
//                                     </p>
//                                     <p className="text-gray-500 text-xs pl-4 mt-2">
//                                         Software Developer
//                                     </p>
//                                 </div>

//                                 <div>
//                                     <p className="text-green-400 mb-3">$ profession</p>
//                                     <p className="text-orange-300 pl-4">
//                                         {headline}
//                                     </p>
//                                 </div>

//                                 <div>
//                                     <p className="text-green-400 mb-4">$ tech-stack --list</p>

//                                     <div className="space-y-4 pl-4">
//                                         <div className="flex items-start gap-3">
//                                             <Globe size={17} className="text-orange-400 mt-0.5 shrink-0" />
//                                             <div>
//                                                 <p className="text-orange-400 text-xs mb-1">FRONTEND</p>
//                                                 <p className="text-gray-300">React · JavaScript · Tailwind CSS</p>
//                                             </div>
//                                         </div>

//                                         <div className="flex items-start gap-3">
//                                             <Server size={17} className="text-orange-400 mt-0.5 shrink-0" />
//                                             <div>
//                                                 <p className="text-orange-400 text-xs mb-1">BACKEND</p>
//                                                 <p className="text-gray-300">Python · Django · DRF</p>
//                                             </div>
//                                         </div>

//                                         <div className="flex items-start gap-3">
//                                             <Database size={17} className="text-orange-400 mt-0.5 shrink-0" />
//                                             <div>
//                                                 <p className="text-orange-400 text-xs mb-1">DATABASE</p>
//                                                 <p className="text-gray-300">PostgreSQL · SQLite</p>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>

//                                 <div className="rounded-xl border border-green-500/20 bg-green-500/[0.06] p-4">
//                                     <div className="flex items-center gap-2 text-green-400">
//                                         <CheckCircle2 size={17} />
//                                         <span className="font-semibold">System Status</span>
//                                     </div>
//                                     <p className="text-gray-300 text-xs mt-2 pl-6">
//                                         Ready to build something great!
//                                     </p>
//                                 </div>

//                                 <p className="text-orange-400 animate-pulse">
//                                     $ <span className="text-white">_</span>
//                                 </p>
//                             </div>

//                             {/* Card Footer */}
//                             <div className="flex items-center justify-between px-6 py-4 border-t border-white/10 bg-white/[0.025]">
//                                 <span className="text-gray-500 text-xs">DeVFolio Terminal v1.0</span>
//                                 <span className="flex items-center gap-2 text-green-400 text-xs">
//                                     <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
//                                     ONLINE
//                                 </span>
//                             </div>
//                         </div>

//                         {/* Floating Tech Badge */}
//                         <motion.div
//                             animate={{ y: [0, -10, 0] }}
//                             transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
//                             className="absolute -left-5 top-16 hidden sm:flex items-center gap-2 px-4 py-3 rounded-xl border border-orange-500/20 bg-[#151b29] shadow-xl"
//                         >
//                             <Code2 size={19} className="text-orange-400" />
//                             <span className="text-sm font-semibold text-gray-200">Clean Code</span>
//                         </motion.div>

//                         <motion.div
//                             animate={{ y: [0, 10, 0] }}
//                             transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
//                             className="absolute -right-5 bottom-20 hidden sm:flex items-center gap-2 px-4 py-3 rounded-xl border border-blue-500/20 bg-[#151b29] shadow-xl"
//                         >
//                             <Layers3 size={19} className="text-blue-400" />
//                             <span className="text-sm font-semibold text-gray-200">Full Stack</span>
//                         </motion.div>

//                     </motion.div>
//                 </div>

//                 {/* Bottom Tech Stack Strip */}
//                 <motion.div
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: 0.7, duration: 0.7 }}
//                     className="mt-20 pt-8 border-t border-white/10"
//                 >
//                     <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
//                         <div>
//                             <p className="text-gray-500 text-xs uppercase tracking-[0.25em] font-semibold">
//                                 Technologies I work with
//                             </p>
//                         </div>

//                         <div className="flex flex-wrap justify-center gap-3">
//                             {skills.map((skill) => (
//                                 <span
//                                     key={skill}
//                                     className="px-4 py-2 rounded-lg border border-gray-700 bg-white/[0.03] text-gray-300 text-sm hover:border-orange-500/50 hover:text-orange-400 transition-all duration-300"
//                                 >
//                                     {skill}
//                                 </span>
//                             ))}
//                         </div>
//                     </div>
//                 </motion.div>

//                 {/* Scroll Indicator */}
//                 <div className="flex justify-center mt-10">
//                     <Link
//                         to="/about"
//                         className="flex items-center gap-2 text-gray-500 hover:text-orange-400 text-sm transition-colors"
//                     >
//                         Discover more
//                         <ChevronDown size={16} className="animate-bounce" />
//                     </Link>
//                 </div>

//             </div>
//         </section>
//     )
// }

// export default Home




import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
    Code2,
    BriefcaseBusiness,
    ArrowRight,
    Terminal,
    Sparkles,
    CheckCircle2,
    Database,
    Globe,
    Server,
    Download,
    MapPin,
    Layers3,
    ChevronDown,
} from 'lucide-react'

import api from '../services/api'

const Home = () => {
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const [avatarError, setAvatarError] = useState(false)

    // Fetch Profile Information
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get('/portfolio/profile/')
                setProfile(response.data)
            } catch (error) {
                console.error('Profile loading error:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchProfile()
    }, [])

    // Dynamic Profile Information
    const name = profile?.full_name || 'Full Stack Developer'
    const headline = profile?.headline || 'Full Stack Web Developer'

    const bio = profile?.bio ||
        'I build modern, responsive and user-friendly web applications using Python, Django, React and PostgreSQL.'

    const shortBio = bio.length > 230
        ? `${bio.slice(0, 230).trim()}...`
        : bio

    // Avatar URL
    const avatarUrl = profile?.avatar
        ? profile.avatar.startsWith('http')
            ? profile.avatar
            : `${import.meta.env.VITE_API_URL}${profile.avatar}`
        : null

    // Resume URL
    const resumeUrl = profile?.resume
        ? profile.resume.startsWith('http')
            ? profile.resume
            : `${import.meta.env.VITE_API_URL}${profile.resume}`
        : null

    const skills = [
        'Python',
        'Django',
        'React',
        'DRF',
        'PostgreSQL',
    ]

    return (
        <section className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-[#090d18] text-white">

            {/* Background Effects */}
            <div className="absolute inset-0 pointer-events-none">

                <div className="absolute top-[-150px] left-[-100px] w-[450px] h-[450px] rounded-full bg-orange-500/10 blur-[150px]" />

                <div className="absolute bottom-[-150px] right-[-100px] w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[160px]" />

                <div className="absolute inset-0 opacity-[0.035] bg-[linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] bg-[size:50px_50px]" />

            </div>

            <div className="relative max-w-7xl mx-auto px-6 py-16 lg:py-24">

                <div className="grid lg:grid-cols-2 gap-16 xl:gap-20 items-center">

                    {/* LEFT SIDE */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="relative z-10"
                    >

                        {/* Profile Picture */}
                        {avatarUrl && !avatarError && (

                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.7 }}
                                className="mb-8"
                            >

                                <div className="relative w-36 h-36 sm:w-40 sm:h-40 rounded-full p-1 bg-gradient-to-br from-orange-400 via-amber-500 to-pink-500 shadow-xl shadow-orange-500/30">

                                    <div className="w-full h-full rounded-full overflow-hidden border-4 border-[#090d18] bg-[#111827]">

                                        <img
                                            src={avatarUrl}
                                            alt={name}
                                            onError={() => setAvatarError(true)}
                                            className="w-full h-full object-cover"
                                        />

                                    </div>

                                    {/* Online Indicator */}
                                    <span className="absolute bottom-2 right-2 w-5 h-5 rounded-full bg-green-400 border-4 border-[#090d18]" />

                                </div>

                            </motion.div>

                        )}

                        {/* Welcome Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-400/20 bg-orange-500/10 text-orange-300 text-sm font-medium shadow-lg shadow-orange-500/5">

                            <Sparkles size={16} />

                            <span>
                                Welcome to my digital space
                            </span>

                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse ml-1" />

                        </div>

                        <p className="text-gray-400 text-lg mt-9 mb-3">
                            Hello, I'm
                        </p>

                        {/* Animated Colorful Name */}
                        <h1 className="text-5xl sm:text-6xl xl:text-7xl font-black tracking-tight leading-[1.12]">

                            <span className="block relative pb-3">

                                <span className="animated-wave-text">
                                    {loading ? 'Loading...' : name}
                                </span>

                            </span>

                        </h1>

                        {/* Animated Colorful Profession */}
                        <h2 className="text-3xl sm:text-4xl xl:text-[42px] font-bold mt-5 leading-tight">

                            <span className="animated-wave-text">
                                {headline}
                            </span>

                            <span className="text-orange-500">
                                .
                            </span>

                        </h2>

                        <div className="flex items-center gap-3 mt-6">

                            <div className="w-16 h-1 rounded-full bg-orange-500" />

                            <div className="w-8 h-1 rounded-full bg-orange-500/40" />

                            <div className="w-3 h-1 rounded-full bg-orange-500/20" />

                        </div>

                        {/* Bio */}
                        <p className="text-gray-400 text-base sm:text-lg leading-8 mt-7 max-w-xl">
                            {shortBio}
                        </p>

                        {/* Location */}
                        {profile?.location && (

                            <div className="flex items-center gap-2 text-gray-400 text-sm mt-5">

                                <MapPin
                                    size={16}
                                    className="text-orange-400"
                                />

                                {profile.location}

                            </div>

                        )}

                        {/* Availability */}
                        {profile?.is_available && (

                            <div className="inline-flex items-center gap-2 mt-5 px-3 py-2 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm">

                                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />

                                Available for opportunities

                            </div>

                        )}

                        {/* Buttons */}
                        <div className="flex flex-wrap gap-4 mt-9">

                            <Link
                                to="/projects"
                                className="group inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold shadow-xl shadow-orange-500/20 hover:shadow-orange-500/40 hover:-translate-y-1 transition-all duration-300"
                            >

                                Explore My Work

                                <ArrowRight
                                    size={19}
                                    className="group-hover:translate-x-1 transition-transform"
                                />

                            </Link>

                            <Link
                                to="/contact"
                                className="group inline-flex items-center gap-3 px-7 py-4 rounded-xl border border-gray-700 bg-white/[0.03] hover:border-orange-500/60 hover:bg-orange-500/10 font-semibold transition-all duration-300"
                            >

                                Let's Talk

                                <BriefcaseBusiness
                                    size={18}
                                    className="text-orange-400 group-hover:scale-110 transition-transform"
                                />

                            </Link>

                            {resumeUrl && (

                                <a
                                    href={resumeUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 px-5 py-4 rounded-xl border border-gray-700 text-gray-300 hover:text-orange-400 hover:border-orange-500/50 transition-all"
                                >

                                    <Download size={18} />

                                    Resume

                                </a>

                            )}

                        </div>

                        {/* Social Links */}
                        <div className="flex items-center gap-4 mt-9">

                            <span className="text-gray-500 text-sm">
                                Connect with me
                            </span>

                            {profile?.github_url && (

                                <a
                                    href={profile.github_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="GitHub"
                                    className="p-3 rounded-xl border border-gray-800 bg-white/[0.03] text-gray-400 hover:text-orange-400 hover:border-orange-500/50 transition-all"
                                >
                                    <Code2 size={20} />
                                </a>

                            )}

                            {profile?.linkedin_url && (

                                <a
                                    href={profile.linkedin_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="LinkedIn"
                                    className="p-3 rounded-xl border border-gray-800 bg-white/[0.03] text-gray-400 hover:text-orange-400 hover:border-orange-500/50 transition-all"
                                >
                                    <BriefcaseBusiness size={20} />
                                </a>

                            )}

                            {profile?.website_url && (

                                <a
                                    href={profile.website_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="Website"
                                    className="p-3 rounded-xl border border-gray-800 bg-white/[0.03] text-gray-400 hover:text-orange-400 hover:border-orange-500/50 transition-all"
                                >
                                    <Globe size={20} />
                                </a>

                            )}

                        </div>

                    </motion.div>

                    {/* RIGHT SIDE - DEVELOPER TERMINAL CARD */}
                    <motion.div
                        initial={{ opacity: 0, y: 40, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.9, delay: 0.2 }}
                        className="relative max-w-xl w-full mx-auto"
                    >

                        {/* Decorative Glow */}
                        <div className="absolute -inset-4 bg-gradient-to-br from-orange-500/20 via-transparent to-blue-500/20 rounded-[35px] blur-2xl" />

                        <div className="relative rounded-3xl border border-white/10 bg-[#111827]/90 backdrop-blur-xl shadow-2xl overflow-hidden">

                            {/* Card Header */}
                            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-white/[0.025]">

                                <div className="flex items-center gap-2">

                                    <span className="w-3 h-3 rounded-full bg-red-500" />

                                    <span className="w-3 h-3 rounded-full bg-yellow-400" />

                                    <span className="w-3 h-3 rounded-full bg-green-500" />

                                </div>

                                <div className="flex items-center gap-2 text-gray-400 text-xs sm:text-sm font-mono">

                                    <Terminal
                                        size={15}
                                        className="text-orange-400"
                                    />

                                    developer@devfolio

                                </div>

                                <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center">

                                    <Code2
                                        size={17}
                                        className="text-orange-400"
                                    />

                                </div>

                            </div>

                            {/* Terminal Body */}
                            <div className="p-6 sm:p-8 font-mono text-sm space-y-7">

                                <div>

                                    <p className="text-green-400 mb-3">
                                        $ whoami
                                    </p>

                                    <p className="text-white text-lg font-bold pl-4">
                                        {loading ? 'Loading...' : name}
                                    </p>

                                    <p className="text-gray-500 text-xs pl-4 mt-2">
                                        Software Developer
                                    </p>

                                </div>

                                <div>

                                    <p className="text-green-400 mb-3">
                                        $ profession
                                    </p>

                                    <p className="text-orange-300 pl-4">
                                        {headline}
                                    </p>

                                </div>

                                <div>

                                    <p className="text-green-400 mb-4">
                                        $ tech-stack --list
                                    </p>

                                    <div className="space-y-4 pl-4">

                                        <div className="flex items-start gap-3">

                                            <Globe
                                                size={17}
                                                className="text-orange-400 mt-0.5 shrink-0"
                                            />

                                            <div>

                                                <p className="text-orange-400 text-xs mb-1">
                                                    FRONTEND
                                                </p>

                                                <p className="text-gray-300">
                                                    React · JavaScript · Tailwind CSS
                                                </p>

                                            </div>

                                        </div>

                                        <div className="flex items-start gap-3">

                                            <Server
                                                size={17}
                                                className="text-orange-400 mt-0.5 shrink-0"
                                            />

                                            <div>

                                                <p className="text-orange-400 text-xs mb-1">
                                                    BACKEND
                                                </p>

                                                <p className="text-gray-300">
                                                    Python · Django · DRF
                                                </p>

                                            </div>

                                        </div>

                                        <div className="flex items-start gap-3">

                                            <Database
                                                size={17}
                                                className="text-orange-400 mt-0.5 shrink-0"
                                            />

                                            <div>

                                                <p className="text-orange-400 text-xs mb-1">
                                                    DATABASE
                                                </p>

                                                <p className="text-gray-300">
                                                    PostgreSQL · SQLite
                                                </p>

                                            </div>

                                        </div>

                                    </div>

                                </div>

                                {/* System Status */}
                                <div className="rounded-xl border border-green-500/20 bg-green-500/[0.06] p-4">

                                    <div className="flex items-center gap-2 text-green-400">

                                        <CheckCircle2 size={17} />

                                        <span className="font-semibold">
                                            System Status
                                        </span>

                                    </div>

                                    <p className="text-gray-300 text-xs mt-2 pl-6">
                                        Ready to build something great!
                                    </p>

                                </div>

                                <p className="text-orange-400 animate-pulse">
                                    $ <span className="text-white">_</span>
                                </p>

                            </div>

                            {/* Card Footer */}
                            <div className="flex items-center justify-between px-6 py-4 border-t border-white/10 bg-white/[0.025]">

                                <span className="text-gray-500 text-xs">
                                    DeVFolio Terminal v1.0
                                </span>

                                <span className="flex items-center gap-2 text-green-400 text-xs">

                                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />

                                    ONLINE

                                </span>

                            </div>

                        </div>

                        {/* Floating Tech Badge */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                            className="absolute -left-5 top-16 hidden sm:flex items-center gap-2 px-4 py-3 rounded-xl border border-orange-500/20 bg-[#151b29] shadow-xl"
                        >

                            <Code2
                                size={19}
                                className="text-orange-400"
                            />

                            <span className="text-sm font-semibold text-gray-200">
                                Clean Code
                            </span>

                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 10, 0] }}
                            transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                            className="absolute -right-5 bottom-20 hidden sm:flex items-center gap-2 px-4 py-3 rounded-xl border border-blue-500/20 bg-[#151b29] shadow-xl"
                        >

                            <Layers3
                                size={19}
                                className="text-blue-400"
                            />

                            <span className="text-sm font-semibold text-gray-200">
                                Full Stack
                            </span>

                        </motion.div>

                    </motion.div>

                </div>

                {/* Bottom Tech Stack Strip */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        delay: 0.7,
                        duration: 0.7,
                    }}
                    className="mt-20 pt-8 border-t border-white/10"
                >

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-6">

                        <div>

                            <p className="text-gray-500 text-xs uppercase tracking-[0.25em] font-semibold">
                                Technologies I work with
                            </p>

                        </div>

                        <div className="flex flex-wrap justify-center gap-3">

                            {skills.map((skill) => (

                                <span
                                    key={skill}
                                    className="px-4 py-2 rounded-lg border border-gray-700 bg-white/[0.03] text-gray-300 text-sm hover:border-orange-500/50 hover:text-orange-400 transition-all duration-300"
                                >
                                    {skill}
                                </span>

                            ))}

                        </div>

                    </div>

                </motion.div>

                {/* Scroll Indicator */}
                <div className="flex justify-center mt-10">

                    <Link
                        to="/about"
                        className="flex items-center gap-2 text-gray-500 hover:text-orange-400 text-sm transition-colors"
                    >

                        Discover more

                        <ChevronDown
                            size={16}
                            className="animate-bounce"
                        />

                    </Link>

                </div>

            </div>

        </section>
    )
}

export default Home
