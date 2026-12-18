
import { Link, NavLink } from 'react-router-dom'
import { Terminal, Menu, X } from 'lucide-react'
import { useState } from 'react'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Skills', path: '/skills' },
        { name: 'Projects', path: '/projects' },
        { name: 'Blog', path: '/blog' },
        { name: 'Contact', path: '/contact' },
    ]

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-gray-950/90 backdrop-blur-lg border-b border-gray-800">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <Terminal className="text-orange-500" size={28} />
                    <span className="text-xl font-bold text-white">
                        Dev<span className="text-orange-500">Folio</span>
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            className={({ isActive }) =>
                                `text-lg font-medium transition-colors ${isActive
                                    ? 'text-orange-500'
                                    : 'text-gray-300 hover:text-orange-500'
                                }`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </div>

                {/* Contact Button */}
                <Link
                    to="/contact"
                    className="hidden md:inline-block bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg text-base font-semibold transition-colors"
                >
                    Hire Me
                </Link>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-white"
                    aria-label="Toggle navigation"
                >
                    {isOpen ? <X size={26} /> : <Menu size={26} />}
                </button>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="md:hidden bg-gray-950 border-t border-gray-800 px-6 py-4 space-y-5">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) =>
                                `block text-lg font-medium ${isActive
                                    ? 'text-orange-500'
                                    : 'text-gray-300 hover:text-orange-500'
                                }`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </div>
            )}
        </nav>
    )
}

export default Navbar
