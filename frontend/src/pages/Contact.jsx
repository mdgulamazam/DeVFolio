
import { useState } from 'react'
import {
    Mail,
    MapPin,
    Phone,
    Code2,
    BriefcaseBusiness,
    Send,
    MessageCircle,
} from 'lucide-react'

import api from '../services/api'

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    })

    const [isSending, setIsSending] = useState(false)
    const [successMessage, setSuccessMessage] = useState('')
    const [errorMessage, setErrorMessage] = useState('')

    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value,
        })
    }

    const handleSubmit = async (event) => {
        event.preventDefault()

        setIsSending(true)
        setSuccessMessage('')
        setErrorMessage('')

        try {
            const response = await api.post('/contact/', formData)

            setSuccessMessage(
                response.data.message || 'Your message sent successfully!'
            )

            setFormData({
                name: '',
                email: '',
                subject: '',
                message: '',
            })
        } catch (error) {
            console.error('Contact form error:', error)

            setErrorMessage(
                error.response?.data?.message ||
                'Failed to send your message. Please try again.'
            )
        } finally {
            setIsSending(false)
        }
    }

    return (
        <section className="min-h-screen bg-gray-900 px-6 py-20">
            <div className="max-w-7xl mx-auto">

                {/* Page Heading */}
                <div className="text-center mb-16">
                    <p className="text-orange-500 font-semibold mb-3">
                        GET IN TOUCH
                    </p>

                    <h1 className="text-4xl sm:text-5xl font-bold text-white">
                        Contact <span className="text-orange-500">Me</span>
                    </h1>

                    <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
                        Have a project in mind or want to work together?
                        Feel free to send me a message.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">

                    {/* Contact Information */}
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-4">
                            Let's Talk
                        </h2>

                        <p className="text-gray-400 leading-7 mb-8">
                            I am interested in new opportunities, collaborations
                            and exciting web development projects.
                        </p>

                        <div className="space-y-6">

                            {/* Email */}
                            <div className="flex items-center gap-4 bg-gray-950 border border-gray-800 rounded-xl p-5">
                                <div className="bg-orange-500/10 p-3 rounded-lg">
                                    <Mail className="text-orange-500" size={24} />
                                </div>

                                <div>
                                    <h3 className="text-white font-semibold">Email</h3>
                                    <p className="text-gray-400 text-sm">
                                        gulamazam.985@gmail.com
                                    </p>
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="flex items-center gap-4 bg-gray-950 border border-gray-800 rounded-xl p-5">
                                <div className="bg-orange-500/10 p-3 rounded-lg">
                                    <Phone className="text-orange-500" size={24} />
                                </div>

                                <div>
                                    <h3 className="text-white font-semibold">Phone</h3>
                                    <p className="text-gray-400 text-sm">
                                        +8801911636462
                                    </p>
                                </div>
                            </div>

                            {/* Location */}
                            <div className="flex items-center gap-4 bg-gray-950 border border-gray-800 rounded-xl p-5">
                                <div className="bg-orange-500/10 p-3 rounded-lg">
                                    <MapPin className="text-orange-500" size={24} />
                                </div>

                                <div>
                                    <h3 className="text-white font-semibold">Location</h3>
                                    <p className="text-gray-400 text-sm">
                                        Bangladesh
                                    </p>
                                </div>
                            </div>

                        </div>

                        {/* Social Links */}
                        <div className="mt-10">
                            <h3 className="text-white font-semibold mb-4">
                                Connect With Me
                            </h3>

                            <div className="flex gap-4">
                                <a
                                    href="#"
                                    aria-label="GitHub profile link"
                                    className="bg-gray-950 border border-gray-800 p-3 rounded-lg text-gray-300 hover:text-orange-500 hover:border-orange-500 transition"
                                >
                                    <Code2 size={23} />
                                </a>

                                <a
                                    href="#"
                                    aria-label="LinkedIn profile link"
                                    className="bg-gray-950 border border-gray-800 p-3 rounded-lg text-gray-300 hover:text-orange-500 hover:border-orange-500 transition"
                                >
                                    <BriefcaseBusiness size={23} />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-gray-950 border border-gray-800 rounded-2xl p-7 sm:p-9">

                        <div className="flex items-center gap-3 mb-7">
                            <MessageCircle className="text-orange-500" size={28} />

                            <h2 className="text-2xl font-bold text-white">
                                Send Me a Message
                            </h2>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">

                            {/* Success Message */}
                            {successMessage && (
                                <div
                                    role="status"
                                    className="bg-green-500/10 border border-green-500/30 text-green-400 p-4 rounded-lg"
                                >
                                    {successMessage}
                                </div>
                            )}

                            {/* Error Message */}
                            {errorMessage && (
                                <div
                                    role="alert"
                                    className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-lg"
                                >
                                    {errorMessage}
                                </div>
                            )}

                            {/* Name */}
                            <div>
                                <label className="block text-gray-300 text-sm mb-2">
                                    Your Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    required
                                    className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-orange-500 transition"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-gray-300 text-sm mb-2">
                                    Your Email
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    required
                                    className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-orange-500 transition"
                                />
                            </div>

                            {/* Subject */}
                            <div>
                                <label className="block text-gray-300 text-sm mb-2">
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="Enter message subject"
                                    required
                                    className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-orange-500 transition"
                                />
                            </div>

                            {/* Message */}
                            <div>
                                <label className="block text-gray-300 text-sm mb-2">
                                    Your Message
                                </label>

                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Write your message..."
                                    rows="5"
                                    required
                                    className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-orange-500 transition resize-none"
                                />
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={isSending}
                                className=" cursor-pointer w-full flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 disabled:bg-orange-500/50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition"
                            >
                                {isSending ? 'Sending...' : 'Send Message'}

                                <Send size={18} />
                            </button>

                        </form>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Contact
