import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
    <p className="font-mono text-signal-dim text-sm">404</p>
    <h1 className="font-display text-3xl font-bold mt-3">Page not found</h1>
    <p className="text-slate mt-3">The page you're looking for doesn't exist.</p>
    <Link to="/" className="mt-6 text-signal-dim underline text-sm">← Back to home</Link>
  </div>
);

export default NotFound;
