import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios.js';
import { SectionHeading, Loader, EmptyState, Badge } from '../components/UI.jsx';

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await api.get('/blogs');
        setBlogs(res.data.data);
      } catch (err) {
        setError('Could not load blog posts right now. Please try again shortly.');
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <SectionHeading
        eyebrow="Writing"
        title="Blog"
        description="Notes on growth marketing, content strategy, and building communities that actually convert."
      />

      {loading && <Loader />}
      {!loading && error && <EmptyState message={error} />}
      {!loading && !error && blogs.length === 0 && (
        <EmptyState message="No articles published yet. Check back soon." />
      )}

      {!loading && !error && blogs.length > 0 && (
        <div className="grid md:grid-cols-3 gap-8">
          {blogs.map((post) => (
            <Link
              key={post._id}
              to={`/blog/${post.slug}`}
              className="group border border-ink/10 rounded-2xl overflow-hidden bg-white hover:border-signal-dim transition-colors flex flex-col"
            >
              {post.coverImage ? (
                <div className="h-40 overflow-hidden bg-ink-soft">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ) : (
                <div className="h-40 bg-ink flex items-center justify-center">
                  <span className="font-display text-paper/30 text-3xl font-bold">
                    {post.title.charAt(0)}
                  </span>
                </div>
              )}
              <div className="p-6 flex flex-col flex-1">
                <Badge>{post.category}</Badge>
                <h3 className="font-display text-lg font-semibold mt-3 group-hover:text-signal-dim transition-colors">
                  {post.title}
                </h3>
                <p className="text-slate text-sm mt-2 leading-relaxed line-clamp-3 flex-1">{post.excerpt}</p>
                <p className="font-mono text-xs text-slate mt-4">
                  {new Date(post.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Blog;
