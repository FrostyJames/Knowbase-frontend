import ArticleForm from '../components/ArticleForm';
import ArticleList from '../components/ArticleList';

export default function Articles({ user }) {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-5xl mx-auto space-y-10">
        <section className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">📝 Create New Article</h2>
          <ArticleForm />
        </section>

        <section className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">📚 All Articles</h2>
          <ArticleList user={user} />
        </section>
      </div>
    </div>
  );
}