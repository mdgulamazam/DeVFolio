
import { useEffect, useState } from 'react'
import {
    Tags,
    Folder,
    Plus,
    Pencil,
    Trash2,
    X,
    Save,
    RefreshCw,
} from 'lucide-react'

import api from '../services/api'

const CategoryTagManagement = () => {
    const [categories, setCategories] = useState([])
    const [tags, setTags] = useState([])

    const [activeTab, setActiveTab] = useState('categories')
    const [loading, setLoading] = useState(false)
    const [saving, setSaving] = useState(false)

    const [editingItem, setEditingItem] = useState(null)
    const [form, setForm] = useState({
        name: '',
        description: '',
    })

    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    const getHeaders = () => ({
        Authorization: `Bearer ${localStorage.getItem('access_token')}`,
    })

    const fetchData = async () => {
        setLoading(true)
        setError('')

        try {
            const [categoryResponse, tagResponse] = await Promise.all([
                api.get('/blog/categories/', {
                    headers: getHeaders(),
                }),
                api.get('/blog/tags/', {
                    headers: getHeaders(),
                }),
            ])

            setCategories(categoryResponse.data)
            setTags(tagResponse.data)
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                'Failed to load categories and tags.'
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const resetForm = () => {
        setForm({
            name: '',
            description: '',
        })
        setEditingItem(null)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!form.name.trim()) {
            setError('Name is required.')
            return
        }

        setSaving(true)
        setError('')
        setSuccess('')

        const isCategory = activeTab === 'categories'
        const endpoint = isCategory
            ? '/blog/categories/'
            : '/blog/tags/'

        const payload = isCategory
            ? {
                name: form.name.trim(),
                description: form.description.trim(),
            }
            : {
                name: form.name.trim(),
            }

        try {
            if (editingItem) {
                await api.patch(
                    `${endpoint}${editingItem.id}/`,
                    payload,
                    { headers: getHeaders() }
                )

                setSuccess(
                    `${isCategory ? 'Category' : 'Tag'} updated successfully.`
                )
            } else {
                await api.post(
                    endpoint,
                    payload,
                    { headers: getHeaders() }
                )

                setSuccess(
                    `${isCategory ? 'Category' : 'Tag'} created successfully.`
                )
            }

            resetForm()
            await fetchData()
        } catch (err) {
            const errorData = err.response?.data

            setError(
                errorData?.name?.[0] ||
                errorData?.detail ||
                errorData?.error ||
                'Something went wrong. Please try again.'
            )
        } finally {
            setSaving(false)
        }
    }

    const handleEdit = (item) => {
        setEditingItem(item)

        setForm({
            name: item.name || '',
            description: item.description || '',
        })

        setError('')
        setSuccess('')
    }

    const handleDelete = async (item) => {
        const isCategory = activeTab === 'categories'

        const confirmed = window.confirm(
            `Are you sure you want to delete "${item.name}"?`
        )

        if (!confirmed) return

        setError('')
        setSuccess('')

        try {
            const endpoint = isCategory
                ? '/blog/categories/'
                : '/blog/tags/'

            await api.delete(
                `${endpoint}${item.id}/`,
                { headers: getHeaders() }
            )

            setSuccess(
                `${isCategory ? 'Category' : 'Tag'} deleted successfully.`
            )

            if (editingItem?.id === item.id) {
                resetForm()
            }

            await fetchData()
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                err.response?.data?.error ||
                'Failed to delete item.'
            )
        }
    }

    const currentItems = activeTab === 'categories'
        ? categories
        : tags

    return (
        <section className="mt-8 bg-[#111827] border border-gray-800 rounded-2xl p-6 sm:p-8">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">

                <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-orange-500/10 flex items-center justify-center">
                        <Tags className="text-orange-500" size={23} />
                    </div>

                    <div>
                        <h3 className="text-xl font-bold text-white">
                            Category & Tag Management
                        </h3>

                        <p className="text-gray-400 text-sm">
                            Manage your blog categories and tags.
                        </p>
                    </div>
                </div>

                <button
                    onClick={fetchData}
                    disabled={loading}
                    className="flex items-center justify-center gap-2 border border-gray-700 hover:border-orange-500 text-gray-300 px-4 py-2 rounded-lg transition"
                >
                    <RefreshCw size={16} />
                    Refresh
                </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-3 mb-6">

                <button
                    onClick={() => {
                        setActiveTab('categories')
                        resetForm()
                        setError('')
                        setSuccess('')
                    }}
                    className={`flex items-center gap-2 px-5 py-3 rounded-lg font-semibold transition ${activeTab === 'categories'
                            ? 'bg-orange-500 text-white'
                            : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                        }`}
                >
                    <Folder size={17} />
                    Categories ({categories.length})
                </button>

                <button
                    onClick={() => {
                        setActiveTab('tags')
                        resetForm()
                        setError('')
                        setSuccess('')
                    }}
                    className={`flex items-center gap-2 px-5 py-3 rounded-lg font-semibold transition ${activeTab === 'tags'
                            ? 'bg-orange-500 text-white'
                            : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                        }`}
                >
                    <Tags size={17} />
                    Tags ({tags.length})
                </button>
            </div>

            {/* Messages */}
            {error && (
                <div className="mb-5 p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400">
                    {error}
                </div>
            )}

            {success && (
                <div className="mb-5 p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400">
                    {success}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">

                {/* Form */}
                <div className="bg-[#0b1220] border border-gray-800 rounded-xl p-5">

                    <div className="flex items-center justify-between mb-5">
                        <h4 className="text-lg font-semibold text-white">
                            {editingItem ? 'Edit' : 'Create New'}{' '}
                            {activeTab === 'categories' ? 'Category' : 'Tag'}
                        </h4>

                        {editingItem && (
                            <button
                                onClick={resetForm}
                                className="text-gray-400 hover:text-white"
                            >
                                <X size={20} />
                            </button>
                        )}
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div>
                            <label className="block text-sm text-gray-300 mb-2">
                                Name *
                            </label>

                            <input
                                type="text"
                                value={form.name}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        name: e.target.value,
                                    })
                                }
                                placeholder={
                                    activeTab === 'categories'
                                        ? 'Enter category name'
                                        : 'Enter tag name'
                                }
                                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-orange-500"
                                required
                            />
                        </div>

                        {activeTab === 'categories' && (
                            <div>
                                <label className="block text-sm text-gray-300 mb-2">
                                    Description
                                </label>

                                <textarea
                                    value={form.description}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            description: e.target.value,
                                        })
                                    }
                                    rows="4"
                                    placeholder="Enter category description"
                                    className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-orange-500 resize-none"
                                />
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={saving}
                            className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white px-5 py-3 rounded-lg font-semibold transition"
                        >
                            {editingItem ? <Save size={18} /> : <Plus size={18} />}

                            {saving
                                ? 'Saving...'
                                : editingItem
                                    ? 'Update'
                                    : 'Create'
                            }
                        </button>

                    </form>
                </div>

                {/* List */}
                <div className="bg-[#0b1220] border border-gray-800 rounded-xl p-5">

                    <h4 className="text-lg font-semibold text-white mb-5">
                        All {activeTab === 'categories' ? 'Categories' : 'Tags'}
                    </h4>

                    {loading ? (
                        <p className="text-gray-400 text-center py-8">
                            Loading...
                        </p>
                    ) : currentItems.length === 0 ? (
                        <p className="text-gray-400 text-center py-8">
                            No items found.
                        </p>
                    ) : (
                        <div className="space-y-3 max-h-[450px] overflow-y-auto pr-1">

                            {currentItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-center justify-between gap-3 bg-gray-900 border border-gray-800 rounded-lg p-4"
                                >
                                    <div className="min-w-0">
                                        <p className="text-white font-medium break-words">
                                            {item.name}
                                        </p>

                                        {activeTab === 'categories' && item.description && (
                                            <p className="text-gray-400 text-sm mt-1 break-words">
                                                {item.description}
                                            </p>
                                        )}

                                        <p className="text-gray-500 text-xs mt-1">
                                            {item.slug}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-2 shrink-0">

                                        <button
                                            onClick={() => handleEdit(item)}
                                            title="Edit"
                                            className="p-2 rounded-lg text-blue-400 hover:bg-blue-500/10"
                                        >
                                            <Pencil size={17} />
                                        </button>

                                        <button
                                            onClick={() => handleDelete(item)}
                                            title="Delete"
                                            className="p-2 rounded-lg text-red-400 hover:bg-red-500/10"
                                        >
                                            <Trash2 size={17} />
                                        </button>

                                    </div>
                                </div>
                            ))}

                        </div>
                    )}
                </div>

            </div>
        </section>
    )
}

export default CategoryTagManagement
