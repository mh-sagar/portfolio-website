import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api/axios.js';
import { Loader } from '../../components/UI.jsx';

const emptyForm = {
  title: '',
  category: 'Growth Marketing',
  coverImage: '',
  excerpt: '',
  content: '',
  tags: '',
  published: true,
};

const BlogForm = () => {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEditing) return;
    const fetchBlog = async () => {
      try {
        const res = await api.get(`/blogs/id/${id}`);
        const data = res.data.data;
        setForm({ ...data, tags: (data.tags || []).join(', ') });
      } catch (err) {
        setError('Could not load this blog post.');
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id, isEditing]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    const payload = {
      ...form,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
    };

    try {
      if (isEditing) {
        await api.put(`/blogs/${id}`, payload);
      } else {
        await api.post('/blogs', payload);
      }
      navigate('/admin/blogs');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save blog post.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-8">{isEditing ? 'Edit Blog Post' : 'New Blog Post'}</h1>

      <form onSubmit={handleSubmit} className="bg-white border border-ink/10 rounded-2xl p-8 space-y-6 max-w-3xl">
        <Field label="Title" name="title" value={form.title} onChange={handleChange} required />

        <div className="grid sm:grid-cols-2 gap-6">
          <Field label="Category" name="category" value={form.category} onChange={handleChange} />
          <Field label="Cover Image URL" name="coverImage" value={form.coverImage} onChange={handleChange} placeholder="https://..." />
        </div>

        <TextArea label="Excerpt (short summary)" name="excerpt" value={form.excerpt} onChange={handleChange} required rows={2} />
        <TextArea label="Content" name="content" value={form.content} onChange={handleChange} required rows={12} />

        <Field label="Tags (comma separated)" name="tags" value={form.tags} onChange={handleChange} placeholder="seo, content-marketing" />

        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="published" checked={form.published} onChange={handleChange} className="w-4 h-4" />
          Published (visible on the public site)
        </label>

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={saving} className="px-6 py-2.5 rounded-lg bg-ink text-paper text-sm font-medium hover:bg-signal-dim hover:text-ink transition-colors disabled:opacity-50">
            {saving ? 'Saving…' : isEditing ? 'Save Changes' : 'Publish Post'}
          </button>
          <button type="button" onClick={() => navigate('/admin/blogs')} className="px-6 py-2.5 rounded-lg border border-ink/15 text-sm font-medium">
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

export default BlogForm;
