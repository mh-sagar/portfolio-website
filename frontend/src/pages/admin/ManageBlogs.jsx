import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios.js';
import { Loader, EmptyState, Badge } from '../../components/UI.jsx';

const ManageBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const res = await api.get('/blogs?all=true');
      setBlogs(res.data.data);
    } catch (err) {
      // no-op
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeletingId(id);
    try {
      await api.delete(`/blogs/${id}`);
      setBlogs((prev) => prev.filter((b) => b._id !== id));
    } catch (err) {
      alert('Failed to delete. Please try again.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl font-bold">Blog Posts</h1>
          <p className="text-slate text-sm mt-1">Manage the articles shown on your blog page.</p>
        </div>
        <Link to="/admin/blogs/new" className="px-5 py-2.5 rounded-lg bg-ink text-paper text-sm font-medium hover:bg-signal-dim hover:text-ink transition-colors">
          + New
        </Link>
      </div>

      {loading && <Loader />}
      {!loading && blogs.length === 0 && <EmptyState message="No blog posts yet. Write your first one." />}

      {!loading && blogs.length > 0 && (
        <div className="bg-white border border-ink/10 rounded-2xl overflow-hidden divide-y divide-ink/10">
          {blogs.map((post) => (
            <div key={post._id} className="flex items-center justify-between px-6 py-4 gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-medium truncate">{post.title}</p>
                  {!post.published && <Badge>Draft</Badge>}
                </div>
                <p className="text-xs text-slate mt-1">/{post.slug}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <Link to={`/admin/blogs/${post._id}/edit`} className="text-sm text-signal-dim hover:underline">Edit</Link>
                <button
                  onClick={() => handleDelete(post._id, post.title)}
                  disabled={deletingId === post._id}
                  className="text-sm text-red-600 hover:underline disabled:opacity-50"
                >
                  {deletingId === post._id ? 'Deleting…' : 'Delete'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageBlogs;
