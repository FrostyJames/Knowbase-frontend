import { useEffect, useState } from 'react';
import { fetchArticles, deleteArticle, updateArticle } from '../services/api';

export default function AdminPanel({ user }) {
  const [articles, setArticles] = useState([]);
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ title: '', category: '', status: '' });

  useEffect(() => {
    fetchArticles()
      .then(setArticles)
      .catch(err => console.error("Error fetching articles:", err));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this article?")) return;
    try {
      await deleteArticle(id);
      setArticles(prev => prev.filter(article => article.id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Could not delete article");
    }
  };

  const handleEdit = (article) => {
    setEditingId(article.id);
    setEditData({
      title: article.title,
      category: article.category,
      status: article.status || 'published',
    });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateArticle(editingId, editData);
      setArticles(prev =>
        prev.map(a => (a.id === editingId ? { ...a, ...editData } : a))
      );
      setEditingId(null);
    } catch (err) {
      console.error("Edit failed:", err);
      alert("Could not update article");
    }
  };

  const categories = [...new Set(articles.map(a => a.category))];
  const statusCounts = {
    published: articles.filter(a => a.status === 'published').length,
    draft: articles.filter(a => a.status === 'draft').length,
    archived: articles.filter(a => a.status === 'archived').length,
  };

  const filtered = articles.filter(a => {
    const matchCategory = filterCategory === 'all' || a.category === filterCategory;
    const matchStatus = filterStatus === 'all' || a.status === filterStatus;
    return matchCategory && matchStatus;
  });

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto space-y-10">
        <header>
          <h1 className="text-3xl font-bold text-gray-800">🛠 Admin Panel</h1>
          <p className="text-gray-600 mt-2">Manage articles, view stats, and track activity.</p>
        </header>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md border">
            <h3 className="text-lg font-semibold text-gray-700">Total Articles</h3>
            <p className="text-2xl font-bold text-blue-600 mt-2">{articles.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border">
            <h3 className="text-lg font-semibold text-gray-700">Categories</h3>
            <ul className="mt-2 text-gray-600 text-sm space-y-1">
              {categories.map((cat, i) => (
                <li key={i}>• {cat || 'Uncategorized'}</li>
              ))}
            </ul>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border">
            <h3 className="text-lg font-semibold text-gray-700">Status Breakdown</h3>
            <ul className="mt-2 text-gray-600 text-sm space-y-1">
              <li>Published: {statusCounts.published}</li>
              <li>Draft: {statusCounts.draft}</li>
              <li>Archived: {statusCounts.archived}</li>
            </ul>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-4 items-center">
          <select
            value={filterCategory}
            onChange={e => setFilterCategory(e.target.value)}
            className="px-3 py-2 border rounded-md"
          >
            <option value="all">All Categories</option>
            {categories.map((cat, i) => (
              <option key={i} value={cat}>{cat || 'Uncategorized'}</option>
            ))}
          </select>
          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value)}
            className="px-3 py-2 border rounded-md"
          >
            <option value="all">All Status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
          </select>
        </div>

        {/* Recent Articles */}
        <section>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">📋 Recent Articles</h2>
          <ul className="space-y-4">
            {filtered.map(article => (
              <li key={article.id} className="bg-white p-4 rounded-lg shadow-sm border">
                {editingId === article.id ? (
                  <form onSubmit={handleEditSubmit} className="space-y-2">
                    <input
                      type="text"
                      value={editData.title}
                      onChange={e => setEditData({ ...editData, title: e.target.value })}
                      className="w-full px-3 py-2 border rounded"
                    />
                    <input
                      type="text"
                      value={editData.category}
                      onChange={e => setEditData({ ...editData, category: e.target.value })}
                      className="w-full px-3 py-2 border rounded"
                    />
                    <select
                      value={editData.status}
                      onChange={e => setEditData({ ...editData, status: e.target.value })}
                      className="w-full px-3 py-2 border rounded"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                      <option value="archived">Archived</option>
                    </select>
                    <div className="flex gap-2">
                      <button type="submit" className="px-3 py-1 bg-blue-600 text-white rounded">Save</button>
                      <button type="button" onClick={() => setEditingId(null)} className="px-3 py-1 bg-gray-300 rounded">Cancel</button>
                    </div>
                  </form>
                ) : (
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">{article.title}</h3>
                      <p className="text-sm text-gray-500">
                        {article.category || 'Uncategorized'} • {article.status || 'published'} •{' '}
                        {new Date(article.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        className="text-blue-600 hover:underline text-sm"
                        onClick={() => handleEdit(article)}
                      >
                        Edit
                      </button>
                      <button
                        className="text-red-600 hover:underline text-sm"
                        onClick={() => handleDelete(article.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}