import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: 'Ada Lovelace',
    email: 'ada@compute.org',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <section id="contact" className="py-24 border-b border-white/10 px-6 sm:px-10 max-w-[1400px] mx-auto">
      {/* Section Header Line */}
      <div className="flex items-center gap-4 text-xs font-mono tracking-widest text-zinc-400 uppercase mb-20">
        <span className="text-zinc-500">[05]</span>
        <span className="text-white font-semibold">CONTACT</span>
        <div className="flex-1 h-px bg-white/10 relative">
          <div className="absolute left-[8%] -top-1 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Left Info & Social Links Column */}
        <div className="lg:col-span-5 space-y-12">
          <p className="text-zinc-300 text-xl sm:text-2xl font-grotesk font-light leading-snug max-w-md">
            Have a system that needs to scale, or a backend that needs rescuing? Send a note — or reach me directly.
          </p>

          {/* Social Links List */}
          <div className="border-t border-b border-white/10 divide-y divide-white/10">
            {[
              { label: 'GitHub', href: 'https://github.com' },
              { label: 'LinkedIn', href: 'https://linkedin.com' },
              { label: 'Email', href: 'mailto:aurelien.fibonacci@orbit.dev' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="py-5 flex items-center justify-between text-2xl sm:text-3xl font-syne font-bold text-white hover:text-zinc-300 transition-colors group"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-6 h-6 text-zinc-500 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </a>
            ))}
          </div>
        </div>

        {/* Right Contact Form Column */}
        <div className="lg:col-span-7">
          {submitted ? (
            <div className="p-12 border border-white/15 bg-white/[0.02] space-y-4 text-center">
              <CheckCircle2 className="w-12 h-12 text-white mx-auto animate-bounce" />
              <h4 className="font-syne text-2xl font-bold text-white">Message Dispatched</h4>
              <p className="font-mono text-xs text-zinc-400">
                INVARIANTS VERIFIED. EXPECT A RESPONSE WITHIN 24 HOURS.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 font-mono text-xs text-zinc-300 underline hover:text-white uppercase tracking-widest cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-10">
              {/* Field 01: NAME */}
              <div className="space-y-3 relative group">
                <label className="block font-mono text-xs text-zinc-500 tracking-widest uppercase">
                  01 / NAME
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ada Lovelace"
                  required
                  className="w-full bg-transparent text-xl sm:text-2xl font-grotesk text-white placeholder-zinc-700 py-3 border-b border-white/20 focus:border-white focus:outline-none transition-colors"
                />
                <div className="absolute right-0 bottom-4 w-2 h-2 rounded-full bg-white opacity-0 group-focus-within:opacity-100 transition-opacity" />
              </div>

              {/* Field 02: EMAIL */}
              <div className="space-y-3 relative group">
                <label className="block font-mono text-xs text-zinc-500 tracking-widest uppercase">
                  02 / EMAIL
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="ada@compute.org"
                  required
                  className="w-full bg-transparent text-xl sm:text-2xl font-grotesk text-white placeholder-zinc-700 py-3 border-b border-white/20 focus:border-white focus:outline-none transition-colors"
                />
              </div>

              {/* Field 03: MESSAGE */}
              <div className="space-y-3 relative group">
                <label className="block font-mono text-xs text-zinc-500 tracking-widest uppercase">
                  03 / MESSAGE
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about the system..."
                  className="w-full bg-transparent text-xl sm:text-2xl font-grotesk text-white placeholder-zinc-700 py-3 border-b border-white/20 focus:border-white focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-10 py-4 border border-white text-white font-mono text-xs tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300 cursor-pointer disabled:opacity-50"
                >
                  {loading ? 'TRANSMITTING...' : 'SEND MESSAGE'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
