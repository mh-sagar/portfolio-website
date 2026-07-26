import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api/axios.js';
import { Loader } from '../../components/UI.jsx';

const emptyForm = {
  title: '',
  client: '',
  category: 'Growth Marketing',
  coverImage: '',
  summary: '',
  problem: '',
  strategy: '',
  results: '',
  metrics: [{ label: '', value: '' }],
  tags: '',
  published: true,
};

const CaseStudyForm = () => {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEditing) return;
    const fetchCaseStudy = async () => {
      try {
        const res = await api.get(`/case-studies/id/${id}`);
        const data = res.data.data;
        setForm({
          ...data,
          tags: (data.tags || []).join(', '),
          metrics: data.metrics && data.metrics.length > 0 ? data.metrics : [{ label: '', value: '' }],
        });
      } catch (err) {
        setError('Could not load this case study.');
      } finally {
        setLoading(false);
      }
    };
    fetchCaseStudy();
  }, [id, isEditing]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleMetricChange = (index, field, value) => {
    const metrics = [...form.metrics];
    metrics[index][field] = value;
    setForm({ ...form, metrics });
  };

  const addMetric = () => setForm({ ...form, metrics: [...form.metrics, { label: '', value: '' }] });
  const removeMetric = (index) => setForm({ ...form, metrics: form.metrics.filter((_, i) => i !== index) });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    const payload = {
      ...form,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      metrics: form.metrics.filter((m) => m.label && m.value),
    };

    try {
      if (isEditing) {
        await api.put(`/case-studies/${id}`, payload);
      } else {
        await api.post('/case-studies', payload);
      }
      navigate('/admin/case-studies');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save case study.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-8">{isEditing ? 'Edit Case Study' : 'New Case Study'}</h1>

      <form onSubmit={handleSubmit} className="bg-white border border-ink/10 rounded-2xl p-8 space-y-6 max-w-3xl">
        <Field label="Title" name="title" value={form.title} onChange={handleChange} required />

        <div className="grid sm:grid-cols-2 gap-6">
          <Field label="Client" name="client" value={form.client} onChange={handleChange} />
          <Field label="Category" name="category" value={form.category} onChange={handleChange} />
        </div>

        <Field label="Cover Image URL" name="coverImage" value={form.coverImage} onChange={handleChange} placeholder="https://..." />

        <TextArea label="Summary" name="summary" value={form.summary} onChange={handleChange} required rows={2} />
        <TextArea label="Problem" name="problem" value={form.problem} onChange={handleChange} rows={3} />
        <TextArea label="Strategy" name="strategy" value={form.strategy} onChange={handleChange} rows={3} />
        <TextArea label="Results" name="results" value={form.results} onChange={handleChange} rows={3} />

        <div>
          <label className="block text-sm font-medium mb-2">Key Metrics</label>
          <div className="space-y-3">
            {form.metrics.map((m, i) => (
              <div key={i} className="flex gap-3">
                <input
                  value={m.value}
                  onChange={(e) => handleMetricChange(i, 'value', e.target.value)}
                  placeholder="Value e.g. 86.5M BDT"
                  className="w-1/3 px-3 py-2 rounded-lg border border-ink/15 focus:border-signal-dim outline-none"
                />
                <input
                  value={m.label}
                  onChange={(e) => handleMetricChange(i, 'label', e.target.value)}
                  placeholder="Label e.g. Enrollment revenue"
                  className="flex-1 px-3 py-2 rounded-lg border border-ink/15 focus:border-signal-dim outline-none"
                />
                <button type="button" onClick={() => removeMetric(i)} className="text-red-600 text-sm px-2">✕</button>
              </div>
            ))}
          </div>
          <button type="button" onClick={addMetric} className="text-signal-dim text-sm mt-3 hover:underline">+ Add metric</button>
        </div>

        <Field label="Tags (comma separated)" name="tags" value={form.tags} onChange={handleChange} placeholder="growth, seo, facebook-ads" />

        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="published" checked={form.published} onChange={handleChange} className="w-4 h-4" />
          Published (visible on the public site)
        </label>

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={saving} className="px-6 py-2.5 rounded-lg bg-ink text-paper text-sm font-medium hover:bg-signal-dim hover:text-ink transition-colors disabled:opacity-50">
            {saving ? 'Saving…' : isEditing ? 'Save Changes' : 'Create Case Study'}
          </button>
          <button type="button" onClick={() => navigate('/admin/case-studies')} className="px-6 py-2.5 rounded-lg border border-ink/15 text-sm font-medium">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

const Field = ({ label, name, value, onChange, required, placeholder }) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium mb-1.5">{label}</label>
    <input
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      placeholder={placeholder}
      className="w-full px-4 py-2.5 rounded-lg border border-ink/15 focus:border-signal-dim outline-none transition-colors"
    />
  </div>
);

const TextArea = ({ label, name, value, onChange, required, rows }) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium mb-1.5">{label}</label>
    <textarea
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      rows={rows}
      className="w-full px-4 py-2.5 rounded-lg border border-ink/15 focus:border-signal-dim outline-none transition-colors resize-none"
    />
  </div>
);

export default CaseStudyForm;
