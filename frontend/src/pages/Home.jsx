import { Link } from 'react-router-dom';
import { PROFILE } from '../data/profile.js';
import GrowthChart from '../components/GrowthChart.jsx';
import { SectionHeading } from '../components/UI.jsx';

const Home = () => {
  return (
    <div>
      {/* ---------- HERO ---------- */}
      <section className="bg-ink bg-grain text-paper relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-14 items-center">
          <div className="animate-fade-up">
            <p className="font-mono text-xs uppercase tracking-widest text-signal mb-5">
              {PROFILE.role}
            </p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.08]">
              I turn organic reach into
              <span className="text-signal"> enrollment revenue.</span>
            </h1>
            <p className="text-paper/70 mt-6 text-lg leading-relaxed max-w-lg">
              {PROFILE.name} — {PROFILE.subtitle}. {PROFILE.experience} building growth
              systems at Programming Hero.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <Link
                to="/case-studies"
                className="px-6 py-3 rounded-full bg-signal text-ink font-medium text-sm hover:bg-signal-dim transition-colors"
              >
                View case studies
              </Link>
              <Link
                to="/contact"
                className="px-6 py-3 rounded-full border border-paper/25 text-paper font-medium text-sm hover:border-signal hover:text-signal transition-colors"
              >
                Get in touch
              </Link>
            </div>
          </div>

          <GrowthChart />
        </div>
      </section>

      {/* ---------- STATS STRIP ---------- */}
      <section className="bg-ink-soft text-paper border-t border-paper/10">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-3 gap-8">
          {PROFILE.stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-mono text-2xl md:text-3xl font-semibold text-signal">{stat.value}</p>
              <p className="text-xs text-paper/50 mt-1">{stat.unit}</p>
              <p className="text-sm text-paper/80 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- ABOUT ---------- */}
      <section className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-[1fr_1.3fr] gap-14">
        <SectionHeading eyebrow="About" title="Growth is a system, not a stunt." />
        <div>
          <p className="text-ink/80 leading-relaxed text-lg">{PROFILE.bio}</p>

          <div className="mt-10 grid sm:grid-cols-2 gap-6">
            {PROFILE.timeline.map((item) => (
              <div key={item.title} className="border-l-2 border-signal-dim pl-5 py-1">
                <p className="font-mono text-xs text-slate uppercase tracking-widest">{item.year}</p>
                <p className="font-display font-semibold mt-1">{item.title}</p>
                <p className="text-sm text-slate mt-2 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- SKILLS ---------- */}
      <section className="bg-paper-dim border-y border-ink/10">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <SectionHeading
            eyebrow="Core Skills"
            title="The toolkit behind the numbers"
            description="Every metric on this site traces back to one of these disciplines, applied consistently over 4.5+ years."
          />

          <div className="space-y-6 max-w-2xl">
            {PROFILE.skills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-2 text-sm">
                  <span className="font-medium text-ink">{skill.name}</span>
                  <span className="font-mono text-slate">{skill.level}%</span>
                </div>
                <div className="h-1.5 bg-ink/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-signal-dim rounded-full"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-ink max-w-2xl mx-auto">
          Have a growth problem worth solving?
        </h2>
        <p className="text-slate mt-4 max-w-lg mx-auto">
          I'm always open to conversations about content, community, and organic growth strategy.
        </p>
        <Link
          to="/contact"
          className="inline-block mt-8 px-7 py-3 rounded-full bg-ink text-paper font-medium text-sm hover:bg-signal-dim hover:text-ink transition-colors"
        >
          Start a conversation →
        </Link>
      </section>
    </div>
  );
};

export default Home;
