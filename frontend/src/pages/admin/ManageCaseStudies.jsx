import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios.js';
import { Loader, EmptyState, Badge } from '../../components/UI.jsx';

const ManageCaseStudies = () => {
  const [caseStudies, setCaseStudies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const res = await api.get('/case-studies?all=true');
      setCaseStudies(res.data.data);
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
      await api.delete(`/case-studies/${id}`);
      setCaseStudies((prev) => prev.filter((cs) => cs._id !== id));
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
          <h1 className="font-display text-2xl font-bold">Case Studies</h1>
          <p className="text-slate text-sm mt-1">Manage the case studies shown on your portfolio.</p>
        </div>
        <Link to="/admin/case-studies/new" className="px-5 py-2.5 rounded-lg bg-ink text-paper text-sm font-medium hover:bg-signal-dim hover:text-ink transition-colors">
          + New
        </Link>
      </div>

      {loading && <Loader />}
      {!loading && caseStudies.length === 0 && <EmptyState message="No case studies yet. Create your first one." />}

      {!loading && caseStudies.length > 0 && (
        <div className="bg-white border border-ink/10 rounded-2xl overflow-hidden divide-y divide-ink/10">
          {caseStudies.map((cs) => (
            <div key={cs._id} className="flex items-center justify-between px-6 py-4 gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-medium truncate">{cs.title}</p>
                  {!cs.published && <Badge>Draft</Badge>}
                </div>
                <p className="text-xs text-slate mt-1">/{cs.slug}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <Link to={`/admin/case-studies/${cs._id}/edit`} className="text-sm text-signal-dim hover:underline">Edit</Link>
                <button
                  onClick={() => handleDelete(cs._id, cs.title)}
                  disabled={deletingId === cs._id}
                  className="text-sm text-red-600 hover:underline disabled:opacity-50"
                >
                  {deletingId === cs._id ? 'Deleting…' : 'Delete'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageCaseStudies;
