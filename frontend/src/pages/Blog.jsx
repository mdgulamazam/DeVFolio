
import { useEffect, useState } from 'react'
import { CalendarDays, Clock, ArrowRight, BookOpen, Tag } from 'lucide-react'
import api from '../services/api'
import { Link } from 'react-router-dom'

const Blog = () => {
    const [posts, setPosts] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                setIsLoading(true)
                setError('')

                const response = await api.get('/blog/posts/')

                setPosts(response.data.results || response.data)
            } catch (err) {
                console.error('Blog API Error:', err)
                setError('Failed to load blog posts. Please try again later.')
            } finally {
                setIsLoading(false)
            }
        }

        fetchPosts()
    }, [])

    const formatDate = (date) => {
        if (!date) return 'Date unavailable'

        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        })
    }

    return (
        <section className="min-h-screen bg-gray-900 px-6 py-20">
            <div className="max-w-7xl mx-auto">

                <div className="text-center mb-16">
                    <p className="text-orange-500 font-semibold mb-3">
                        MY BLOG
                    </p>

                    <h1 className="text-4xl sm:text-5xl font-bold text-white">
                        Latest <span className="text-orange-500">Articles</span>
                    </h1>

                    <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
                        Explore my thoughts, tutorials and experiences
                        about web development and programming.
                    </p>
                </div>

                {isLoading && (
                    <div className="text-center py-20">
                        <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-5"></div>
                        <p className="text-gray-400">Loading blog posts...</p>
                    </div>
                )}

                {!isLoading && error && (
                    <div className="text-center bg-red-500/10 border border-red-500/30 rounded-xl p-8">
                        <p className="text-red-400">{error}</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="mt-5 bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg transition"
                        >
                            Try Again
                        </button>
                    </div>
                )}

                {!isLoading && !error && posts.length === 0 && (
                    <div className="text-center py-20">
                        <BookOpen size={48} className="text-orange-500 mx-auto mb-4" />
                        <h2 className="text-2xl text-white font-bold">
                            No Blog Posts Found
                        </h2>
                        <p className="text-gray-400 mt-3">
                            New articles will be available soon.
                        </p>
                    </div>
                )}

                {!isLoading && !error && posts.length > 0 && (
                    <>
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl font-bold text-white">
                                All Articles
                            </h2>

                            <span className="text-orange-500 text-sm">
                                {posts.length} Articles
                            </span>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {posts.map((post) => (
                                <article
                                    key={post.id}
                                    className="bg-gray-950 border border-gray-800 rounded-2xl overflow-hidden hover:border-orange-500/50 transition duration-300 flex flex-col"
                                >
                                    <div className="h-48 bg-gradient-to-br from-gray-800 to-gray-950 flex items-center justify-center">
                                        {post.cover_image ? (
                                            <img
                                                src={post.cover_image}
                                                alt={post.title}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <BookOpen size={55} className="text-orange-500" />
                                        )}
                                    </div>

                                    <div className="p-6 flex flex-col flex-1">
                                        <span className="text-orange-500 text-sm font-semibold mb-3">
                                            {post.category_name || 'General'}
                                        </span>

                                        <h2 className="text-xl font-bold text-white mb-3 hover:text-orange-500 transition">
                                            {post.title}
                                        </h2>

                                        <p className="text-gray-400 text-sm leading-7 mb-5">
                                            {post.excerpt || post.content?.slice(0, 150)}
                                        </p>

                                        <div className="flex flex-wrap gap-2 mb-5">
                                            {post.tags?.map((tag) => (
                                                <span
                                                    key={tag.id}
                                                    className="flex items-center gap-1 text-xs bg-gray-800 text-gray-300 px-3 py-1 rounded-full"
                                                >
                                                    <Tag size={12} />
                                                    {tag.name}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="flex items-center justify-between text-gray-500 text-xs border-t border-gray-800 pt-4 mt-auto">
                                            <span className="flex items-center gap-1">
                                                <CalendarDays size={14} />
                                                {formatDate(post.published_at)}
                                            </span>

                                            <span className="flex items-center gap-1">
                                                <Clock size={14} />
                                                {post.reading_time} min read
                                            </span>
                                        </div>

                                        <Link
                                            to={`/blog/${post.id}`}
                                            className="mt-5 text-orange-500 font-semibold text-sm flex items-center gap-2 hover:text-orange-400 transition"
                                        >
                                            Read More
                                            <ArrowRight size={16} />
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </>
                )}

            </div>
        </section>
    )
}

export default Blog
