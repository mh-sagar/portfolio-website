import { useState } from 'react';
import api from '../api/axios.js';
import { SectionHeading } from '../components/UI.jsx';
import { PROFILE } from '../data/profile.js';

const initialForm = { name: '', email: '', subject: '', message: '' };

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'loading', message: '' });

    try {
      const res = await api.post('/messages', form);
      setStatus({ state: 'success', message: res.data.message || 'Message sent successfully!' });
      setForm(initialForm);
    } catch (err) {
      setStatus({
        state: 'error',
        message: err.response?.data?.message || 'Something went wrong. Please try again.',
      });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-[1fr_1.2fr] gap-16">
      <div>
        <SectionHeading
          eyebrow="Contact"
          title="Let's talk growth"
          description="Have a project, a role, or just a question about organic growth strategy? Send a message below — I read every one."
        />
        <div className="space-y-3 text-sm">
          <p className="text-slate">Email</p>
          <a href={`mailto:${PROFILE.email}`} className="font-mono text-ink block">{PROFILE.email}</a>
          <p className="text-slate mt-4">Location</p>
          <p className="font-mono text-ink">{PROFILE.location}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-ink/10 rounded-2xl p-8 space-y-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1.5">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-lg border border-ink/15 focus:border-signal-dim outline-none transition-colors"
            placeholder="Your full name"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1.5">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-lg border border-ink/15 focus:border-signal-dim outline-none transition-colors"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-medium mb-1.5">Subject</label>
          <input
            id="subject"
            name="subject"
            type="text"
            value={form.subject}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-lg border border-ink/15 focus:border-signal-dim outline-none transition-colors"
            placeholder="What's this about?"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium mb-1.5">Message</label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            value={form.message}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-lg border border-ink/15 focus:border-signal-dim outline-none transition-colors resize-none"
            placeholder="Tell me a bit about what you're looking for..."
          />
        </div>

        <button
          type="submit"
          disabled={status.state === 'loading'}
          className="w-full py-3 rounded-lg bg-ink text-paper font-medium text-sm hover:bg-signal-dim hover:text-ink transition-colors disabled:opacity-50"
        >
          {status.state === 'loading' ? 'Sending…' : 'Send message'}
        </button>

        {status.state === 'success' && (
          <p className="text-signal-dim text-sm text-center font-medium">{status.message}</p>
        )}
        {status.state === 'error' && (
          <p className="text-red-600 text-sm text-center font-medium">{status.message}</p>
        )}
      </form>
    </div>
  );
};

export default Contact;
