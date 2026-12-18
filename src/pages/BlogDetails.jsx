
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
    CalendarDays,
    Clock,
    ArrowLeft,
    BookOpen,
    Tag,
} from 'lucide-react'

import api from '../services/api'

const BlogDetails = () => {
    const { id } = useParams()

    const [post, setPost] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchPost = async () => {
            try {
                setIsLoading(true)
                setError('')

                const response = await api.get(`/blog/posts/${id}/`)
                setPost(response.data)
            } catch (err) {
                console.error('Blog Details Error:', err)
                setError('Failed to load this article. Please try again.')
            } finally {
                setIsLoading(false)
            }
        }

        fetchPost()
    }, [id])

    const formatDate = (date) => {
        if (!date) return 'Date unavailable'

        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        })
    }

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center">
                <p className="text-orange-500 text-lg">Loading article...</p>
            </div>
        )
    }

    if (error || !post) {
        return (
            <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center px-6 text-center">
                <h2 className="text-3xl font-bold text-white mb-4">
                    Article Not Found
                </h2>
                <p className="text-gray-400 mb-6">
                    {error || 'This article does not exist.'}
                </p>
                <Link
                    to="/blog"
                    className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg transition"
                >
                    Back to Blog
                </Link>
            </div>
        )
    }

    return (
        <section className="min-h-screen bg-gray-900 px-6 py-20">
            <article className="max-w-4xl mx-auto">

                <Link
                    to="/blog"
                    className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-400 mb-10 transition"
                >
                    <ArrowLeft size={18} />
                    Back to Blog
                </Link>

                <div className="mb-8">
                    <span className="text-orange-500 font-semibold">
                        {post.category_name || 'General'}
                    </span>

                    <h1 className="text-3xl sm:text-5xl font-bold text-white mt-4 leading-tight">
                        {post.title}
                    </h1>

                    <div className="flex flex-wrap gap-5 text-gray-400 text-sm mt-6">
                        <span className="flex items-center gap-2">
                            <CalendarDays size={16} />
                            {formatDate(post.published_at)}
                        </span>

                        <span className="flex items-center gap-2">
                            <Clock size={16} />
                            {post.reading_time} min read
                        </span>

                        <span className="flex items-center gap-2">
                            <BookOpen size={16} />
                            {post.views_count} views
                        </span>
                    </div>
                </div>

                {post.cover_image && (
                    <img
                        src={post.cover_image}
                        alt={post.title}
                        className="w-full max-h-[450px] object-cover rounded-2xl mb-10"
                    />
                )}

                {post.excerpt && (
                    <p className="text-xl text-gray-300 leading-8 mb-8 border-l-4 border-orange-500 pl-5">
                        {post.excerpt}
                    </p>
                )}

                <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6 sm:p-10">
                    <div className="text-gray-300 text-lg leading-9 whitespace-pre-line">
                        {post.content}
                    </div>

                    {post.tags?.length > 0 && (
                        <div className="border-t border-gray-800 mt-10 pt-6">
                            <h3 className="text-white font-semibold mb-4">
                                Related Tags
                            </h3>

                            <div className="flex flex-wrap gap-3">
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag.id}
                                        className="flex items-center gap-2 bg-gray-800 text-gray-300 px-4 py-2 rounded-full text-sm"
                                    >
                                        <Tag size={14} className="text-orange-500" />
                                        {tag.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="text-center mt-12">
                    <Link
                        to="/blog"
                        className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3 rounded-lg transition"
                    >
                        <ArrowLeft size={18} />
                        Back to All Articles
                    </Link>
                </div>

            </article>
        </section>
    )
}

export default BlogDetails
