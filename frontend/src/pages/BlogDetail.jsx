import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios.js';
import { Loader, Badge } from '../components/UI.jsx';

const BlogDetail = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/blogs/${slug}`);
        setPost(res.data.data);
      } catch (err) {
        setError('This article could not be found.');
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [slug]);

  if (loading) return <Loader />;

  if (error || !post) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <p className="text-slate">{error}</p>
        <Link to="/blog" className="text-signal-dim underline text-sm mt-4 inline-block">
          ← Back to blog
        </Link>
      </div>
    );
  }

  return (
    <article>
      <header className="bg-ink text-paper">
        <div className="max-w-3xl mx-auto px-6 py-20">
          <Link to="/blog" className="text-signal font-mono text-xs">← Blog</Link>
          <Badge>{post.category}</Badge>
          <h1 className="font-display text-3xl md:text-4xl font-bold mt-5">{post.title}</h1>
          <p className="font-mono text-xs text-paper/50 mt-4">
            {new Date(post.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </header>

      {post.coverImage && (
        <div className="max-w-4xl mx-auto px-6 -mt-10">
          <img src={post.coverImage} alt={post.title} className="w-full h-72 object-cover rounded-2xl" />
        </div>
      )}

      <div className="max-w-3xl mx-auto px-6 py-16 prose-content whitespace-pre-line">
        {post.content}

        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-10">
            {post.tags.map((tag) => (
              <Badge key={tag}>#{tag}</Badge>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

export default BlogDetail;
