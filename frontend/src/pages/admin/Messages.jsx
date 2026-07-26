import { useEffect, useState } from 'react';
import api from '../../api/axios.js';
import { Loader, EmptyState, Badge } from '../../components/UI.jsx';

const Messages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const res = await api.get('/messages');
      setMessages(res.data.data);
    } catch (err) {
      // no-op
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleMarkRead = async (id) => {
    setBusyId(id);
    try {
      await api.put(`/messages/${id}/read`);
      setMessages((prev) => prev.map((m) => (m._id === id ? { ...m, isRead: true } : m)));
    } catch (err) {
      alert('Failed to update message.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    setBusyId(id);
    try {
      await api.delete(`/messages/${id}`);
      setMessages((prev) => prev.filter((m) => m._id !== id));
    } catch (err) {
      alert('Failed to delete message.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-1">Messages</h1>
      <p className="text-slate text-sm mb-8">Messages submitted through your contact form.</p>

      {loading && <Loader />}
      {!loading && messages.length === 0 && <EmptyState message="No messages yet." />}

      {!loading && messages.length > 0 && (
        <div className="space-y-4">
          {messages.map((m) => (
            <div key={m._id} className={`bg-white border rounded-2xl p-6 ${m.isRead ? 'border-ink/10' : 'border-signal-dim'}`}>
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-medium">{m.name}</p>
                    {!m.isRead && <Badge>New</Badge>}
                  </div>
                  <a href={`mailto:${m.email}`} className="text-sm text-signal-dim">{m.email}</a>
                  {m.subject && <p className="text-sm text-slate mt-1">Subject: {m.subject}</p>}
                </div>
                <p className="font-mono text-xs text-slate">
                  {new Date(m.createdAt).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}
                </p>
              </div>

              <p className="text-sm text-ink/80 mt-4 leading-relaxed whitespace-pre-line">{m.message}</p>

              <div className="flex gap-4 mt-5">
                {!m.isRead && (
                  <button
                    onClick={() => handleMarkRead(m._id)}
                    disabled={busyId === m._id}
                    className="text-sm text-signal-dim hover:underline disabled:opacity-50"
                  >
                    Mark as read
                  </button>
                )}
                <button
                  onClick={() => handleDelete(m._id)}
                  disabled={busyId === m._id}
                  className="text-sm text-red-600 hover:underline disabled:opacity-50"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Messages;
