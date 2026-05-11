import { useEffect, useState } from 'react';
import { ArrowDown, MapPin, Mail, ExternalLink } from 'lucide-react';
import { personalInfo, stats } from '../data/portfolioData';

const roles = [
  'Web Developer',
  'Digital Marketing Specialist',
  'IT Support Specialist',
  'SEO Expert',
  'WordPress Developer',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const current = roles[roleIndex];

    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 70);
      } else {
        timeout = setTimeout(() => setTyping(false), 2000);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  const scrollDown = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-start md:justify-center overflow-hidden bg-gray-950 pt-24 md:pt-0"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-500/8 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-900/10 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, #14b8a6 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-center min-h-[calc(100vh-6rem)] md:min-h-screen pb-10 md:pb-0">
          <div className="flex flex-col justify-center">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-4 tracking-tight leading-none">
              {personalInfo.name.split(' ')[0]}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400">
                {personalInfo.name.split(' ')[1]}
              </span>
            </h1>

            <div className="h-10 md:h-12 mb-6 flex items-center">
              <span className="text-xl md:text-2xl font-semibold text-gray-300">
                {displayed}
                <span className="ml-0.5 inline-block w-0.5 h-6 bg-teal-400 align-middle animate-blink" />
              </span>
            </div>

            <p className="text-gray-400 text-base md:text-lg max-w-xl mb-6 leading-relaxed">
              {personalInfo.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-8">
              <span className="flex items-center gap-1.5">
                <MapPin size={14} className="text-teal-400" />
                {personalInfo.location}
              </span>
              <span className="w-px h-4 bg-gray-700" />
              <span className="flex items-center gap-1.5">
                <Mail size={14} className="text-teal-400" />
                {personalInfo.email}
              </span>
              <span className="w-px h-4 bg-gray-700" />
              <span className="flex items-center gap-1.5">
                <ExternalLink size={14} className="text-teal-400" />
                {personalInfo.website}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-7 py-3 rounded-lg bg-teal-500 hover:bg-teal-400 text-white font-semibold text-sm transition-all duration-200 shadow-lg hover:shadow-teal-500/30 hover:-translate-y-0.5"
              >
                Contact
              </button>
              <button
                onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-7 py-3 rounded-lg border border-gray-700 hover:border-teal-500/50 text-gray-300 hover:text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                View My Work
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-xl">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-xl bg-gray-900/60 border border-gray-800/60 hover:border-teal-500/30 transition-all duration-300"
                >
                  <div className="text-2xl font-extrabold text-teal-400 mb-1">{stat.value}</div>
                  <div className="text-xs text-gray-500 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center mt-10 md:mt-0">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-br from-teal-400 via-cyan-400 to-blue-500 rounded-3xl blur-2xl opacity-75 group-hover:opacity-100 transition duration-700" />
              <div className="absolute inset-0 bg-gradient-to-br from-teal-400/30 to-cyan-400/30 rounded-3xl" />
              <div className="relative w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden aspect-[3/4] border border-white/10 bg-gray-900">
                <img
                  src="/Screenshot_2026-05-11_at_13.36.46.png"
                  alt={personalInfo.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-950/80 to-transparent rounded-3xl" />
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={scrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-600 hover:text-teal-400 transition-colors group"
        aria-label="Scroll down"
      >
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <ArrowDown size={16} className="animate-bounce group-hover:text-teal-400" />
      </button>
    </section>
  );
}
