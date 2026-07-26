import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios.js';
import { SectionHeading, Loader, EmptyState, Badge } from '../components/UI.jsx';

const CaseStudies = () => {
  const [caseStudies, setCaseStudies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCaseStudies = async () => {
      try {
        const res = await api.get('/case-studies');
        setCaseStudies(res.data.data);
      } catch (err) {
        setError('Could not load case studies right now. Please try again shortly.');
      } finally {
        setLoading(false);
      }
    };
    fetchCaseStudies();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <SectionHeading
        eyebrow="Portfolio"
        title="Case Studies"
        description="A closer look at the growth strategies behind the numbers — what was tried, what worked, and what it produced."
      />

      {loading && <Loader />}
      {!loading && error && <EmptyState message={error} />}
      {!loading && !error && caseStudies.length === 0 && (
        <EmptyState message="No case studies published yet. Check back soon." />
      )}

      {!loading && !error && caseStudies.length > 0 && (
        <div className="grid md:grid-cols-2 gap-8">
          {caseStudies.map((cs) => (
            <Link
              key={cs._id}
              to={`/case-studies/${cs.slug}`}
              className="group border border-ink/10 rounded-2xl overflow-hidden bg-white hover:border-signal-dim transition-colors"
            >
              {cs.coverImage ? (
                <div className="h-48 overflow-hidden bg-ink-soft">
                  <img
                    src={cs.coverImage}
                    alt={cs.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ) : (
                <div className="h-48 bg-ink flex items-center justify-center">
                  <span className="font-display text-paper/30 text-4xl font-bold">
                    {cs.title.charAt(0)}
                  </span>
                </div>
              )}
              <div className="p-6">
                <Badge>{cs.category}</Badge>
                <h3 className="font-display text-xl font-semibold mt-3 group-hover:text-signal-dim transition-colors">
                  {cs.title}
                </h3>
                <p className="text-slate text-sm mt-2 leading-relaxed line-clamp-3">{cs.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default CaseStudies;
