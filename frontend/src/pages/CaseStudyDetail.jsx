import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios.js';
import { Loader, Badge } from '../components/UI.jsx';

const CaseStudyDetail = () => {
  const { slug } = useParams();
  const [caseStudy, setCaseStudy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCaseStudy = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/case-studies/${slug}`);
        setCaseStudy(res.data.data);
      } catch (err) {
        setError('This case study could not be found.');
      } finally {
        setLoading(false);
      }
    };
    fetchCaseStudy();
  }, [slug]);

  if (loading) return <Loader />;

  if (error || !caseStudy) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <p className="text-slate">{error}</p>
        <Link to="/case-studies" className="text-signal-dim underline text-sm mt-4 inline-block">
          ← Back to all case studies
        </Link>
      </div>
    );
  }

  return (
    <article>
      <header className="bg-ink text-paper">
        <div className="max-w-3xl mx-auto px-6 py-20">
          <Link to="/case-studies" className="text-signal font-mono text-xs">← Case Studies</Link>
          <div className="flex flex-wrap gap-2 mt-6">
            <Badge>{caseStudy.category}</Badge>
            {caseStudy.client && <Badge>{caseStudy.client}</Badge>}
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold mt-5">{caseStudy.title}</h1>
          <p className="text-paper/70 mt-4 text-lg leading-relaxed">{caseStudy.summary}</p>
        </div>
      </header>

      {caseStudy.metrics && caseStudy.metrics.length > 0 && (
        <div className="bg-ink-soft text-paper">
          <div className="max-w-3xl mx-auto px-6 py-10 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {caseStudy.metrics.map((m, i) => (
              <div key={i}>
                <p className="font-mono text-2xl font-semibold text-signal">{m.value}</p>
                <p className="text-sm text-paper/70 mt-1">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="max-w-3xl mx-auto px-6 py-16 prose-content">
        {caseStudy.problem && (
          <>
            <h2>The Problem</h2>
            <p>{caseStudy.problem}</p>
          </>
        )}
        {caseStudy.strategy && (
          <>
            <h2>The Strategy</h2>
            <p>{caseStudy.strategy}</p>
          </>
        )}
        {caseStudy.results && (
          <>
            <h2>The Results</h2>
            <p>{caseStudy.results}</p>
          </>
        )}

        {caseStudy.tags && caseStudy.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-10">
            {caseStudy.tags.map((tag) => (
              <Badge key={tag}>#{tag}</Badge>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

export default CaseStudyDetail;
