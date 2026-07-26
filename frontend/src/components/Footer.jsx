import { Link } from 'react-router-dom';
import { PROFILE } from '../data/profile.js';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper mt-24">
      <div className="max-w-6xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-10">
        <div>
          <p className="font-display font-bold text-lg">{PROFILE.name}</p>
          <p className="text-slate text-sm mt-2 leading-relaxed">{PROFILE.title}</p>
        </div>

        <div>
          <p className="font-mono text-xs text-signal uppercase tracking-widest mb-3">Navigate</p>
          <ul className="space-y-2 text-sm">
            <li><Link to="/case-studies" className="text-paper/80 hover:text-signal">Case Studies</Link></li>
            <li><Link to="/blog" className="text-paper/80 hover:text-signal">Blog</Link></li>
            <li><Link to="/contact" className="text-paper/80 hover:text-signal">Contact</Link></li>
            <li><Link to="/admin/login" className="text-paper/40 hover:text-signal">Admin</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs text-signal uppercase tracking-widest mb-3">Connect</p>
          <ul className="space-y-2 text-sm">
            <li><a href={`mailto:${PROFILE.email}`} className="text-paper/80 hover:text-signal">{PROFILE.email}</a></li>
            <li><a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer" className="text-paper/80 hover:text-signal">LinkedIn</a></li>
            <li><a href={PROFILE.socials.facebook} target="_blank" rel="noreferrer" className="text-paper/80 hover:text-signal">Facebook</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/10 py-5 text-center text-xs text-paper/40 font-mono">
        © {year} {PROFILE.name}. Built with the MERN stack.
      </div>
    </footer>
  );
};

export default Footer;
