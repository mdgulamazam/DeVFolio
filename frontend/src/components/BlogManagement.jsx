
import { useEffect, useState } from 'react'
import {
    BookOpen,
    Plus,
    Pencil,
    Trash2,
    X,
    Save,
    RefreshCw,
    ImagePlus,
    ExternalLink,
} from 'lucide-react'
import api from '../services/api'

const initialForm = {
    title: '',
    excerpt: '',
    content: '',
    category: '',
    tag_ids: [],
    status: 'draft',
    reading_time: 1,
}

const BlogManagement = () => {
    const [posts, setPosts] = useState([])
    const [categories, setCategories] = useState([])
    const [tags, setTags] = useState([])

    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)

    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    const [showForm, setShowForm] = useState(false)
    const [editingPost, setEditingPost] = useState(null)

    const [form, setForm] = useState(initialForm)
    const [coverImage, setCoverImage] = useState(null)

    const getHeaders = () => ({
        Authorization: `Bearer ${localStorage.getItem('access_token')}`,
    })

    const handleUnauthorized = () => {
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        localStorage.removeItem('admin_user')
        window.location.href = '/admin/login'
    }

    const getErrorMessage = (data) => {
        if (!data || typeof data !== 'object') {
            return 'Something went wrong. Please try again.'
        }

        return Object.entries(data)
            .map(([field, messages]) => {
                const detail = Array.isArray(messages)
                    ? messages.join(', ')
                    : String(messages)

                return `${field}: ${detail}`
            })
            .join(' | ')
    }

    const getMediaUrl = (path) => {
        if (!path) return ''

        if (path.startsWith('http')) return path

        return `${import.meta.env.VITE_API_URL}${path}`
    }

    // Fetch all blog data
    const fetchBlogData = async () => {
        setLoading(true)
        setError('')

        try {
            const headers = getHeaders()

            const [postResponse, categoryResponse, tagResponse] =
                await Promise.all([
                    api.get('/blog/posts/', { headers }),
                    api.get('/blog/categories/', { headers }),
                    api.get('/blog/tags/', { headers }),
                ])

            // Posts API uses pagination
            const postData = postResponse.data

            setPosts(
                Array.isArray(postData)
                    ? postData
                    : postData.results || []
            )

            setCategories(categoryResponse.data)
            setTags(tagResponse.data)

        } catch (err) {
            if (err.response?.status === 401) {
                handleUnauthorized()
                return
            }

            setError(
                getErrorMessage(err.response?.data) ||
                'Unable to load blog information.'
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchBlogData()
    }, [])

    const handleChange = (event) => {
        const { name, value } = event.target

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }))
    }

    const handleTagChange = (event) => {
        const selected = Array.from(
            event.target.selectedOptions,
            (option) => Number(option.value)
        )

        setForm((previous) => ({
            ...previous,
            tag_ids: selected,
        }))
    }

    const handleAdd = () => {
        setEditingPost(null)
        setForm(initialForm)
        setCoverImage(null)
        setError('')
        setSuccess('')
        setShowForm(true)
    }

    const handleEdit = (post) => {
        setEditingPost(post)

        setForm({
            title: post.title || '',
            excerpt: post.excerpt || '',
            content: post.content || '',
            category: post.category || '',
            tag_ids: (post.tags || []).map((tag) => tag.id),
            status: post.status || 'draft',
            reading_time: post.reading_time || 1,
        })

        setCoverImage(null)
        setError('')
        setSuccess('')
        setShowForm(true)

        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: 'smooth',
        })
    }

    const handleClose = () => {
        setShowForm(false)
        setEditingPost(null)
        setForm(initialForm)
        setCoverImage(null)
        setError('')
    }

    // Create or update post
    const handleSubmit = async (event) => {
        event.preventDefault()

        setSaving(true)
        setError('')
        setSuccess('')

        try {
            const formData = new FormData()

            formData.append('title', form.title)
            formData.append('excerpt', form.excerpt)
            formData.append('content', form.content)
            formData.append('category', form.category || '')
            formData.append('status', form.status)
            formData.append('reading_time', form.reading_time)

            form.tag_ids.forEach((id) => {
                formData.append('tag_ids', id)
            })

            if (coverImage) {
                formData.append('cover_image', coverImage)
            }

            if (editingPost) {
                await api.patch(
                    `/blog/posts/${editingPost.id}/`,
                    formData,
                    { headers: getHeaders() }
                )

                setSuccess('Blog post updated successfully!')

            } else {
                await api.post(
                    '/blog/posts/',
                    formData,
                    { headers: getHeaders() }
                )

                setSuccess('Blog post created successfully!')
            }

            await fetchBlogData()

            setShowForm(false)
            setEditingPost(null)
            setForm(initialForm)
            setCoverImage(null)

        } catch (err) {
            if (err.response?.status === 401) {
                handleUnauthorized()
                return
            }

            setError(
                getErrorMessage(err.response?.data) ||
                'Unable to save blog post.'
            )
        } finally {
            setSaving(false)
        }
    }

    // Delete post
    const handleDelete = async (postId) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this blog post?'
        )

        if (!confirmed) return

        setError('')
        setSuccess('')

        try {
            await api.delete(
                `/blog/posts/${postId}/`,
                { headers: getHeaders() }
            )

            setSuccess('Blog post deleted successfully!')
            await fetchBlogData()

        } catch (err) {
            if (err.response?.status === 401) {
                handleUnauthorized()
                return
            }

            setError(
                getErrorMessage(err.response?.data) ||
                'Unable to delete blog post.'
            )
        }
    }

    return (
        <section className="mt-8 bg-[#111827] border border-gray-800 rounded-2xl p-6 sm:p-8">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">

                <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-orange-500/10 flex items-center justify-center">
                        <BookOpen className="text-orange-500" size={23} />
                    </div>

                    <div>
                        <h3 className="text-xl font-bold">
                            Blog Management
                        </h3>

                        <p className="text-gray-400 text-sm">
                            Create, edit and manage your blog posts.
                        </p>
                    </div>
                </div>

                <button
                    onClick={handleAdd}
                    className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 px-5 py-3 rounded-lg font-semibold transition cursor-pointer"
                >
                    <Plus size={18} />
                    Add New Post
                </button>

            </div>

            {/* Messages */}
            {error && (
                <div className="mb-5 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg p-4 text-sm flex justify-between gap-3">
                    <span>{error}</span>
                    <button onClick={() => setError('')}>
                        <X size={18} />
                    </button>
                </div>
            )}

            {success && (
                <div className="mb-5 bg-green-500/10 border border-green-500/20 text-green-400 rounded-lg p-4 text-sm flex justify-between gap-3">
                    <span>{success}</span>
                    <button onClick={() => setSuccess('')}>
                        <X size={18} />
                    </button>
                </div>
            )}

            {/* Loading */}
            {loading ? (
                <div className="text-center py-12 text-orange-400">
                    <RefreshCw
                        className="animate-spin mx-auto mb-3"
                        size={26}
                    />
                    Loading blog posts...
                </div>
            ) : posts.length === 0 ? (
                <div className="text-center py-14 border border-dashed border-gray-700 rounded-xl">
                    <BookOpen
                        size={42}
                        className="mx-auto text-gray-600 mb-4"
                    />

                    <h4 className="text-lg font-semibold">
                        No Blog Posts Found
                    </h4>

                    <p className="text-gray-400 text-sm mt-2">
                        Create your first blog post.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                    {posts.map((post) => (
                        <div
                            key={post.id}
                            className="bg-[#090d18] border border-gray-800 rounded-xl overflow-hidden hover:border-orange-500/40 transition"
                        >

                            {/* Cover */}
                            <div className="h-48 bg-gray-900 relative">
                                {post.cover_image ? (
                                    <img
                                        src={getMediaUrl(post.cover_image)}
                                        alt={post.title}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <ImagePlus
                                            size={42}
                                            className="text-gray-600"
                                        />
                                    </div>
                                )}

                                <span className={`absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full ${post.status === 'published'
                                        ? 'bg-green-500 text-white'
                                        : 'bg-yellow-500 text-black'
                                    }`}>
                                    {post.status}
                                </span>
                            </div>

                            {/* Details */}
                            <div className="p-5">

                                <h4 className="text-lg font-bold mb-2">
                                    {post.title}
                                </h4>

                                <p className="text-gray-400 text-sm line-clamp-3 min-h-[60px]">
                                    {post.excerpt}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-4">
                                    {post.category_name && (
                                        <span className="text-xs bg-orange-500/10 text-orange-400 px-2 py-1 rounded-md">
                                            {post.category_name}
                                        </span>
                                    )}

                                    {(post.tags || []).map((tag) => (
                                        <span
                                            key={tag.id}
                                            className="text-xs bg-blue-500/10 text-blue-400 px-2 py-1 rounded-md"
                                        >
                                            {tag.name}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex justify-between text-xs text-gray-500 mt-4">
                                    <span>
                                        {post.reading_time} min read
                                    </span>

                                    <span>
                                        Views: {post.views_count}
                                    </span>
                                </div>

                                <div className="flex gap-3 mt-5 pt-4 border-t border-gray-800">

                                    <button
                                        onClick={() => handleEdit(post)}
                                        className="flex-1 flex items-center justify-center gap-2 bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white py-2 rounded-lg transition cursor-pointer"
                                    >
                                        <Pencil size={15} />
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(post.id)}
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

            {/* Add / Edit Form */}
            {showForm && (
                <div className="mt-8 border border-orange-500/30 bg-[#090d18] rounded-xl p-5 sm:p-7">

                    <div className="flex items-center justify-between gap-3 mb-7">
                        <div>
                            <h4 className="text-xl font-bold">
                                {editingPost ? 'Edit Blog Post' : 'Create Blog Post'}
                            </h4>

                            <p className="text-gray-400 text-sm mt-1">
                                Enter your blog information below.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={handleClose}
                            className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg cursor-pointer"
                        >
                            <X size={21} />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            {/* Title */}
                            <div className="md:col-span-2">
                                <label className="block text-sm text-gray-400 mb-2">
                                    Post Title *
                                </label>

                                <input
                                    type="text"
                                    name="title"
                                    value={form.title}
                                    onChange={handleChange}
                                    required
                                    maxLength={250}
                                    className="w-full bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                                    placeholder="Enter blog title"
                                />
                            </div>

                            {/* Excerpt */}
                            <div className="md:col-span-2">
                                <label className="block text-sm text-gray-400 mb-2">
                                    Excerpt *
                                </label>

                                <textarea
                                    name="excerpt"
                                    value={form.excerpt}
                                    onChange={handleChange}
                                    required
                                    maxLength={500}
                                    rows="3"
                                    className="w-full bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500 resize-y"
                                    placeholder="Short description of your post"
                                />
                            </div>

                            {/* Content */}
                            <div className="md:col-span-2">
                                <label className="block text-sm text-gray-400 mb-2">
                                    Content *
                                </label>

                                <textarea
                                    name="content"
                                    value={form.content}
                                    onChange={handleChange}
                                    required
                                    rows="10"
                                    className="w-full bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500 resize-y"
                                    placeholder="Write your blog content..."
                                />
                            </div>

                            {/* Category */}
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">
                                    Category
                                </label>

                                <select
                                    name="category"
                                    value={form.category}
                                    onChange={handleChange}
                                    className="w-full bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                                >
                                    <option value="">Select Category</option>

                                    {categories.map((category) => (
                                        <option
                                            key={category.id}
                                            value={category.id}
                                        >
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Status */}
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">
                                    Post Status
                                </label>

                                <select
                                    name="status"
                                    value={form.status}
                                    onChange={handleChange}
                                    className="w-full bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                                >
                                    <option value="draft">Draft</option>
                                    <option value="published">Published</option>
                                </select>
                            </div>

                            {/* Tags */}
                            <div className="md:col-span-2">
                                <label className="block text-sm text-gray-400 mb-2">
                                    Tags
                                </label>

                                <select
                                    multiple
                                    value={form.tag_ids.map(String)}
                                    onChange={handleTagChange}
                                    className="w-full min-h-32 bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                                >
                                    {tags.map((tag) => (
                                        <option
                                            key={tag.id}
                                            value={tag.id}
                                            className="py-2"
                                        >
                                            {tag.name}
                                        </option>
                                    ))}
                                </select>

                                <p className="text-xs text-gray-500 mt-2">
                                    Hold Ctrl (Windows) to select multiple tags.
                                </p>
                            </div>

                            {/* Reading Time */}
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">
                                    Reading Time (minutes)
                                </label>

                                <input
                                    type="number"
                                    name="reading_time"
                                    min="1"
                                    value={form.reading_time}
                                    onChange={handleChange}
                                    className="w-full bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                                />
                            </div>

                            {/* Cover Image */}
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">
                                    Cover Image
                                </label>

                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(event) => {
                                        setCoverImage(
                                            event.target.files[0] || null
                                        )
                                    }}
                                    className="block w-full text-sm text-gray-400 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-orange-500/10 file:text-orange-400"
                                />
                            </div>

                            {/* Current Image */}
                            {editingPost?.cover_image && !coverImage && (
                                <div className="md:col-span-2">
                                    <p className="text-sm text-gray-400 mb-2">
                                        Current Cover Image
                                    </p>

                                    <img
                                        src={getMediaUrl(editingPost.cover_image)}
                                        alt="Current cover"
                                        className="w-full max-w-xs h-40 object-cover rounded-lg"
                                    />
                                </div>
                            )}

                            {coverImage && (
                                <p className="md:col-span-2 text-sm text-green-400">
                                    Selected: {coverImage.name}
                                </p>
                            )}

                        </div>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row justify-end gap-3 mt-8 pt-5 border-t border-gray-800">

                            <button
                                type="button"
                                onClick={handleClose}
                                className="px-5 py-3 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 transition cursor-pointer"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={saving}
                                className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-orange-500 hover:bg-orange-600 disabled:opacity-50 font-semibold transition cursor-pointer"
                            >
                                {saving ? (
                                    <>
                                        <RefreshCw size={18} className="animate-spin" />
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        <Save size={18} />
                                        {editingPost ? 'Update Post' : 'Save Post'}
                                    </>
                                )}
                            </button>

                        </div>

                    </form>
                </div>
            )}

            {/* Refresh */}
            <div className="mt-6 flex justify-end">
                <button
                    onClick={fetchBlogData}
                    disabled={loading}
                    className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 disabled:opacity-50 px-5 py-3 rounded-lg font-semibold transition cursor-pointer"
                >
                    <RefreshCw size={17} />
                    Refresh Blog Posts
                </button>
            </div>

        </section>
    )
}

export default BlogManagement
