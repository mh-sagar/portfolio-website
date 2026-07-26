import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios.js';
import { Loader } from '../../components/UI.jsx';

const AdminDashboard = () => {
  const [counts, setCounts] = useState({ caseStudies: 0, blogs: 0, messages: 0, unread: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [csRes, blogRes, msgRes] = await Promise.all([
          api.get('/case-studies?all=true'),
          api.get('/blogs?all=true'),
          api.get('/messages'),
        ]);

        const unread = msgRes.data.data.filter((m) => !m.isRead).length;

        setCounts({
          caseStudies: csRes.data.count,
          blogs: blogRes.data.count,
          messages: msgRes.data.count,
          unread,
        });
      } catch (err) {
        // fail silently, stats just show 0
      } finally {
        setLoading(false);
      }
    };
    fetchCounts();
  }, []);

  if (loading) return <Loader />;

  const cards = [
    { label: 'Case Studies', value: counts.caseStudies, to: '/admin/case-studies' },
    { label: 'Blog Posts', value: counts.blogs, to: '/admin/blogs' },
    { label: 'Total Messages', value: counts.messages, to: '/admin/messages' },
    { label: 'Unread Messages', value: counts.unread, to: '/admin/messages' },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-1">Dashboard</h1>
      <p className="text-slate text-sm mb-8">A quick overview of your portfolio content.</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((card) => (
          <Link
            key={card.label}
            to={card.to}
            className="bg-white border border-ink/10 rounded-2xl p-6 hover:border-signal-dim transition-colors"
          >
            <p className="font-mono text-3xl font-semibold text-ink">{card.value}</p>
            <p className="text-sm text-slate mt-1">{card.label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-4">
        <Link to="/admin/case-studies/new" className="px-5 py-2.5 rounded-lg bg-ink text-paper text-sm font-medium hover:bg-signal-dim hover:text-ink transition-colors">
          + New Case Study
        </Link>
        <Link to="/admin/blogs/new" className="px-5 py-2.5 rounded-lg border border-ink/15 text-sm font-medium hover:border-signal-dim transition-colors">
          + New Blog Post
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
