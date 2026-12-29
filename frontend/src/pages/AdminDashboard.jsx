
// import { useEffect, useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import {
//     LayoutDashboard,
//     FolderKanban,
//     Code2,
//     BookOpen,
//     Mail,
//     LogOut,
//     RefreshCw,
//     ShieldCheck,
//     BriefcaseBusiness,
//     GraduationCap,
//     MessageSquare,
//     CheckCircle,
//     UserRound,
//     Save,
//     Camera,
//     FileText,
//     Plus,
//     Pencil,
//     Trash2,
//     X,
//     ExternalLink,
//     ImagePlus,
// } from 'lucide-react'
// import BlogManagement from '../components/BlogManagement'
// import CategoryTagManagement from '../components/CategoryTagManagement'
// import CommentManagement from '../components/CommentManagement'
// import ContactMessageManagement from '../components/ContactMessageManagement'

// import api from '../services/api'

// const AdminDashboard = () => {
//     const navigate = useNavigate()

//     const [dashboard, setDashboard] = useState(null)
//     const [loading, setLoading] = useState(true)
//     const [error, setError] = useState('')
//     const [activeSection, setActiveSection] = useState('dashboard')

//     // Profile States
//     const [profile, setProfile] = useState(null)
//     const [profileLoading, setProfileLoading] = useState(true)
//     const [profileSaving, setProfileSaving] = useState(false)
//     const [profileError, setProfileError] = useState('')
//     const [profileSuccess, setProfileSuccess] = useState('')
//     const [avatarFile, setAvatarFile] = useState(null)
//     const [resumeFile, setResumeFile] = useState(null)

//     // Project States
//     const [projects, setProjects] = useState([])
//     const [skills, setSkills] = useState([])
//     const [projectLoading, setProjectLoading] = useState(true)
//     const [projectSaving, setProjectSaving] = useState(false)
//     const [projectError, setProjectError] = useState('')
//     const [projectSuccess, setProjectSuccess] = useState('')
//     const [showProjectForm, setShowProjectForm] = useState(false)
//     const [editingProject, setEditingProject] = useState(null)
//     const [projectImage, setProjectImage] = useState(null)

//     const initialProjectForm = {
//         title: '',
//         description: '',
//         technologies: [],
//         github_url: '',
//         live_url: '',
//         is_featured: false,
//         display_order: 0,
//     }

//     const [projectForm, setProjectForm] = useState(initialProjectForm)

//     const user = JSON.parse(
//         localStorage.getItem('admin_user') || '{}'
//     )

//     const getToken = () => localStorage.getItem('access_token')

//     // Handle Unauthorized Access
//     const handleUnauthorized = () => {
//         localStorage.removeItem('access_token')
//         localStorage.removeItem('refresh_token')
//         localStorage.removeItem('admin_user')
//         navigate('/admin/login')
//     }

//     // Common Authorization Headers
//     const getAuthHeaders = () => ({
//         Authorization: `Bearer ${getToken()}`,
//     })

//     // Fetch Dashboard Statistics
//     const fetchDashboard = async () => {
//         setLoading(true)
//         setError('')

//         try {
//             const token = getToken()

//             if (!token) {
//                 navigate('/admin/login')
//                 return
//             }

//             const response = await api.get('/dashboard/', {
//                 headers: getAuthHeaders(),
//             })

//             setDashboard(response.data)

//         } catch (error) {
//             if (error.response?.status === 401) {
//                 handleUnauthorized()
//                 return
//             }

//             if (error.response?.status === 403) {
//                 setError('You do not have permission to access this dashboard.')
//             } else {
//                 setError('Unable to load dashboard statistics.')
//             }

//         } finally {
//             setLoading(false)
//         }
//     }

//     // Fetch Profile Information
//     const fetchProfile = async () => {
//         setProfileLoading(true)
//         setProfileError('')

//         try {
//             const token = getToken()

//             if (!token) {
//                 navigate('/admin/login')
//                 return
//             }

//             const response = await api.get('/portfolio/profile/', {
//                 headers: getAuthHeaders(),
//             })

//             setProfile(response.data)

//         } catch (error) {
//             if (error.response?.status === 401) {
//                 handleUnauthorized()
//                 return
//             }

//             if (error.response?.status === 404) {
//                 setProfileError(
//                     'Profile not found. Please create a profile first.'
//                 )
//             } else {
//                 setProfileError('Unable to load profile information.')
//             }

//         } finally {
//             setProfileLoading(false)
//         }
//     }

//     // Fetch Projects
//     const fetchProjects = async () => {
//         setProjectLoading(true)
//         setProjectError('')

//         try {
//             const response = await api.get('/portfolio/projects/', {
//                 headers: getAuthHeaders(),
//             })

//             setProjects(response.data)

//         } catch (error) {
//             if (error.response?.status === 401) {
//                 handleUnauthorized()
//                 return
//             }

//             setProjectError('Unable to load projects.')
//         } finally {
//             setProjectLoading(false)
//         }
//     }

//     // Fetch Skills for Project Technologies
//     const fetchSkills = async () => {
//         try {
//             const response = await api.get('/portfolio/skills/', {
//                 headers: getAuthHeaders(),
//             })

//             setSkills(response.data)

//         } catch (error) {
//             if (error.response?.status === 401) {
//                 handleUnauthorized()
//                 return
//             }

//             console.error('Unable to load skills:', error)
//         }
//     }

//     useEffect(() => {
//         fetchDashboard()
//         fetchProfile()
//         fetchProjects()
//         fetchSkills()
//     }, [])

//     // Handle Profile Input Changes
//     const handleProfileChange = (event) => {
//         const { name, value, type, checked } = event.target

//         setProfile((previous) => ({
//             ...previous,
//             [name]: type === 'checkbox' ? checked : value,
//         }))
//     }

//     // Handle Profile Update
//     const handleProfileSubmit = async (event) => {
//         event.preventDefault()

//         setProfileSaving(true)
//         setProfileError('')
//         setProfileSuccess('')

//         try {
//             const formData = new FormData()

//             const fields = [
//                 'full_name',
//                 'headline',
//                 'bio',
//                 'email',
//                 'phone',
//                 'location',
//                 'github_url',
//                 'linkedin_url',
//                 'website_url',
//                 'years_of_experience',
//                 'is_available',
//             ]

//             fields.forEach((field) => {
//                 formData.append(field, profile[field] ?? '')
//             })

//             if (avatarFile) {
//                 formData.append('avatar', avatarFile)
//             }

//             if (resumeFile) {
//                 formData.append('resume', resumeFile)
//             }

//             const response = await api.patch(
//                 '/portfolio/profile/',
//                 formData,
//                 {
//                     headers: getAuthHeaders(),
//                 }
//             )

//             setProfile(response.data)
//             setAvatarFile(null)
//             setResumeFile(null)
//             setProfileSuccess('Profile updated successfully!')

//             event.target.reset()

//         } catch (error) {
//             if (error.response?.status === 401) {
//                 handleUnauthorized()
//                 return
//             }

//             const responseData = error.response?.data

//             if (responseData && typeof responseData === 'object') {
//                 const messages = Object.entries(responseData)
//                     .map(([field, messages]) => {
//                         const detail = Array.isArray(messages)
//                             ? messages.join(', ')
//                             : String(messages)

//                         return `${field}: ${detail}`
//                     })
//                     .join(' | ')

//                 setProfileError(
//                     messages || 'Unable to update profile.'
//                 )
//             } else {
//                 setProfileError('Unable to update profile. Please try again.')
//             }

//         } finally {
//             setProfileSaving(false)
//         }
//     }

//     // Project Form Input Changes
//     const handleProjectChange = (event) => {
//         const { name, value, type, checked } = event.target

//         setProjectForm((previous) => ({
//             ...previous,
//             [name]: type === 'checkbox' ? checked : value,
//         }))
//     }

//     // Technology Selection
//     const handleTechnologyChange = (event) => {
//         const selectedTechnologies = Array.from(
//             event.target.selectedOptions,
//             (option) => Number(option.value)
//         )

//         setProjectForm((previous) => ({
//             ...previous,
//             technologies: selectedTechnologies,
//         }))
//     }

//     // Open Add Project Form
//     const handleAddProject = () => {
//         setEditingProject(null)
//         setProjectForm(initialProjectForm)
//         setProjectImage(null)
//         setProjectError('')
//         setProjectSuccess('')
//         setShowProjectForm(true)
//     }

//     // Open Edit Project Form
//     const handleEditProject = (project) => {
//         setEditingProject(project)

//         setProjectForm({
//             title: project.title || '',
//             description: project.description || '',
//             technologies: project.technologies || [],
//             github_url: project.github_url || '',
//             live_url: project.live_url || '',
//             is_featured: Boolean(project.is_featured),
//             display_order: project.display_order ?? 0,
//         })

//         setProjectImage(null)
//         setProjectError('')
//         setProjectSuccess('')
//         setShowProjectForm(true)

//         window.scrollTo({
//             top: document.body.scrollHeight,
//             behavior: 'smooth',
//         })
//     }

//     // Close Project Form
//     const handleCloseProjectForm = () => {
//         setShowProjectForm(false)
//         setEditingProject(null)
//         setProjectForm(initialProjectForm)
//         setProjectImage(null)
//         setProjectError('')
//     }

//     // Add or Update Project
//     const handleProjectSubmit = async (event) => {
//         event.preventDefault()

//         setProjectSaving(true)
//         setProjectError('')
//         setProjectSuccess('')

//         try {
//             const formData = new FormData()

//             formData.append('title', projectForm.title)
//             formData.append('description', projectForm.description)
//             formData.append('github_url', projectForm.github_url)
//             formData.append('live_url', projectForm.live_url)
//             formData.append('is_featured', projectForm.is_featured)
//             formData.append('display_order', projectForm.display_order)

//             projectForm.technologies.forEach((technologyId) => {
//                 formData.append('technologies', technologyId)
//             })

//             if (projectImage) {
//                 formData.append('image', projectImage)
//             }

//             let response

//             if (editingProject) {
//                 response = await api.patch(
//                     `/portfolio/projects/${editingProject.id}/`,
//                     formData,
//                     {
//                         headers: getAuthHeaders(),
//                     }
//                 )

//                 setProjectSuccess('Project updated successfully!')

//             } else {
//                 response = await api.post(
//                     '/portfolio/projects/',
//                     formData,
//                     {
//                         headers: getAuthHeaders(),
//                     }
//                 )

//                 setProjectSuccess('Project created successfully!')
//             }

//             await fetchProjects()
//             await fetchDashboard()

//             setProjectForm(initialProjectForm)
//             setProjectImage(null)
//             setEditingProject(null)
//             setShowProjectForm(false)

//         } catch (error) {
//             if (error.response?.status === 401) {
//                 handleUnauthorized()
//                 return
//             }

//             const responseData = error.response?.data

//             if (responseData && typeof responseData === 'object') {
//                 const messages = Object.entries(responseData)
//                     .map(([field, messages]) => {
//                         const detail = Array.isArray(messages)
//                             ? messages.join(', ')
//                             : String(messages)

//                         return `${field}: ${detail}`
//                     })
//                     .join(' | ')

//                 setProjectError(
//                     messages || 'Unable to save project.'
//                 )
//             } else {
//                 setProjectError('Unable to save project. Please try again.')
//             }

//         } finally {
//             setProjectSaving(false)
//         }
//     }

//     // Delete Project
//     const handleDeleteProject = async (projectId) => {
//         const confirmed = window.confirm(
//             'Are you sure you want to delete this project?'
//         )

//         if (!confirmed) return

//         setProjectError('')
//         setProjectSuccess('')

//         try {
//             await api.delete(
//                 `/portfolio/projects/${projectId}/`,
//                 {
//                     headers: getAuthHeaders(),
//                 }
//             )

//             setProjectSuccess('Project deleted successfully!')

//             await fetchProjects()
//             await fetchDashboard()

//         } catch (error) {
//             if (error.response?.status === 401) {
//                 handleUnauthorized()
//                 return
//             }

//             setProjectError(
//                 error.response?.data?.message ||
//                 'Unable to delete project.'
//             )
//         }
//     }

//     // Logout
//     const handleLogout = async () => {
//         try {
//             const refresh = localStorage.getItem('refresh_token')
//             const token = getToken()

//             if (refresh && token) {
//                 await api.post(
//                     '/auth/logout/',
//                     { refresh },
//                     {
//                         headers: getAuthHeaders(),
//                     }
//                 )
//             }

//         } catch (error) {
//             console.error('Logout error:', error)

//         } finally {
//             localStorage.removeItem('access_token')
//             localStorage.removeItem('refresh_token')
//             localStorage.removeItem('admin_user')

//             navigate('/admin/login')
//         }
//     }

//     // Media URL
//     const getMediaUrl = (path) => {
//         if (!path) return ''

//         if (path.startsWith('http')) {
//             return path
//         }

//         return `http://127.0.0.1:8000${path}`
//     }

//     // Statistics
//     const stats = [
//         {
//             title: 'Total Projects',
//             value: dashboard?.portfolio?.total_projects ?? 0,
//             icon: FolderKanban,
//         },
//         {
//             title: 'Total Skills',
//             value: dashboard?.portfolio?.total_skills ?? 0,
//             icon: Code2,
//         },
//         {
//             title: 'Blog Posts',
//             value: dashboard?.blog?.total_posts ?? 0,
//             icon: BookOpen,
//         },
//         {
//             title: 'Total Messages',
//             value: dashboard?.contact?.total_messages ?? 0,
//             icon: Mail,
//         },
//         {
//             title: 'Experiences',
//             value: dashboard?.portfolio?.total_experiences ?? 0,
//             icon: BriefcaseBusiness,
//         },
//         {
//             title: 'Educations',
//             value: dashboard?.portfolio?.total_educations ?? 0,
//             icon: GraduationCap,
//         },
//         {
//             title: 'Total Comments',
//             value: dashboard?.comments?.total_comments ?? 0,
//             icon: MessageSquare,
//         },
//         {
//             title: 'Published Posts',
//             value: dashboard?.blog?.published_posts ?? 0,
//             icon: CheckCircle,
//         },
//     ]

//     return (
//         <div className="min-h-screen bg-[#090d18] text-white">

//             {/* Header */}
//             <header className="border-b border-gray-800 bg-[#111827]">
//                 <div className="max-w-7xl mx-auto px-5 py-5 flex items-center justify-between gap-4">

//                     <div className="flex items-center gap-3">
//                         <div className="w-11 h-11 bg-orange-500/10 rounded-xl flex items-center justify-center">
//                             <LayoutDashboard className="text-orange-500" />
//                         </div>

//                         <div>
//                             <h1 className="text-xl font-bold">
//                                 Admin Dashboard
//                             </h1>

//                             <p className="text-gray-400 text-xs">
//                                 DeVFolio Management
//                             </p>
//                         </div>
//                     </div>

//                     <button
//                         onClick={handleLogout}
//                         className="flex items-center gap-2 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white px-4 py-2 rounded-lg transition cursor-pointer"
//                     >
//                         <LogOut size={17} />
//                         Logout
//                     </button>

//                 </div>
//             </header>

//             {/* Main Content */}
//             <main className="max-w-7xl mx-auto px-5 py-10">


//                 {/* ADMIN NAVIGATION */}
//                 <nav className="sticky top-0 z-40 bg-[#111827] border border-gray-800 rounded-xl p-3 mb-8">
//                     <div className="flex flex-wrap gap-2">

//                         {[
//                             { id: 'dashboard', label: 'Dashboard' },
//                             { id: 'blog', label: 'Blog Management' },
//                             { id: 'category', label: 'Category & Tag' },
//                             { id: 'comments', label: 'Comment Moderation' },
//                             { id: 'contact', label: 'Contact Messages' },
//                             { id: 'projects', label: 'Project Management' },
//                             { id: 'profile', label: 'Profile Management' },
//                         ].map((item) => (
//                             <button
//                                 key={item.id}
//                                 onClick={() => setActiveSection(item.id)}
//                                 className={`px-4 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${activeSection === item.id
//                                     ? 'bg-orange-500 text-white'
//                                     : 'text-gray-400 hover:bg-gray-800 hover:text-white'
//                                     }`}
//                             >
//                                 {item.label}
//                             </button>
//                         ))}

//                     </div>
//                 </nav>


//                 {/* Welcome Section */}
//                 <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-10">

//                     <div>
//                         <h2 className="text-3xl font-bold">
//                             Welcome,{' '}
//                             <span className="text-orange-500">
//                                 {user.username || 'Admin'}
//                             </span>
//                         </h2>

//                         <p className="text-gray-400 mt-2">
//                             Manage your portfolio from one place.
//                         </p>
//                     </div>

//                     <div className="flex items-center gap-2 text-green-400 bg-green-500/10 border border-green-500/20 px-4 py-2 rounded-lg w-fit">
//                         <ShieldCheck size={18} />
//                         Superuser Access
//                     </div>

//                 </div>

//                 {/* Loading and Error */}
//                 {loading ? (

//                     <div className="text-center py-20 text-orange-400">
//                         <RefreshCw
//                             className="animate-spin mx-auto mb-3"
//                             size={28}
//                         />
//                         Loading dashboard...
//                     </div>

//                 ) : error ? (

//                     <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl p-5">
//                         {error}

//                         <button
//                             onClick={fetchDashboard}
//                             className="block mt-3 underline cursor-pointer"
//                         >
//                             Try Again
//                         </button>
//                     </div>

//                 ) : (

//                     /* Statistics Cards */
//                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

//                         {stats.map((item) => {
//                             const Icon = item.icon

//                             return (
//                                 <div
//                                     key={item.title}
//                                     className="bg-[#111827] border border-gray-800 rounded-2xl p-6 hover:border-orange-500/40 transition"
//                                 >

//                                     <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-5">
//                                         <Icon
//                                             className="text-orange-500"
//                                             size={24}
//                                         />
//                                     </div>

//                                     <p className="text-gray-400 text-sm">
//                                         {item.title}
//                                     </p>

//                                     <h3 className="text-3xl font-bold mt-2">
//                                         {item.value}
//                                     </h3>

//                                 </div>
//                             )
//                         })}

//                     </div>
//                 )}

//                 {/* Additional Statistics */}
//                 {!loading && !error && dashboard && (

//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">

//                         {/* Blog Details */}
//                         <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">

//                             <h3 className="text-lg font-semibold mb-5">
//                                 Blog Overview
//                             </h3>

//                             <div className="space-y-4">

//                                 <div className="flex justify-between text-sm">
//                                     <span className="text-gray-400">
//                                         Published Posts
//                                     </span>

//                                     <span className="text-green-400 font-semibold">
//                                         {dashboard.blog?.published_posts ?? 0}
//                                     </span>
//                                 </div>

//                                 <div className="flex justify-between text-sm">
//                                     <span className="text-gray-400">
//                                         Draft Posts
//                                     </span>

//                                     <span className="text-yellow-400 font-semibold">
//                                         {dashboard.blog?.draft_posts ?? 0}
//                                     </span>
//                                 </div>

//                             </div>
//                         </div>

//                         {/* Contact Overview */}
//                         <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6">

//                             <h3 className="text-lg font-semibold mb-5">
//                                 Contact Overview
//                             </h3>

//                             <div className="space-y-4">

//                                 <div className="flex justify-between text-sm">
//                                     <span className="text-gray-400">
//                                         Unread Messages
//                                     </span>

//                                     <span className="text-orange-400 font-semibold">
//                                         {dashboard.contact?.unread_messages ?? 0}
//                                     </span>
//                                 </div>

//                                 <div className="flex justify-between text-sm">
//                                     <span className="text-gray-400">
//                                         Read Messages
//                                     </span>

//                                     <span className="text-green-400 font-semibold">
//                                         {dashboard.contact?.read_messages ?? 0}
//                                     </span>
//                                 </div>

//                                 <div className="flex justify-between text-sm">
//                                     <span className="text-gray-400">
//                                         Pending Comments
//                                     </span>

//                                     <span className="text-yellow-400 font-semibold">
//                                         {dashboard.comments?.pending_comments ?? 0}
//                                     </span>
//                                 </div>

//                                 <div className="flex justify-between text-sm">
//                                     <span className="text-gray-400">
//                                         Approved Comments
//                                     </span>

//                                     <span className="text-green-400 font-semibold">
//                                         {dashboard.comments?.approved_comments ?? 0}
//                                     </span>
//                                 </div>

//                             </div>
//                         </div>

//                     </div>
//                 )}

//                 {/* Administrator Information */}
//                 <div className="mt-8 bg-[#111827] border border-gray-800 rounded-2xl p-6">

//                     <h3 className="text-lg font-semibold mb-4">
//                         Administrator Information
//                     </h3>

//                     <div className="space-y-3 text-sm">

//                         <p className="text-gray-400">
//                             Username:
//                             <span className="text-white ml-2">
//                                 {user.username || 'N/A'}
//                             </span>
//                         </p>

//                         <p className="text-gray-400">
//                             Email:
//                             <span className="text-white ml-2">
//                                 {user.email || 'N/A'}
//                             </span>
//                         </p>

//                         <p className="text-gray-400">
//                             First Name:
//                             <span className="text-white ml-2">
//                                 {user.first_name || 'N/A'}
//                             </span>
//                         </p>

//                         <p className="text-gray-400">
//                             Last Name:
//                             <span className="text-white ml-2">
//                                 {user.last_name || 'N/A'}
//                             </span>
//                         </p>

//                     </div>
//                 </div>

//                 {/* BLOG MANAGEMENT */}
//                 <BlogManagement />


//                 {/* CATEGORY & TAG MANAGEMENT */}
//                 <CategoryTagManagement />


//                 {/* COMMENT MANAGEMENT */}
//                 <CommentManagement />


//                 {/* CONTACT MESSAGE MANAGEMENT */}
//                 <ContactMessageManagement />

//                 {/* ========================= */}
//                 {/* PROJECT MANAGEMENT */}
//                 {/* ========================= */}

//                 <section className="mt-8 bg-[#111827] border border-gray-800 rounded-2xl p-6 sm:p-8">

//                     <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">

//                         <div className="flex items-center gap-3">
//                             <div className="w-11 h-11 rounded-xl bg-orange-500/10 flex items-center justify-center">
//                                 <FolderKanban className="text-orange-500" size={23} />
//                             </div>

//                             <div>
//                                 <h3 className="text-xl font-bold">
//                                     Project Management
//                                 </h3>

//                                 <p className="text-gray-400 text-sm">
//                                     Add, edit and manage your portfolio projects.
//                                 </p>
//                             </div>
//                         </div>

//                         <button
//                             onClick={handleAddProject}
//                             className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 px-5 py-3 rounded-lg font-semibold transition cursor-pointer"
//                         >
//                             <Plus size={18} />
//                             Add New Project
//                         </button>

//                     </div>

//                     {/* Project Messages */}
//                     {projectError && (
//                         <div className="mb-5 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg p-4 text-sm flex justify-between gap-3">
//                             <span>{projectError}</span>

//                             <button
//                                 onClick={() => setProjectError('')}
//                                 className="shrink-0 cursor-pointer"
//                             >
//                                 <X size={18} />
//                             </button>
//                         </div>
//                     )}

//                     {projectSuccess && (
//                         <div className="mb-5 bg-green-500/10 border border-green-500/20 text-green-400 rounded-lg p-4 text-sm flex justify-between gap-3">
//                             <span>{projectSuccess}</span>

//                             <button
//                                 onClick={() => setProjectSuccess('')}
//                                 className="shrink-0 cursor-pointer"
//                             >
//                                 <X size={18} />
//                             </button>
//                         </div>
//                     )}

//                     {/* Project Loading */}
//                     {projectLoading ? (

//                         <div className="text-center py-12 text-orange-400">
//                             <RefreshCw
//                                 className="animate-spin mx-auto mb-3"
//                                 size={26}
//                             />
//                             Loading projects...
//                         </div>

//                     ) : projects.length === 0 ? (

//                         <div className="text-center py-14 border border-dashed border-gray-700 rounded-xl">
//                             <FolderKanban
//                                 size={42}
//                                 className="mx-auto text-gray-600 mb-4"
//                             />

//                             <h4 className="text-lg font-semibold">
//                                 No Projects Found
//                             </h4>

//                             <p className="text-gray-400 text-sm mt-2">
//                                 Add your first project to get started.
//                             </p>

//                         </div>

//                     ) : (

//                         /* Project Cards */
//                         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

//                             {projects.map((project) => (

//                                 <div
//                                     key={project.id}
//                                     className="bg-[#090d18] border border-gray-800 rounded-xl overflow-hidden hover:border-orange-500/40 transition"
//                                 >

//                                     {/* Project Image */}
//                                     <div className="h-48 bg-gray-900 relative">

//                                         {project.image ? (
//                                             <img
//                                                 src={getMediaUrl(project.image)}
//                                                 alt={project.title}
//                                                 className="w-full h-full object-cover"
//                                             />
//                                         ) : (
//                                             <div className="w-full h-full flex items-center justify-center">
//                                                 <ImagePlus
//                                                     size={45}
//                                                     className="text-gray-600"
//                                                 />
//                                             </div>
//                                         )}

//                                         {project.is_featured && (
//                                             <span className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
//                                                 Featured
//                                             </span>
//                                         )}

//                                     </div>

//                                     {/* Project Details */}
//                                     <div className="p-5">

//                                         <h4 className="text-lg font-bold mb-2">
//                                             {project.title}
//                                         </h4>

//                                         <p className="text-gray-400 text-sm line-clamp-3 min-h-[60px]">
//                                             {project.description}
//                                         </p>

//                                         {/* Technologies */}
//                                         <div className="flex flex-wrap gap-2 mt-4">

//                                             {(project.technologies || []).map((technologyId) => {
//                                                 const technology = skills.find(
//                                                     (skill) => skill.id === technologyId
//                                                 )

//                                                 return technology ? (
//                                                     <span
//                                                         key={technologyId}
//                                                         className="text-xs bg-orange-500/10 text-orange-400 px-2 py-1 rounded-md"
//                                                     >
//                                                         {technology.name}
//                                                     </span>
//                                                 ) : null
//                                             })}

//                                         </div>

//                                         {/* Project Links */}
//                                         <div className="flex flex-wrap gap-4 mt-5 text-sm">

//                                             {project.github_url && (
//                                                 <a
//                                                     href={project.github_url}
//                                                     target="_blank"
//                                                     rel="noreferrer"
//                                                     className="flex items-center gap-1 text-gray-300 hover:text-orange-400"
//                                                 >
//                                                     GitHub
//                                                     <ExternalLink size={13} />
//                                                 </a>
//                                             )}

//                                             {project.live_url && (
//                                                 <a
//                                                     href={project.live_url}
//                                                     target="_blank"
//                                                     rel="noreferrer"
//                                                     className="flex items-center gap-1 text-gray-300 hover:text-orange-400"
//                                                 >
//                                                     Live Demo
//                                                     <ExternalLink size={13} />
//                                                 </a>
//                                             )}

//                                         </div>

//                                         {/* Display Order */}
//                                         <p className="text-xs text-gray-500 mt-4">
//                                             Display Order: {project.display_order}
//                                         </p>

//                                         {/* Action Buttons */}
//                                         <div className="flex gap-3 mt-5 pt-4 border-t border-gray-800">

//                                             <button
//                                                 onClick={() => handleEditProject(project)}
//                                                 className="flex-1 flex items-center justify-center gap-2 bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white py-2 rounded-lg transition cursor-pointer"
//                                             >
//                                                 <Pencil size={15} />
//                                                 Edit
//                                             </button>

//                                             <button
//                                                 onClick={() => handleDeleteProject(project.id)}
//                                                 className="flex-1 flex items-center justify-center gap-2 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white py-2 rounded-lg transition cursor-pointer"
//                                             >
//                                                 <Trash2 size={15} />
//                                                 Delete
//                                             </button>

//                                         </div>

//                                     </div>

//                                 </div>

//                             ))}

//                         </div>
//                     )}

//                     {/* Add / Edit Project Form */}
//                     {showProjectForm && (

//                         <div className="mt-8 border border-orange-500/30 bg-[#090d18] rounded-xl p-5 sm:p-7">

//                             <div className="flex items-center justify-between gap-3 mb-7">

//                                 <div>
//                                     <h4 className="text-xl font-bold">
//                                         {editingProject ? 'Edit Project' : 'Add New Project'}
//                                     </h4>

//                                     <p className="text-gray-400 text-sm mt-1">
//                                         Enter your project information below.
//                                     </p>
//                                 </div>

//                                 <button
//                                     type="button"
//                                     onClick={handleCloseProjectForm}
//                                     className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg cursor-pointer"
//                                 >
//                                     <X size={21} />
//                                 </button>

//                             </div>

//                             <form onSubmit={handleProjectSubmit}>

//                                 {projectError && (
//                                     <div className="mb-5 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg p-4 text-sm">
//                                         {projectError}
//                                     </div>
//                                 )}

//                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

//                                     {/* Project Title */}
//                                     <div className="md:col-span-2">
//                                         <label className="block text-sm text-gray-400 mb-2">
//                                             Project Title *
//                                         </label>

//                                         <input
//                                             type="text"
//                                             name="title"
//                                             value={projectForm.title}
//                                             onChange={handleProjectChange}
//                                             required
//                                             maxLength={200}
//                                             placeholder="Enter project title"
//                                             className="w-full bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
//                                         />
//                                     </div>

//                                     {/* Description */}
//                                     <div className="md:col-span-2">
//                                         <label className="block text-sm text-gray-400 mb-2">
//                                             Project Description *
//                                         </label>

//                                         <textarea
//                                             name="description"
//                                             value={projectForm.description}
//                                             onChange={handleProjectChange}
//                                             required
//                                             rows="5"
//                                             placeholder="Describe your project..."
//                                             className="w-full bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500 resize-y"
//                                         />
//                                     </div>

//                                     {/* Technologies */}
//                                     <div className="md:col-span-2">
//                                         <label className="block text-sm text-gray-400 mb-2">
//                                             Technologies / Skills
//                                         </label>

//                                         <select
//                                             multiple
//                                             value={projectForm.technologies.map(String)}
//                                             onChange={handleTechnologyChange}
//                                             className="w-full min-h-36 bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
//                                         >
//                                             {skills.map((skill) => (
//                                                 <option
//                                                     key={skill.id}
//                                                     value={skill.id}
//                                                     className="py-2"
//                                                 >
//                                                     {skill.name} ({skill.category})
//                                                 </option>
//                                             ))}
//                                         </select>

//                                         <p className="text-xs text-gray-500 mt-2">
//                                             Hold Ctrl (Windows) and select multiple technologies.
//                                         </p>
//                                     </div>

//                                     {/* GitHub URL */}
//                                     <div>
//                                         <label className="block text-sm text-gray-400 mb-2">
//                                             GitHub URL
//                                         </label>

//                                         <input
//                                             type="url"
//                                             name="github_url"
//                                             value={projectForm.github_url}
//                                             onChange={handleProjectChange}
//                                             placeholder="https://github.com/username/project"
//                                             className="w-full bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
//                                         />
//                                     </div>

//                                     {/* Live URL */}
//                                     <div>
//                                         <label className="block text-sm text-gray-400 mb-2">
//                                             Live Project URL
//                                         </label>

//                                         <input
//                                             type="url"
//                                             name="live_url"
//                                             value={projectForm.live_url}
//                                             onChange={handleProjectChange}
//                                             placeholder="https://example.com"
//                                             className="w-full bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
//                                         />
//                                     </div>

//                                     {/* Display Order */}
//                                     <div>
//                                         <label className="block text-sm text-gray-400 mb-2">
//                                             Display Order
//                                         </label>

//                                         <input
//                                             type="number"
//                                             min="0"
//                                             name="display_order"
//                                             value={projectForm.display_order}
//                                             onChange={handleProjectChange}
//                                             className="w-full bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
//                                         />
//                                     </div>

//                                     {/* Featured */}
//                                     <div className="flex items-center pt-7">
//                                         <label className="flex items-center gap-3 cursor-pointer">

//                                             <input
//                                                 type="checkbox"
//                                                 name="is_featured"
//                                                 checked={projectForm.is_featured}
//                                                 onChange={handleProjectChange}
//                                                 className="w-5 h-5 accent-orange-500"
//                                             />

//                                             <span className="text-sm text-gray-300">
//                                                 Mark as Featured Project
//                                             </span>

//                                         </label>
//                                     </div>

//                                     {/* Project Image */}
//                                     <div className="md:col-span-2">

//                                         <label className="block text-sm text-gray-400 mb-2">
//                                             Project Image
//                                         </label>

//                                         {editingProject?.image && !projectImage && (
//                                             <div className="mb-4">
//                                                 <img
//                                                     src={getMediaUrl(editingProject.image)}
//                                                     alt="Current Project"
//                                                     className="w-full max-w-xs h-40 object-cover rounded-lg border border-gray-700"
//                                                 />

//                                                 <p className="text-xs text-gray-500 mt-2">
//                                                     Current image. Choose another image to replace it.
//                                                 </p>
//                                             </div>
//                                         )}

//                                         <input
//                                             type="file"
//                                             accept="image/*"
//                                             onChange={(event) => {
//                                                 setProjectImage(
//                                                     event.target.files[0] || null
//                                                 )
//                                             }}
//                                             className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-orange-500/10 file:text-orange-400 hover:file:bg-orange-500/20 file:cursor-pointer"
//                                         />

//                                         {projectImage && (
//                                             <p className="text-xs text-green-400 mt-2">
//                                                 Selected: {projectImage.name}
//                                             </p>
//                                         )}

//                                     </div>

//                                 </div>

//                                 {/* Form Buttons */}
//                                 <div className="flex flex-col sm:flex-row justify-end gap-3 mt-8 pt-5 border-t border-gray-800">

//                                     <button
//                                         type="button"
//                                         onClick={handleCloseProjectForm}
//                                         className="px-5 py-3 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 transition cursor-pointer"
//                                     >
//                                         Cancel
//                                     </button>

//                                     <button
//                                         type="submit"
//                                         disabled={projectSaving}
//                                         className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed font-semibold transition cursor-pointer"
//                                     >

//                                         {projectSaving ? (
//                                             <>
//                                                 <RefreshCw
//                                                     size={18}
//                                                     className="animate-spin"
//                                                 />
//                                                 Saving Project...
//                                             </>
//                                         ) : (
//                                             <>
//                                                 <Save size={18} />
//                                                 {editingProject ? 'Update Project' : 'Save Project'}
//                                             </>
//                                         )}

//                                     </button>

//                                 </div>

//                             </form>

//                         </div>

//                     )}

//                 </section>

//                 {/* ========================= */}
//                 {/* PROFILE MANAGEMENT */}
//                 {/* ========================= */}

//                 <div className="mt-8 bg-[#111827] border border-gray-800 rounded-2xl p-6 sm:p-8">

//                     <div className="flex items-center gap-3 mb-7">
//                         <div className="w-11 h-11 rounded-xl bg-orange-500/10 flex items-center justify-center">
//                             <UserRound className="text-orange-500" size={23} />
//                         </div>

//                         <div>
//                             <h3 className="text-xl font-bold">
//                                 Profile Management
//                             </h3>

//                             <p className="text-gray-400 text-sm">
//                                 Update your public portfolio information.
//                             </p>
//                         </div>
//                     </div>

//                     {profileLoading ? (

//                         <div className="text-center py-12 text-orange-400">
//                             <RefreshCw
//                                 className="animate-spin mx-auto mb-3"
//                                 size={26}
//                             />
//                             Loading profile...
//                         </div>

//                     ) : profileError && !profile ? (

//                         <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl p-5">
//                             <p>{profileError}</p>

//                             <button
//                                 onClick={fetchProfile}
//                                 className="mt-3 underline cursor-pointer"
//                             >
//                                 Try Again
//                             </button>
//                         </div>

//                     ) : profile ? (

//                         <form onSubmit={handleProfileSubmit}>

//                             {profileError && (
//                                 <div className="mb-5 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg p-4 text-sm">
//                                     {profileError}
//                                 </div>
//                             )}

//                             {profileSuccess && (
//                                 <div className="mb-5 bg-green-500/10 border border-green-500/20 text-green-400 rounded-lg p-4 text-sm">
//                                     {profileSuccess}
//                                 </div>
//                             )}

//                             {/* Avatar */}
//                             <div className="mb-8 flex flex-col sm:flex-row items-center gap-5">

//                                 <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-orange-500/40 bg-[#090d18] flex items-center justify-center">

//                                     {avatarFile ? (
//                                         <img
//                                             src={URL.createObjectURL(avatarFile)}
//                                             alt="Selected Avatar"
//                                             className="w-full h-full object-cover"
//                                         />
//                                     ) : profile.avatar ? (
//                                         <img
//                                             src={getMediaUrl(profile.avatar)}
//                                             alt="Profile Avatar"
//                                             className="w-full h-full object-cover"
//                                         />
//                                     ) : (
//                                         <UserRound
//                                             size={45}
//                                             className="text-gray-500"
//                                         />
//                                     )}

//                                 </div>

//                                 <div className="text-center sm:text-left">

//                                     <h4 className="font-semibold mb-2">
//                                         Profile Avatar
//                                     </h4>

//                                     <label className="inline-flex items-center gap-2 bg-orange-500/10 text-orange-400 hover:bg-orange-500 hover:text-white px-4 py-2 rounded-lg transition cursor-pointer">

//                                         <Camera size={17} />
//                                         Choose Image

//                                         <input
//                                             type="file"
//                                             accept="image/*"
//                                             className="hidden"
//                                             onChange={(event) => {
//                                                 setAvatarFile(
//                                                     event.target.files[0] || null
//                                                 )
//                                             }}
//                                         />

//                                     </label>

//                                     <p className="text-xs text-gray-500 mt-2">
//                                         Select a new profile image.
//                                     </p>

//                                 </div>

//                             </div>

//                             {/* Personal Information */}
//                             <div className="mb-8">

//                                 <h4 className="text-orange-400 font-semibold mb-5">
//                                     Personal Information
//                                 </h4>

//                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

//                                     <div>
//                                         <label className="block text-sm text-gray-400 mb-2">
//                                             Full Name
//                                         </label>

//                                         <input
//                                             type="text"
//                                             name="full_name"
//                                             value={profile.full_name || ''}
//                                             onChange={handleProfileChange}
//                                             required
//                                             className="w-full bg-[#090d18] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
//                                         />
//                                     </div>

//                                     <div>
//                                         <label className="block text-sm text-gray-400 mb-2">
//                                             Professional Headline
//                                         </label>

//                                         <input
//                                             type="text"
//                                             name="headline"
//                                             value={profile.headline || ''}
//                                             onChange={handleProfileChange}
//                                             required
//                                             className="w-full bg-[#090d18] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
//                                         />
//                                     </div>

//                                     <div>
//                                         <label className="block text-sm text-gray-400 mb-2">
//                                             Email Address
//                                         </label>

//                                         <input
//                                             type="email"
//                                             name="email"
//                                             value={profile.email || ''}
//                                             onChange={handleProfileChange}
//                                             required
//                                             className="w-full bg-[#090d18] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
//                                         />
//                                     </div>

//                                     <div>
//                                         <label className="block text-sm text-gray-400 mb-2">
//                                             Phone Number
//                                         </label>

//                                         <input
//                                             type="text"
//                                             name="phone"
//                                             value={profile.phone || ''}
//                                             onChange={handleProfileChange}
//                                             className="w-full bg-[#090d18] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
//                                         />
//                                     </div>

//                                     <div>
//                                         <label className="block text-sm text-gray-400 mb-2">
//                                             Location
//                                         </label>

//                                         <input
//                                             type="text"
//                                             name="location"
//                                             value={profile.location || ''}
//                                             onChange={handleProfileChange}
//                                             className="w-full bg-[#090d18] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
//                                         />
//                                     </div>

//                                     <div>
//                                         <label className="block text-sm text-gray-400 mb-2">
//                                             Years of Experience
//                                         </label>

//                                         <input
//                                             type="number"
//                                             min="0"
//                                             name="years_of_experience"
//                                             value={profile.years_of_experience ?? 0}
//                                             onChange={handleProfileChange}
//                                             className="w-full bg-[#090d18] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
//                                         />
//                                     </div>

//                                 </div>

//                                 <div className="mt-5">
//                                     <label className="block text-sm text-gray-400 mb-2">
//                                         Biography
//                                     </label>

//                                     <textarea
//                                         name="bio"
//                                         rows="5"
//                                         value={profile.bio || ''}
//                                         onChange={handleProfileChange}
//                                         className="w-full bg-[#090d18] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500 resize-y"
//                                     />
//                                 </div>

//                             </div>

//                             {/* Social Links */}
//                             <div className="mb-8">

//                                 <h4 className="text-orange-400 font-semibold mb-5">
//                                     Social Links & Website
//                                 </h4>

//                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

//                                     <div>
//                                         <label className="block text-sm text-gray-400 mb-2">
//                                             GitHub URL
//                                         </label>

//                                         <input
//                                             type="url"
//                                             name="github_url"
//                                             value={profile.github_url || ''}
//                                             onChange={handleProfileChange}
//                                             className="w-full bg-[#090d18] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
//                                         />
//                                     </div>

//                                     <div>
//                                         <label className="block text-sm text-gray-400 mb-2">
//                                             LinkedIn URL
//                                         </label>

//                                         <input
//                                             type="url"
//                                             name="linkedin_url"
//                                             value={profile.linkedin_url || ''}
//                                             onChange={handleProfileChange}
//                                             className="w-full bg-[#090d18] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
//                                         />
//                                     </div>

//                                     <div className="md:col-span-2">
//                                         <label className="block text-sm text-gray-400 mb-2">
//                                             Personal Website
//                                         </label>

//                                         <input
//                                             type="url"
//                                             name="website_url"
//                                             value={profile.website_url || ''}
//                                             onChange={handleProfileChange}
//                                             className="w-full bg-[#090d18] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
//                                         />
//                                     </div>

//                                 </div>

//                             </div>

//                             {/* Resume */}
//                             <div className="mb-8">

//                                 <h4 className="text-orange-400 font-semibold mb-4">
//                                     Resume / CV
//                                 </h4>

//                                 {profile.resume && (
//                                     <a
//                                         href={getMediaUrl(profile.resume)}
//                                         target="_blank"
//                                         rel="noreferrer"
//                                         className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 text-sm mb-4"
//                                     >
//                                         <FileText size={17} />
//                                         View Current Resume
//                                     </a>
//                                 )}

//                                 <div>
//                                     <label className="block text-sm text-gray-400 mb-2">
//                                         Upload New Resume
//                                     </label>

//                                     <input
//                                         type="file"
//                                         accept=".pdf,.doc,.docx"
//                                         onChange={(event) => {
//                                             setResumeFile(
//                                                 event.target.files[0] || null
//                                             )
//                                         }}
//                                         className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-orange-500/10 file:text-orange-400 hover:file:bg-orange-500/20 file:cursor-pointer"
//                                     />

//                                     {resumeFile && (
//                                         <p className="text-xs text-green-400 mt-2">
//                                             Selected: {resumeFile.name}
//                                         </p>
//                                     )}
//                                 </div>

//                             </div>

//                             {/* Availability */}
//                             <div className="mb-8">

//                                 <label className="flex items-center gap-3 cursor-pointer">

//                                     <input
//                                         type="checkbox"
//                                         name="is_available"
//                                         checked={Boolean(profile.is_available)}
//                                         onChange={handleProfileChange}
//                                         className="w-5 h-5 accent-orange-500"
//                                     />

//                                     <span className="text-sm text-gray-300">
//                                         Available for work
//                                     </span>

//                                 </label>

//                             </div>

//                             {/* Save Button */}
//                             <div className="flex justify-end">

//                                 <button
//                                     type="submit"
//                                     disabled={profileSaving}
//                                     className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed px-6 py-3 rounded-lg font-semibold transition cursor-pointer"
//                                 >

//                                     {profileSaving ? (
//                                         <>
//                                             <RefreshCw
//                                                 size={18}
//                                                 className="animate-spin"
//                                             />
//                                             Saving Profile...
//                                         </>
//                                     ) : (
//                                         <>
//                                             <Save size={18} />
//                                             Save Profile
//                                         </>
//                                     )}

//                                 </button>

//                             </div>

//                         </form>

//                     ) : null}

//                 </div>

//                 {/* Refresh Button */}
//                 <div className="mt-8 flex justify-end">

//                     <button
//                         onClick={() => {
//                             fetchDashboard()
//                             fetchProfile()
//                             fetchProjects()
//                             fetchSkills()
//                         }}
//                         disabled={loading || profileLoading || projectLoading}
//                         className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 px-5 py-3 rounded-lg font-semibold transition cursor-pointer"
//                     >
//                         <RefreshCw size={17} />
//                         Refresh Dashboard
//                     </button>

//                 </div>

//             </main>
//         </div>
//     )
// }

// export default AdminDashboard

import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
    Terminal,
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
    UserRound,
    Save,
    Camera,
    FileText,
    Plus,
    Pencil,
    Trash2,
    X,
    ExternalLink,
    ImagePlus,
} from 'lucide-react'

import BlogManagement from '../components/BlogManagement'
import CategoryTagManagement from '../components/CategoryTagManagement'
import CommentManagement from '../components/CommentManagement'
import ContactMessageManagement from '../components/ContactMessageManagement'

import api from '../services/api'

const AdminDashboard = () => {
    const navigate = useNavigate()

    const [dashboard, setDashboard] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    // Active Navigation Section
    const [activeSection, setActiveSection] = useState('dashboard')

    // Profile States
    const [profile, setProfile] = useState(null)
    const [profileLoading, setProfileLoading] = useState(true)
    const [profileSaving, setProfileSaving] = useState(false)
    const [profileError, setProfileError] = useState('')
    const [profileSuccess, setProfileSuccess] = useState('')
    const [avatarFile, setAvatarFile] = useState(null)
    const [resumeFile, setResumeFile] = useState(null)

    // Project States
    const [projects, setProjects] = useState([])
    const [skills, setSkills] = useState([])
    const [projectLoading, setProjectLoading] = useState(true)
    const [projectSaving, setProjectSaving] = useState(false)
    const [projectError, setProjectError] = useState('')
    const [projectSuccess, setProjectSuccess] = useState('')
    const [showProjectForm, setShowProjectForm] = useState(false)
    const [editingProject, setEditingProject] = useState(null)
    const [projectImage, setProjectImage] = useState(null)

    const initialProjectForm = {
        title: '',
        description: '',
        technologies: [],
        github_url: '',
        live_url: '',
        is_featured: false,
        display_order: 0,
    }

    const [projectForm, setProjectForm] = useState(initialProjectForm)

    const user = JSON.parse(
        localStorage.getItem('admin_user') || '{}'
    )

    const getToken = () => localStorage.getItem('access_token')

    // Handle Unauthorized Access
    const handleUnauthorized = () => {
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        localStorage.removeItem('admin_user')
        navigate('/admin/login')
    }

    // Common Authorization Headers
    const getAuthHeaders = () => ({
        Authorization: `Bearer ${getToken()}`,
    })

    // Fetch Dashboard Statistics
    const fetchDashboard = async () => {
        setLoading(true)
        setError('')

        try {
            const token = getToken()

            if (!token) {
                navigate('/admin/login')
                return
            }

            const response = await api.get('/dashboard/', {
                headers: getAuthHeaders(),
            })

            setDashboard(response.data)

        } catch (error) {
            if (error.response?.status === 401) {
                handleUnauthorized()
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

    // Fetch Profile Information
    const fetchProfile = async () => {
        setProfileLoading(true)
        setProfileError('')

        try {
            const token = getToken()

            if (!token) {
                navigate('/admin/login')
                return
            }

            const response = await api.get('/portfolio/profile/', {
                headers: getAuthHeaders(),
            })

            setProfile(response.data)

        } catch (error) {
            if (error.response?.status === 401) {
                handleUnauthorized()
                return
            }

            if (error.response?.status === 404) {
                setProfileError(
                    'Profile not found. Please create a profile first.'
                )
            } else {
                setProfileError('Unable to load profile information.')
            }

        } finally {
            setProfileLoading(false)
        }
    }

    // Fetch Projects
    const fetchProjects = async () => {
        setProjectLoading(true)
        setProjectError('')

        try {
            const response = await api.get('/portfolio/projects/', {
                headers: getAuthHeaders(),
            })

            setProjects(response.data)

        } catch (error) {
            if (error.response?.status === 401) {
                handleUnauthorized()
                return
            }

            setProjectError('Unable to load projects.')

        } finally {
            setProjectLoading(false)
        }
    }

    // Fetch Skills for Project Technologies
    const fetchSkills = async () => {
        try {
            const response = await api.get('/portfolio/skills/', {
                headers: getAuthHeaders(),
            })

            setSkills(response.data)

        } catch (error) {
            if (error.response?.status === 401) {
                handleUnauthorized()
                return
            }

            console.error('Unable to load skills:', error)
        }
    }

    useEffect(() => {
        fetchDashboard()
        fetchProfile()
        fetchProjects()
        fetchSkills()
    }, [])


    // Handle Profile Input Changes
    const handleProfileChange = (event) => {
        const { name, value, type, checked } = event.target

        setProfile((previous) => ({
            ...previous,
            [name]: type === 'checkbox' ? checked : value,
        }))
    }

    // Handle Profile Update
    const handleProfileSubmit = async (event) => {
        event.preventDefault()

        setProfileSaving(true)
        setProfileError('')
        setProfileSuccess('')

        try {
            const formData = new FormData()

            const fields = [
                'full_name',
                'headline',
                'bio',
                'email',
                'phone',
                'location',
                'github_url',
                'linkedin_url',
                'website_url',
                'years_of_experience',
                'is_available',
            ]

            fields.forEach((field) => {
                formData.append(field, profile[field] ?? '')
            })

            if (avatarFile) {
                formData.append('avatar', avatarFile)
            }

            if (resumeFile) {
                formData.append('resume', resumeFile)
            }

            const response = await api.patch(
                '/portfolio/profile/',
                formData,
                {
                    headers: getAuthHeaders(),
                }
            )

            setProfile(response.data)
            setAvatarFile(null)
            setResumeFile(null)
            setProfileSuccess('Profile updated successfully!')

            event.target.reset()

        } catch (error) {
            if (error.response?.status === 401) {
                handleUnauthorized()
                return
            }

            const responseData = error.response?.data

            if (responseData && typeof responseData === 'object') {
                const messages = Object.entries(responseData)
                    .map(([field, messages]) => {
                        const detail = Array.isArray(messages)
                            ? messages.join(', ')
                            : String(messages)

                        return `${field}: ${detail}`
                    })
                    .join(' | ')

                setProfileError(
                    messages || 'Unable to update profile.'
                )
            } else {
                setProfileError('Unable to update profile. Please try again.')
            }

        } finally {
            setProfileSaving(false)
        }
    }

    // Project Form Input Changes
    const handleProjectChange = (event) => {
        const { name, value, type, checked } = event.target

        setProjectForm((previous) => ({
            ...previous,
            [name]: type === 'checkbox' ? checked : value,
        }))
    }

    // Technology Selection
    const handleTechnologyChange = (event) => {
        const selectedTechnologies = Array.from(
            event.target.selectedOptions,
            (option) => Number(option.value)
        )

        setProjectForm((previous) => ({
            ...previous,
            technologies: selectedTechnologies,
        }))
    }

    // Open Add Project Form
    const handleAddProject = () => {
        setEditingProject(null)
        setProjectForm(initialProjectForm)
        setProjectImage(null)
        setProjectError('')
        setProjectSuccess('')
        setShowProjectForm(true)
    }

    // Open Edit Project Form
    const handleEditProject = (project) => {
        setEditingProject(project)

        setProjectForm({
            title: project.title || '',
            description: project.description || '',
            technologies: project.technologies || [],
            github_url: project.github_url || '',
            live_url: project.live_url || '',
            is_featured: Boolean(project.is_featured),
            display_order: project.display_order ?? 0,
        })

        setProjectImage(null)
        setProjectError('')
        setProjectSuccess('')
        setShowProjectForm(true)

        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: 'smooth',
        })
    }

    // Close Project Form
    const handleCloseProjectForm = () => {
        setShowProjectForm(false)
        setEditingProject(null)
        setProjectForm(initialProjectForm)
        setProjectImage(null)
        setProjectError('')
    }

    // Add or Update Project
    const handleProjectSubmit = async (event) => {
        event.preventDefault()

        setProjectSaving(true)
        setProjectError('')
        setProjectSuccess('')

        try {
            const formData = new FormData()

            formData.append('title', projectForm.title)
            formData.append('description', projectForm.description)
            formData.append('github_url', projectForm.github_url)
            formData.append('live_url', projectForm.live_url)
            formData.append('is_featured', projectForm.is_featured)
            formData.append('display_order', projectForm.display_order)

            projectForm.technologies.forEach((technologyId) => {
                formData.append('technologies', technologyId)
            })

            if (projectImage) {
                formData.append('image', projectImage)
            }

            let response

            if (editingProject) {
                response = await api.patch(
                    `/portfolio/projects/${editingProject.id}/`,
                    formData,
                    {
                        headers: getAuthHeaders(),
                    }
                )

                setProjectSuccess('Project updated successfully!')

            } else {
                response = await api.post(
                    '/portfolio/projects/',
                    formData,
                    {
                        headers: getAuthHeaders(),
                    }
                )

                setProjectSuccess('Project created successfully!')
            }

            await fetchProjects()
            await fetchDashboard()

            setProjectForm(initialProjectForm)
            setProjectImage(null)
            setEditingProject(null)
            setShowProjectForm(false)

        } catch (error) {
            if (error.response?.status === 401) {
                handleUnauthorized()
                return
            }

            const responseData = error.response?.data

            if (responseData && typeof responseData === 'object') {
                const messages = Object.entries(responseData)
                    .map(([field, messages]) => {
                        const detail = Array.isArray(messages)
                            ? messages.join(', ')
                            : String(messages)

                        return `${field}: ${detail}`
                    })
                    .join(' | ')

                setProjectError(
                    messages || 'Unable to save project.'
                )
            } else {
                setProjectError('Unable to save project. Please try again.')
            }

        } finally {
            setProjectSaving(false)
        }
    }

    // Delete Project
    const handleDeleteProject = async (projectId) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this project?'
        )

        if (!confirmed) return

        setProjectError('')
        setProjectSuccess('')

        try {
            await api.delete(
                `/portfolio/projects/${projectId}/`,
                {
                    headers: getAuthHeaders(),
                }
            )

            setProjectSuccess('Project deleted successfully!')

            await fetchProjects()
            await fetchDashboard()

        } catch (error) {
            if (error.response?.status === 401) {
                handleUnauthorized()
                return
            }

            setProjectError(
                error.response?.data?.message ||
                'Unable to delete project.'
            )
        }
    }

    // Logout
    const handleLogout = async () => {
        try {
            const refresh = localStorage.getItem('refresh_token')
            const token = getToken()

            if (refresh && token) {
                await api.post(
                    '/auth/logout/',
                    { refresh },
                    {
                        headers: getAuthHeaders(),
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

    // Media URL
    const getMediaUrl = (path) => {
        if (!path) return ''

        if (path.startsWith('http')) {
            return path
        }

        return `${import.meta.env.VITE_API_URL}${path}`
    }

    // Statistics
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
        <div className="min-h-screen bg-[#0B1120] text-gray-200">

            {/* Header */}
            <header className="sticky top-0 z-50 bg-[#111827] border-b border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <Terminal className="text-orange-500" size={28} />
                        <div>
                            <h1 className="text-xl font-bold text-white">
                                Admin Dashboard
                            </h1>
                            <p className="text-xs text-gray-500">
                                Developer Terminal
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition"
                    >
                        <LogOut size={17} />
                        Logout
                    </button>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                {/* Dashboard Navigation */}
                <nav className="sticky top-[73px] z-40 bg-[#111827] border border-gray-800 rounded-xl p-3 mb-8">
                    <div className="flex flex-wrap gap-2">
                        {[
                            { id: 'dashboard', label: 'Dashboard' },
                            { id: 'blog', label: 'Blog Management' },
                            { id: 'category', label: 'Category & Tag' },
                            { id: 'comments', label: 'Comment Moderation' },
                            { id: 'contact', label: 'Contact Messages' },
                            { id: 'projects', label: 'Project Management' },
                            { id: 'profile', label: 'Profile Management' },
                        ].map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveSection(item.id)}
                                className={`px-4 py-2 rounded-lg text-lg font-medium transition cursor-pointer ${activeSection === item.id
                                    ? 'bg-orange-500 text-white'
                                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                                    }`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                </nav>

                {/* Dashboard Overview */}
                {activeSection === 'dashboard' && (
                    <>
                        {/* Welcome Section */}
                        <section className="mb-8">
                            <div className="bg-gradient-to-r from-[#1E293B] to-[#111827] border border-gray-800 rounded-2xl p-6 md:p-8">
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                    <div>
                                        <p className="text-orange-400 text-sm font-medium mb-2">
                                            Welcome Back
                                        </p>
                                        <h2 className="text-2xl md:text-3xl font-bold text-white">
                                            Administrator
                                        </h2>
                                        <p className="text-gray-400 mt-2">
                                            Manage your DeVFolio portfolio from one place.
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-3 bg-[#0B1120] border border-gray-700 rounded-xl px-5 py-4">
                                        <ShieldCheck className="text-orange-500" size={30} />
                                        <div>
                                            <p className="text-white font-semibold">
                                                Admin Access
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                Secure Dashboard
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Loading */}
                        {loading && (
                            <div className="text-center py-10 text-gray-400">
                                <RefreshCw className="animate-spin mx-auto mb-3" size={28} />
                                Loading dashboard...
                            </div>
                        )}

                        {/* Dashboard Error */}
                        {error && (
                            <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl p-4 mb-6">
                                {error}
                            </div>
                        )}

                        {/* Statistics */}
                        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                            {stats.map((stat) => {
                                const Icon = stat.icon

                                return (
                                    <div
                                        key={stat.title}
                                        className="bg-[#111827] border border-gray-800 rounded-xl p-5 hover:border-orange-500/40 transition"
                                    >
                                        <div className="flex justify-between items-center mb-4">
                                            <p className="text-gray-400 text-sm">
                                                {stat.title}
                                            </p>
                                            <div className="p-2 rounded-lg bg-orange-500/10">
                                                <Icon className="text-orange-500" size={20} />
                                            </div>
                                        </div>

                                        <p className="text-3xl font-bold text-white">
                                            {stat.value}
                                        </p>
                                    </div>
                                )
                            })}
                        </section>

                        {/* Administrator Information */}
                        <section className="bg-[#111827] border border-gray-800 rounded-2xl p-6">
                            <div className="flex items-center gap-3 mb-5">
                                <UserRound className="text-orange-500" size={23} />
                                <h3 className="text-lg font-semibold text-white">
                                    Administrator Information
                                </h3>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-[#0B1120] rounded-xl p-4">
                                    <p className="text-gray-500 text-sm mb-1">
                                        Full Name
                                    </p>
                                    <p className="text-white font-medium">
                                        {profile?.full_name || 'Not available'}
                                    </p>
                                </div>

                                <div className="bg-[#0B1120] rounded-xl p-4">
                                    <p className="text-gray-500 text-sm mb-1">
                                        Email Address
                                    </p>
                                    <p className="text-white font-medium">
                                        {profile?.email || 'Not available'}
                                    </p>
                                </div>

                                <div className="bg-[#0B1120] rounded-xl p-4">
                                    <p className="text-gray-500 text-sm mb-1">
                                        Location
                                    </p>
                                    <p className="text-white font-medium">
                                        {profile?.location || 'Not available'}
                                    </p>
                                </div>

                                <div className="bg-[#0B1120] rounded-xl p-4">
                                    <p className="text-gray-500 text-sm mb-1">
                                        Availability
                                    </p>
                                    <p className="text-white font-medium">
                                        {profile?.is_available ? 'Available' : 'Not Available'}
                                    </p>
                                </div>
                            </div>
                        </section>
                    </>
                )}

                {/* Blog Management */}
                {activeSection === 'blog' && <BlogManagement />}

                {/* Category & Tag Management */}
                {activeSection === 'category' && <CategoryTagManagement />}

                {/* Comment Moderation */}
                {activeSection === 'comments' && <CommentManagement />}

                {/* Contact Messages */}
                {activeSection === 'contact' && <ContactMessageManagement />}

                {/* Project Management */}
                {activeSection === 'projects' && (
                    <section className="mt-8 bg-[#111827] border border-gray-800 rounded-2xl p-6 sm:p-8">

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 rounded-xl bg-orange-500/10 flex items-center justify-center">
                                    <FolderKanban className="text-orange-500" size={23} />
                                </div>

                                <div>
                                    <h3 className="text-xl font-bold">
                                        Project Management
                                    </h3>
                                    <p className="text-gray-400 text-sm">
                                        Add, edit and manage your portfolio projects.
                                    </p>
                                </div>
                            </div>

                            <button
                                onClick={handleAddProject}
                                className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 px-5 py-3 rounded-lg font-semibold transition cursor-pointer"
                            >
                                <Plus size={18} />
                                Add New Project
                            </button>
                        </div>

                        {/* Project Messages */}
                        {projectError && (
                            <div className="mb-5 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg p-4 text-sm flex justify-between gap-3">
                                <span>{projectError}</span>
                                <button
                                    onClick={() => setProjectError('')}
                                    className="shrink-0 cursor-pointer"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                        )}

                        {projectSuccess && (
                            <div className="mb-5 bg-green-500/10 border border-green-500/20 text-green-400 rounded-lg p-4 text-sm flex justify-between gap-3">
                                <span>{projectSuccess}</span>
                                <button
                                    onClick={() => setProjectSuccess('')}
                                    className="shrink-0 cursor-pointer"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                        )}

                        {/* Project Loading */}
                        {projectLoading ? (
                            <div className="text-center py-12 text-orange-400">
                                <RefreshCw className="animate-spin mx-auto mb-3" size={26} />
                                Loading projects...
                            </div>
                        ) : projects.length === 0 ? (
                            <div className="text-center py-14 border border-dashed border-gray-700 rounded-xl">
                                <FolderKanban size={42} className="mx-auto text-gray-600 mb-4" />
                                <h4 className="text-lg font-semibold">
                                    No Projects Found
                                </h4>
                                <p className="text-gray-400 text-sm mt-2">
                                    Add your first project to get started.
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                {projects.map((project) => (
                                    <div
                                        key={project.id}
                                        className="bg-[#090d18] border border-gray-800 rounded-xl overflow-hidden hover:border-orange-500/40 transition"
                                    >
                                        {/* Project Image */}
                                        <div className="h-48 bg-gray-900 relative">
                                            {project.image ? (
                                                <img
                                                    src={getMediaUrl(project.image)}
                                                    alt={project.title}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center">
                                                    <ImagePlus size={45} className="text-gray-600" />
                                                </div>
                                            )}

                                            {project.is_featured && (
                                                <span className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                                                    Featured
                                                </span>
                                            )}
                                        </div>

                                        {/* Project Details */}
                                        <div className="p-5">
                                            <h4 className="text-lg font-bold mb-2">
                                                {project.title}
                                            </h4>

                                            <p className="text-gray-400 text-sm line-clamp-3 min-h-[60px]">
                                                {project.description}
                                            </p>

                                            {/* Technologies */}
                                            <div className="flex flex-wrap gap-2 mt-4">
                                                {(project.technologies || []).map((technologyId) => {
                                                    const technology = skills.find(
                                                        (skill) => skill.id === technologyId
                                                    )

                                                    return technology ? (
                                                        <span
                                                            key={technologyId}
                                                            className="text-xs bg-orange-500/10 text-orange-400 px-2 py-1 rounded-md"
                                                        >
                                                            {technology.name}
                                                        </span>
                                                    ) : null
                                                })}
                                            </div>

                                            {/* Project Links */}
                                            <div className="flex flex-wrap gap-4 mt-5 text-sm">
                                                {project.github_url && (
                                                    <a
                                                        href={project.github_url}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="flex items-center gap-1 text-gray-300 hover:text-orange-400"
                                                    >
                                                        GitHub
                                                        <ExternalLink size={13} />
                                                    </a>
                                                )}

                                                {project.live_url && (
                                                    <a
                                                        href={project.live_url}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="flex items-center gap-1 text-gray-300 hover:text-orange-400"
                                                    >
                                                        Live Demo
                                                        <ExternalLink size={13} />
                                                    </a>
                                                )}
                                            </div>

                                            <p className="text-xs text-gray-500 mt-4">
                                                Display Order: {project.display_order}
                                            </p>

                                            {/* Action Buttons */}
                                            <div className="flex gap-3 mt-5 pt-4 border-t border-gray-800">
                                                <button
                                                    onClick={() => handleEditProject(project)}
                                                    className="flex-1 flex items-center justify-center gap-2 bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white py-2 rounded-lg transition cursor-pointer"
                                                >
                                                    <Pencil size={15} />
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => handleDeleteProject(project.id)}
                                                    className="flex-1 flex items-center justify-center gap-2 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white py-2 rounded-lg transition cursor-pointer"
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

                        {/* Add / Edit Project Form */}
                        {showProjectForm && (
                            <div className="mt-8 border border-orange-500/30 bg-[#090d18] rounded-xl p-5 sm:p-7">
                                <div className="flex items-center justify-between gap-3 mb-7">
                                    <div>
                                        <h4 className="text-xl font-bold">
                                            {editingProject ? 'Edit Project' : 'Add New Project'}
                                        </h4>
                                        <p className="text-gray-400 text-sm mt-1">
                                            Enter your project information below.
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={handleCloseProjectForm}
                                        className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg cursor-pointer"
                                    >
                                        <X size={21} />
                                    </button>
                                </div>

                                <form onSubmit={handleProjectSubmit}>
                                    {projectError && (
                                        <div className="mb-5 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg p-4 text-sm">
                                            {projectError}
                                        </div>
                                    )}

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        {/* Project Title */}
                                        <div className="md:col-span-2">
                                            <label className="block text-sm text-gray-400 mb-2">
                                                Project Title *
                                            </label>
                                            <input
                                                type="text"
                                                name="title"
                                                value={projectForm.title}
                                                onChange={handleProjectChange}
                                                required
                                                maxLength={200}
                                                placeholder="Enter project title"
                                                className="w-full bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                                            />
                                        </div>

                                        {/* Description */}
                                        <div className="md:col-span-2">
                                            <label className="block text-sm text-gray-400 mb-2">
                                                Project Description *
                                            </label>
                                            <textarea
                                                name="description"
                                                value={projectForm.description}
                                                onChange={handleProjectChange}
                                                required
                                                rows="5"
                                                placeholder="Describe your project..."
                                                className="w-full bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500 resize-y"
                                            />
                                        </div>

                                        {/* Technologies */}
                                        <div className="md:col-span-2">
                                            <label className="block text-sm text-gray-400 mb-2">
                                                Technologies / Skills
                                            </label>
                                            <select
                                                multiple
                                                value={projectForm.technologies.map(String)}
                                                onChange={handleTechnologyChange}
                                                className="w-full min-h-36 bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                                            >
                                                {skills.map((skill) => (
                                                    <option
                                                        key={skill.id}
                                                        value={skill.id}
                                                        className="py-2"
                                                    >
                                                        {skill.name} ({skill.category})
                                                    </option>
                                                ))}
                                            </select>
                                            <p className="text-xs text-gray-500 mt-2">
                                                Hold Ctrl (Windows) and select multiple technologies.
                                            </p>
                                        </div>

                                        {/* GitHub URL */}
                                        <div>
                                            <label className="block text-sm text-gray-400 mb-2">
                                                GitHub URL
                                            </label>
                                            <input
                                                type="url"
                                                name="github_url"
                                                value={projectForm.github_url}
                                                onChange={handleProjectChange}
                                                placeholder="https://github.com/username/project"
                                                className="w-full bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                                            />
                                        </div>

                                        {/* Live URL */}
                                        <div>
                                            <label className="block text-sm text-gray-400 mb-2">
                                                Live Project URL
                                            </label>
                                            <input
                                                type="url"
                                                name="live_url"
                                                value={projectForm.live_url}
                                                onChange={handleProjectChange}
                                                placeholder="https://example.com"
                                                className="w-full bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                                            />
                                        </div>

                                        {/* Display Order */}
                                        <div>
                                            <label className="block text-sm text-gray-400 mb-2">
                                                Display Order
                                            </label>
                                            <input
                                                type="number"
                                                min="0"
                                                name="display_order"
                                                value={projectForm.display_order}
                                                onChange={handleProjectChange}
                                                className="w-full bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                                            />
                                        </div>

                                        {/* Featured */}
                                        <div className="flex items-center pt-7">
                                            <label className="flex items-center gap-3 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    name="is_featured"
                                                    checked={projectForm.is_featured}
                                                    onChange={handleProjectChange}
                                                    className="w-5 h-5 accent-orange-500"
                                                />
                                                <span className="text-sm text-gray-300">
                                                    Mark as Featured Project
                                                </span>
                                            </label>
                                        </div>

                                        {/* Project Image */}
                                        <div className="md:col-span-2">
                                            <label className="block text-sm text-gray-400 mb-2">
                                                Project Image
                                            </label>

                                            {editingProject?.image && !projectImage && (
                                                <div className="mb-4">
                                                    <img
                                                        src={getMediaUrl(editingProject.image)}
                                                        alt="Current Project"
                                                        className="w-full max-w-xs h-40 object-cover rounded-lg border border-gray-700"
                                                    />
                                                    <p className="text-xs text-gray-500 mt-2">
                                                        Current image. Choose another image to replace it.
                                                    </p>
                                                </div>
                                            )}

                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={(event) => {
                                                    setProjectImage(
                                                        event.target.files[0] || null
                                                    )
                                                }}
                                                className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-orange-500/10 file:text-orange-400 hover:file:bg-orange-500/20 file:cursor-pointer"
                                            />

                                            {projectImage && (
                                                <p className="text-xs text-green-400 mt-2">
                                                    Selected: {projectImage.name}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Form Buttons */}
                                    <div className="flex flex-col sm:flex-row justify-end gap-3 mt-8 pt-5 border-t border-gray-800">
                                        <button
                                            type="button"
                                            onClick={handleCloseProjectForm}
                                            className="px-5 py-3 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 transition cursor-pointer"
                                        >
                                            Cancel
                                        </button>

                                        <button
                                            type="submit"
                                            disabled={projectSaving}
                                            className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed font-semibold transition cursor-pointer"
                                        >
                                            {projectSaving ? (
                                                <>
                                                    <RefreshCw size={18} className="animate-spin" />
                                                    Saving Project...
                                                </>
                                            ) : (
                                                <>
                                                    <Save size={18} />
                                                    {editingProject ? 'Update Project' : 'Save Project'}
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}
                    </section>
                )}

                {/* Profile Management */}
                {activeSection === 'profile' && (
                    <div className="mt-8 bg-[#111827] border border-gray-800 rounded-2xl p-6 sm:p-8">

                        <div className="flex items-center gap-3 mb-7">
                            <div className="w-11 h-11 rounded-xl bg-orange-500/10 flex items-center justify-center">
                                <UserRound className="text-orange-500" size={23} />
                            </div>

                            <div>
                                <h3 className="text-xl font-bold">
                                    Profile Management
                                </h3>
                                <p className="text-gray-400 text-sm">
                                    Update your public portfolio information.
                                </p>
                            </div>
                        </div>

                        {profileLoading ? (
                            <div className="text-center py-12 text-orange-400">
                                <RefreshCw className="animate-spin mx-auto mb-3" size={26} />
                                Loading profile...
                            </div>
                        ) : profileError && !profile ? (
                            <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl p-5">
                                <p>{profileError}</p>
                                <button
                                    onClick={fetchProfile}
                                    className="mt-3 underline cursor-pointer"
                                >
                                    Try Again
                                </button>
                            </div>
                        ) : profile ? (
                            <form onSubmit={handleProfileSubmit}>

                                {profileError && (
                                    <div className="mb-5 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg p-4 text-sm">
                                        {profileError}
                                    </div>
                                )}

                                {profileSuccess && (
                                    <div className="mb-5 bg-green-500/10 border border-green-500/20 text-green-400 rounded-lg p-4 text-sm">
                                        {profileSuccess}
                                    </div>
                                )}

                                {/* Avatar */}
                                <div className="mb-8 flex flex-col sm:flex-row items-center gap-5">
                                    <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-orange-500/40 bg-[#090d18] flex items-center justify-center">
                                        {avatarFile ? (
                                            <img
                                                src={URL.createObjectURL(avatarFile)}
                                                alt="Selected Avatar"
                                                className="w-full h-full object-cover"
                                            />
                                        ) : profile.avatar ? (
                                            <img
                                                src={getMediaUrl(profile.avatar)}
                                                alt="Profile Avatar"
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <UserRound size={45} className="text-gray-500" />
                                        )}
                                    </div>

                                    <div className="text-center sm:text-left">
                                        <h4 className="font-semibold mb-2">
                                            Profile Avatar
                                        </h4>

                                        <label className="inline-flex items-center gap-2 bg-orange-500/10 text-orange-400 hover:bg-orange-500 hover:text-white px-4 py-2 rounded-lg transition cursor-pointer">
                                            <Camera size={17} />
                                            Choose Image
                                            <input
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={(event) => {
                                                    setAvatarFile(event.target.files[0] || null)
                                                }}
                                            />
                                        </label>

                                        <p className="text-xs text-gray-500 mt-2">
                                            Select a new profile image.
                                        </p>
                                    </div>
                                </div>

                                {/* Personal Information */}
                                <div className="mb-8">
                                    <h4 className="text-orange-400 font-semibold mb-5">
                                        Personal Information
                                    </h4>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-sm text-gray-400 mb-2">
                                                Full Name
                                            </label>
                                            <input
                                                type="text"
                                                name="full_name"
                                                value={profile.full_name || ''}
                                                onChange={handleProfileChange}
                                                required
                                                className="w-full bg-[#090d18] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm text-gray-400 mb-2">
                                                Professional Headline
                                            </label>
                                            <input
                                                type="text"
                                                name="headline"
                                                value={profile.headline || ''}
                                                onChange={handleProfileChange}
                                                required
                                                className="w-full bg-[#090d18] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm text-gray-400 mb-2">
                                                Email Address
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={profile.email || ''}
                                                onChange={handleProfileChange}
                                                required
                                                className="w-full bg-[#090d18] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm text-gray-400 mb-2">
                                                Phone Number
                                            </label>
                                            <input
                                                type="text"
                                                name="phone"
                                                value={profile.phone || ''}
                                                onChange={handleProfileChange}
                                                className="w-full bg-[#090d18] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm text-gray-400 mb-2">
                                                Location
                                            </label>
                                            <input
                                                type="text"
                                                name="location"
                                                value={profile.location || ''}
                                                onChange={handleProfileChange}
                                                className="w-full bg-[#090d18] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm text-gray-400 mb-2">
                                                Years of Experience
                                            </label>
                                            <input
                                                type="number"
                                                min="0"
                                                name="years_of_experience"
                                                value={profile.years_of_experience ?? 0}
                                                onChange={handleProfileChange}
                                                className="w-full bg-[#090d18] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                                            />
                                        </div>
                                    </div>

                                    <div className="mt-5">
                                        <label className="block text-sm text-gray-400 mb-2">
                                            Biography
                                        </label>
                                        <textarea
                                            name="bio"
                                            rows="5"
                                            value={profile.bio || ''}
                                            onChange={handleProfileChange}
                                            className="w-full bg-[#090d18] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500 resize-y"
                                        />
                                    </div>
                                </div>

                                {/* Social Links */}
                                <div className="mb-8">
                                    <h4 className="text-orange-400 font-semibold mb-5">
                                        Social Links & Website
                                    </h4>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-sm text-gray-400 mb-2">
                                                GitHub URL
                                            </label>
                                            <input
                                                type="url"
                                                name="github_url"
                                                value={profile.github_url || ''}
                                                onChange={handleProfileChange}
                                                className="w-full bg-[#090d18] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm text-gray-400 mb-2">
                                                LinkedIn URL
                                            </label>
                                            <input
                                                type="url"
                                                name="linkedin_url"
                                                value={profile.linkedin_url || ''}
                                                onChange={handleProfileChange}
                                                className="w-full bg-[#090d18] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                                            />
                                        </div>

                                        <div className="md:col-span-2">
                                            <label className="block text-sm text-gray-400 mb-2">
                                                Personal Website
                                            </label>
                                            <input
                                                type="url"
                                                name="website_url"
                                                value={profile.website_url || ''}
                                                onChange={handleProfileChange}
                                                className="w-full bg-[#090d18] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Resume */}
                                <div className="mb-8">
                                    <h4 className="text-orange-400 font-semibold mb-4">
                                        Resume / CV
                                    </h4>

                                    {profile.resume && (
                                        <a
                                            href={getMediaUrl(profile.resume)}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 text-sm mb-4"
                                        >
                                            <FileText size={17} />
                                            View Current Resume
                                        </a>
                                    )}

                                    <div>
                                        <label className="block text-sm text-gray-400 mb-2">
                                            Upload New Resume
                                        </label>
                                        <input
                                            type="file"
                                            accept=".pdf,.doc,.docx"
                                            onChange={(event) => {
                                                setResumeFile(event.target.files[0] || null)
                                            }}
                                            className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-orange-500/10 file:text-orange-400 hover:file:bg-orange-500/20 file:cursor-pointer"
                                        />

                                        {resumeFile && (
                                            <p className="text-xs text-green-400 mt-2">
                                                Selected: {resumeFile.name}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Availability */}
                                <div className="mb-8">
                                    <label className="flex items-center gap-3 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            name="is_available"
                                            checked={Boolean(profile.is_available)}
                                            onChange={handleProfileChange}
                                            className="w-5 h-5 accent-orange-500"
                                        />
                                        <span className="text-sm text-gray-300">
                                            Available for work
                                        </span>
                                    </label>
                                </div>

                                {/* Save Button */}
                                <div className="flex justify-end">
                                    <button
                                        type="submit"
                                        disabled={profileSaving}
                                        className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed px-6 py-3 rounded-lg font-semibold transition cursor-pointer"
                                    >
                                        {profileSaving ? (
                                            <>
                                                <RefreshCw size={18} className="animate-spin" />
                                                Saving Profile...
                                            </>
                                        ) : (
                                            <>
                                                <Save size={18} />
                                                Save Profile
                                            </>
                                        )}
                                    </button>
                                </div>

                            </form>
                        ) : null}

                    </div>
                )}

                {/* Refresh Dashboard */}
                {activeSection === 'dashboard' && (
                    <div className="mt-8 flex justify-end">
                        <button
                            onClick={() => {
                                fetchDashboard()
                                fetchProfile()
                                fetchProjects()
                                fetchSkills()
                            }}
                            disabled={loading || profileLoading || projectLoading}
                            className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 px-5 py-3 rounded-lg font-semibold transition cursor-pointer"
                        >
                            <RefreshCw size={17} />
                            Refresh Dashboard
                        </button>
                    </div>
                )}

            </main>
        </div>
    )
}

export default AdminDashboard

