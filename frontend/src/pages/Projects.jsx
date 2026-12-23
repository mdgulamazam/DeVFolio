
import {
    FolderCode,
    Monitor,
    Server,
    Layers,
    Database,
    Code2,
    ExternalLink,
} from 'lucide-react'

const projects = [
    {
        title: 'SnippetVault',
        category: 'Frontend & Backend',
        type: 'Full Stack',
        description:
            'A full-stack application for creating, managing and organizing reusable code snippets.',
        technologies: ['React', 'JavaScript', 'CSS', 'Python', 'Django', 'DRF', 'PostgreSQL'],
        icon: Layers,
        github: 'https://github.com/mdgulamazam/SNIPPETVAULT.git',
    },
    {
        title: 'Devfolio',
        category: 'Frontend & Backend',
        type: 'Full Stack',
        description:
            'A responsive developer portfolio website featuring professional profiles, project showcases, an interactive blog, a contact form, and a secure admin dashboard for easy content management.',
        technologies: ['React', 'JavaScript', 'CSS', 'Python', 'Django', 'DRF', 'PostgreSQL'],
        icon: Layers,
        github: 'https://github.com/mdgulamazam/DeVFolio.git',
    },

    {
        title: 'Tripmate',
        category: 'Frontend & Backend',
        type: 'Full Stack',
        description:
            'A travel-related web application designed to help users explore and manage travel information.',
        technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Python', 'Django', 'DRF', 'PostgreSQL'],
        icon: Layers,
        github: 'https://github.com/mdgulamazam/Tripmate.git',
    },
    {
        title: 'Session Management',
        category: 'Frontend & Backend',
        type: 'Full Stack',
        description:
            'A web application implementing user authentication and session management functionality.',
        technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Python', 'Django', 'DRF', 'PostgreSQL'],
        icon: Layers,
        github: 'https://github.com/mdgulamazam/Session-Management.git',
    },
    {
        title: 'EBOOK',
        category: 'Frontend Development',
        type: 'Frontend',
        description:
            'A frontend project focused on presenting an attractive and user-friendly eBook interface.',
        technologies: ['HTML', 'CSS', 'JavaScript'],
        icon: Monitor,
        github: 'https://github.com/mdgulamazam/EBOOK.git',
    },
    {
        title: 'Business Inventory',
        category: 'Backend Development',
        type: 'Backend',
        description:
            'A backend application for managing business inventory data and operations.',
        technologies: ['Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'HTML', 'CSS'],
        icon: Server,
        github: 'https://github.com/mdgulamazam/BUSINESS-INVENTORY.git',
    },
]

const technologyGroups = [
    {
        title: 'Frontend Technologies',
        icon: Monitor,
        technologies: ['JavaScript', 'React', 'Tailwind CSS', 'HTML', 'CSS',],
    },
    {
        title: 'Backend Technologies',
        icon: Server,
        technologies: ['Python', 'Django', 'Django REST Framework (DRF)'],
    },
    {
        title: 'Database Technologies',
        icon: Database,
        technologies: ['PostgreSQL', 'SQLite'],
    },
]

const Projects = () => {
    return (
        <section className="min-h-screen bg-gray-900 px-6 py-20">
            <div className="max-w-7xl mx-auto">

                {/* Page Heading */}
                <div className="text-center mb-14">
                    <p className="text-orange-500 font-semibold mb-3">
                        MY DEVELOPMENT WORK
                    </p>

                    <h1 className="text-4xl sm:text-5xl font-bold text-white">
                        My <span className="text-orange-500">Projects</span>
                    </h1>

                    <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
                        A collection of my frontend, backend and full-stack development projects.
                    </p>
                </div>

                {/* Project Cards */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project) => {
                        const Icon = project.icon

                        return (
                            <div
                                key={project.title}
                                className="group bg-gray-950 border border-gray-800 rounded-2xl overflow-hidden hover:border-orange-500/60 transition duration-300 hover:-translate-y-2"
                            >
                                {/* Project Visual */}
                                <div className="h-48 bg-gradient-to-br from-gray-800 via-gray-900 to-orange-950 flex items-center justify-center">
                                    <Icon
                                        size={65}
                                        className="text-orange-500 group-hover:scale-110 transition duration-300"
                                    />
                                </div>

                                {/* Project Details */}
                                <div className="p-6">
                                    <div className="flex items-center justify-between gap-2 mb-4">
                                        <span className="text-orange-400 text-xs font-semibold bg-orange-500/10 px-3 py-1.5 rounded-full">
                                            {project.category}
                                        </span>

                                        <span className="text-gray-400 text-xs">
                                            {project.type}
                                        </span>
                                    </div>

                                    <h2 className="text-xl font-bold text-white mb-3">
                                        {project.title}
                                    </h2>

                                    <p className="text-gray-400 text-sm leading-7 min-h-20">
                                        {project.description}
                                    </p>

                                    {/* Technologies */}
                                    <div className="flex flex-wrap gap-2 mt-5">
                                        {project.technologies.map((technology) => (
                                            <span
                                                key={technology}
                                                className="text-xs bg-gray-800 text-gray-300 px-3 py-1.5 rounded-full"
                                            >
                                                {technology}
                                            </span>
                                        ))}
                                    </div>

                                    {/* GitHub Link */}
                                    <div className="mt-7 pt-5 border-t border-gray-800">
                                        <a
                                            href={project.github || undefined}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`View ${project.title} on GitHub`}
                                            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition ${project.github
                                                ? 'bg-orange-500 hover:bg-orange-600 text-white'
                                                : 'bg-gray-800 text-gray-500 cursor-not-allowed'
                                                }`}
                                            onClick={(event) => {
                                                if (!project.github) event.preventDefault()
                                            }}
                                        >
                                            <Code2 size={18} />
                                            GitHub Repository
                                            <ExternalLink size={15} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>

                {/* Technology Stack */}
                <div className="mt-24">
                    <div className="text-center mb-12">
                        <p className="text-orange-500 font-semibold mb-3">
                            WHAT I WORK WITH
                        </p>

                        <h2 className="text-3xl sm:text-4xl font-bold text-white">
                            My Technology <span className="text-orange-500">Stack</span>
                        </h2>

                        <p className="text-gray-400 mt-4">
                            Technologies and tools I use for web development.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {technologyGroups.map((group) => {
                            const Icon = group.icon

                            return (
                                <div
                                    key={group.title}
                                    className="bg-gray-950 border border-gray-800 rounded-2xl p-7 hover:border-orange-500/50 transition"
                                >
                                    <div className="flex items-center gap-3 mb-6">
                                        <Icon size={28} className="text-orange-500" />

                                        <h3 className="text-lg font-bold text-white">
                                            {group.title}
                                        </h3>
                                    </div>

                                    <div className="flex flex-wrap gap-3">
                                        {group.technologies.map((technology) => (
                                            <span
                                                key={technology}
                                                className="bg-gray-800 border border-gray-700 text-gray-300 px-4 py-2 rounded-lg text-sm hover:border-orange-500 hover:text-orange-400 transition"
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

            </div>
        </section>
    )
}

export default Projects
