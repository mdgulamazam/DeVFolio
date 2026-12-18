
import { Code2, Database, Monitor } from 'lucide-react'

const About = () => {
    return (
        <section className="min-h-screen bg-gray-900 px-6 py-20">
            <div className="max-w-5xl mx-auto">

                <p className="text-orange-500 font-semibold mb-3">
                    GET TO KNOW ME
                </p>

                <h1 className="text-4xl sm:text-5xl font-bold text-white mb-8">
                    About <span className="text-orange-500">Me</span>
                </h1>

                <div className="bg-gray-950 border border-gray-800 rounded-2xl p-8">
                    <h2 className="text-2xl font-bold text-white mb-5">
                        Full Stack Web Developer
                    </h2>

                    <p className="text-gray-400 leading-8">
                        I am a passionate Full Stack Web Developer interested in
                        building modern, responsive and user-friendly web applications.
                        I work with frontend and backend technologies to create
                        complete web solutions.
                    </p>

                    <div className="grid sm:grid-cols-3 gap-6 mt-10">

                        <div className="bg-gray-900 p-6 rounded-xl">
                            <Monitor className="text-orange-500 mb-3" size={30} />
                            <h3 className="text-white font-semibold">Frontend</h3>
                            <p className="text-gray-400 text-sm mt-2">
                                React, JavaScript, Tailwind CSS
                            </p>
                        </div>

                        <div className="bg-gray-900 p-6 rounded-xl">
                            <Code2 className="text-orange-500 mb-3" size={30} />
                            <h3 className="text-white font-semibold">Backend</h3>
                            <p className="text-gray-400 text-sm mt-2">
                                Python, Django, Django REST Framework
                            </p>
                        </div>

                        <div className="bg-gray-900 p-6 rounded-xl">
                            <Database className="text-orange-500 mb-3" size={30} />
                            <h3 className="text-white font-semibold">Database</h3>
                            <p className="text-gray-400 text-sm mt-2">
                                PostgreSQL
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
