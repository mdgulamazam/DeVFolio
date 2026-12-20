
import { Code2, Server, Database, Wrench } from 'lucide-react'

const skillGroups = [
    {
        title: 'Frontend Development',
        icon: Code2,
        skills: [
            { name: 'HTML', level: 90 },
            { name: 'CSS', level: 85 },
            { name: 'JavaScript', level: 75 },
            { name: 'React', level: 70 },
            { name: 'Tailwind CSS', level: 85 },
        ],
    },
    {
        title: 'Backend Development',
        icon: Server,
        skills: [
            { name: 'Python', level: 85 },
            { name: 'Django', level: 80 },
            { name: 'Django REST Framework', level: 75 },
        ],
    },
    {
        title: 'Database',
        icon: Database,
        skills: [
            { name: 'PostgreSQL', level: 80 },
            { name: 'SQLite', level: 75 },
        ],
    },
    {
        title: 'Tools & Technologies',
        icon: Wrench,
        skills: [
            { name: 'Git & GitHub', level: 80 },
            { name: 'VS Code', level: 90 },
            { name: 'Antigravity IDE', level: 90 },
            { name: 'Postman', level: 80 },
        ],
    },
]

const Skills = () => {
    return (
        <section className="min-h-screen bg-gray-900 px-6 py-20">
            <div className="max-w-7xl mx-auto">

                <div className="text-center mb-14">
                    <p className="text-orange-500 font-semibold mb-3">
                        MY TECHNICAL EXPERTISE
                    </p>

                    <h1 className="text-4xl sm:text-5xl font-bold text-white">
                        My <span className="text-orange-500">Skills</span>
                    </h1>

                    <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
                        Technologies and tools I use to build modern web applications.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">

                    {skillGroups.map((group) => {
                        const Icon = group.icon

                        return (
                            <div
                                key={group.title}
                                className="bg-gray-950 border border-gray-800 rounded-2xl p-8"
                            >
                                <div className="flex items-center gap-3 mb-8">
                                    <Icon className="text-orange-500" size={30} />

                                    <h2 className="text-xl font-bold text-white">
                                        {group.title}
                                    </h2>
                                </div>

                                <div className="space-y-6">
                                    {group.skills.map((skill) => (
                                        <div key={skill.name}>
                                            <div className="flex justify-between mb-2">
                                                <span className="text-gray-300 font-medium">
                                                    {skill.name}
                                                </span>

                                                <span className="text-orange-500">
                                                    {skill.level}%
                                                </span>
                                            </div>

                                            <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-orange-500 rounded-full"
                                                    style={{ width: `${skill.level}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )
                    })}

                </div>
            </div>
        </section>
    )
}

export default Skills
