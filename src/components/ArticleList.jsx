import { useEffect, useState } from 'react';
import { fetchArticles, deleteArticle } from '../services/api';

export default function ArticleList({ user }) {
  const [articles, setArticles] = useState([]);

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

  return (
    <div className="max-w-3xl mx-auto mt-10 px-4">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">📚 Articles</h2>

      {articles.length === 0 ? (
        <p className="text-gray-500">No articles yet. Be the first to post!</p>
      ) : (
        <div className="space-y-6">
          {articles.map(article => (
            <div
              key={article.id}
              className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 hover:shadow-md transition"
            >
              <h3 className="text-xl font-semibold text-gray-900">{article.title}</h3>
              <p className="mt-2 text-gray-700">{article.content}</p>
              <div className="mt-4 flex justify-between items-center">
                <span className="text-sm text-gray-500 italic">{article.category || 'Uncategorized'}</span>
                {user?.role === 'admin' && (
                  <button
                    onClick={() => handleDelete(article.id)}
                    className="text-red-600 hover:text-red-800 font-medium text-sm"
                  >
                    🗑 Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}