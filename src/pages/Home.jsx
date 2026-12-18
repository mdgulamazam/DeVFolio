
import { Link } from 'react-router-dom'
import {
    Code2,
    BriefcaseBusiness,
    ArrowRight,
    Terminal,
} from 'lucide-react'

const Home = () => {
    return (
        <section className="min-h-[calc(100vh-80px)] flex items-center bg-gray-900 px-6">
            <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center py-16">

                {/* Hero Content */}
                <div>
                    <div className="inline-flex items-center gap-2 border border-orange-500/30 bg-orange-500/10 text-orange-400 px-4 py-2 rounded-full text-sm mb-6">
                        <Terminal size={16} />
                        Welcome to my developer portfolio
                    </div>

                    <p className="text-gray-400 text-lg mb-3">
                        Hello, I'm
                    </p>

                    {/* Attractive Name Design */}
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                        <span className="block bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500 bg-clip-text text-transparent drop-shadow-lg">
                            Md. Gulam Azam
                        </span>

                        <span className="block text-white mt-4">
                            Full Stack Web
                        </span>

                        <span className="block text-orange-500 mt-2">
                            Developer.
                        </span>
                    </h1>

                    <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-300 rounded-full mt-5"></div>

                    <p className="text-gray-400 text-lg leading-relaxed mt-6 max-w-xl">
                        I build modern, responsive and user-friendly web applications
                        using Python, Django, React and PostgreSQL.
                    </p>

                    <div className="flex flex-wrap gap-4 mt-8">
                        <Link
                            to="/projects"
                            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition"
                        >
                            View Projects
                            <ArrowRight size={18} />
                        </Link>

                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 border border-gray-600 hover:border-orange-500 text-white px-6 py-3 rounded-lg font-semibold transition"
                        >
                            Contact Me
                        </Link>
                    </div>

                    {/* Social Links */}
                    <div className="flex items-center gap-5 mt-10">
                        <a
                            href="https://github.com/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="GitHub"
                            className="text-gray-400 hover:text-orange-500 transition"
                        >
                            <Code2 size={25} />
                        </a>

                        <a
                            href="https://linkedin.com/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="LinkedIn"
                            className="text-gray-400 hover:text-orange-500 transition"
                        >
                            <BriefcaseBusiness size={25} />
                        </a>
                    </div>
                </div>

                {/* Developer Terminal Card */}
                <div className="bg-gray-950 border border-gray-800 rounded-2xl shadow-2xl overflow-hidden">

                    <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-800">
                        <span className="w-3 h-3 rounded-full bg-red-500"></span>
                        <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                        <span className="w-3 h-3 rounded-full bg-green-500"></span>

                        <span className="text-gray-500 text-sm ml-3">
                            developer@devfolio:~
                        </span>
                    </div>

                    <div className="p-6 sm:p-8 font-mono text-sm sm:text-base space-y-5">

                        <p className="text-green-400">$ whoami</p>

                        <p className="text-white">Md. Gulam Azam</p>

                        <p className="text-green-400">$ profession</p>

                        <p className="text-white">Full Stack Web Developer</p>

                        <p className="text-green-400">$ tech-stack --list</p>

                        <div className="space-y-2">
                            <p>
                                <span className="text-orange-400">Frontend:</span>{' '}
                                <span className="text-gray-300">
                                    React, JavaScript, Tailwind
                                </span>
                            </p>

                            <p>
                                <span className="text-orange-400">Backend:</span>{' '}
                                <span className="text-gray-300">
                                    Python, Django, DRF
                                </span>
                            </p>

                            <p>
                                <span className="text-orange-400">Database:</span>{' '}
                                <span className="text-gray-300">PostgreSQL</span>
                            </p>
                        </div>

                        <p className="text-green-400">$ status</p>

                        <p className="text-white">
                            <span className="text-green-400">●</span>{' '}
                            Ready to build something great!
                        </p>

                        <p className="text-orange-400 animate-pulse">
                            $ <span className="text-white">_</span>
                        </p>

                    </div>
                </div>

            </div>
        </section>
    )
}

export default Home
