import React, { useEffect, useState } from 'react';
import { Send, Github, Linkedin, Instagram, Mail, Copy, Check, ArrowUpRight, Loader2, CircleAlert, CircleCheck } from 'lucide-react';
import emailjs from 'emailjs-com';
import { useSettings } from '../context/SettingsContext';
import SectionHeading from './SectionHeading';
import Reveal from './fx/Reveal';

const EMAIL = 'beatrizpires067@gmail.com';

const NETWORKS = [
  {
    name: 'LinkedIn',
    handle: 'Beatriz Pires',
    href: 'https://www.linkedin.com/in/beatriz-pires-ab9564337/',
    Icon: Linkedin,
    cls: 'from-sky-600 to-blue-500',
  },
  {
    name: 'GitHub',
    handle: '@Bia-06',
    href: 'https://github.com/Bia-06',
    Icon: Github,
    cls: 'from-gray-800 to-gray-600 dark:from-gray-600 dark:to-gray-500',
  },
  {
    name: 'Instagram',
    handle: '@biaapires.bp',
    href: 'https://www.instagram.com/biaapires.bp/',
    Icon: Instagram,
    cls: 'from-fuchsia-600 via-pink-500 to-orange-400',
  },
];

const inputCls =
  'peer w-full rounded-xl border border-gray-300/80 bg-white/70 px-4 pb-2.5 pt-6 text-gray-900 placeholder-transparent outline-none transition-all duration-300 focus:border-fuchsia-500 focus:bg-white focus:ring-4 focus:ring-fuchsia-500/15 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:focus:bg-white/[0.07]';

const labelCls =
  'pointer-events-none absolute left-4 top-2 text-xs font-medium text-gray-500 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-fuchsia-600 dark:text-gray-400 dark:peer-focus:text-fuchsia-400';

export default function Contact() {
  const { t } = useSettings();
  const c = t.contact;
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  useEffect(() => {
    emailjs.init('xJ7oXDOH7prO0fsoo');
  }, []);

  useEffect(() => {
    // O erro fica visível (tem o link de e-mail); só o sucesso some sozinho
    if (status !== 'success') return;
    const id = setTimeout(() => setStatus('idle'), 6000);
    return () => clearTimeout(id);
  }, [status]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const result = await emailjs.send('service_2nrg3fy', 'template_1837zuf', {
        from_name: form.name,
        from_email: form.email,
        message: form.message,
        to_email: EMAIL,
        reply_to: form.email,
      });
      if (result.status === 200) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Erro ao enviar:', error);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow={c.eyebrow}
          title={c.title}
          highlight={c.titleHighlight}
          subtitle={c.subtitle}
        />

        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Redes + e-mail */}
          <div className="flex flex-col gap-4">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-600 via-fuchsia-600 to-pink-500 p-6 text-white shadow-2xl shadow-fuchsia-600/25 sm:p-7">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
                <Mail className="h-8 w-8 opacity-90" />
                <p className="mt-4 text-sm font-medium text-white/80">E-mail</p>
                <a href={`mailto:${EMAIL}`} className="mt-1 block break-all font-display text-lg font-bold sm:text-xl">
                  {EMAIL}
                </a>
                <button
                  onClick={handleCopy}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white/20 px-4 py-2 text-sm font-semibold backdrop-blur transition-all hover:bg-white/30"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? c.copied : c.copy}
                </button>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <p className="px-1 pt-2 font-mono text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">
                {c.networks}
              </p>
            </Reveal>

            {NETWORKS.map(({ name, handle, href, Icon, cls }, i) => (
              <Reveal key={name} delay={150 + i * 80}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass group flex items-center gap-4 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:border-fuchsia-400/50 hover:shadow-xl hover:shadow-fuchsia-500/10"
                >
                  <span
                    className={`grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl bg-gradient-to-br ${cls} text-white shadow-md transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-gray-900 dark:text-white">{name}</p>
                    <p className="truncate text-sm text-gray-500 dark:text-gray-400">{handle}</p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-gray-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fuchsia-500" />
                </a>
              </Reveal>
            ))}
          </div>

          {/* Formulário */}
          <Reveal delay={120}>
            <form onSubmit={handleSubmit} className="glass relative flex h-full flex-col gap-4 rounded-3xl p-6 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="relative">
                  <input id="name" type="text" name="name" value={form.name} onChange={handleChange} required placeholder={c.namePh} className={inputCls} />
                  <label htmlFor="name" className={labelCls}>{c.name}</label>
                </div>
                <div className="relative">
                  <input id="email" type="email" name="email" value={form.email} onChange={handleChange} required placeholder={c.emailPh} className={inputCls} />
                  <label htmlFor="email" className={labelCls}>{c.email}</label>
                </div>
              </div>
              <div className="relative flex flex-1 flex-col">
                <textarea
                  id="message"
                  name="message"
                  rows={7}
                  value={form.message}
                  onChange={handleChange}
                  required
                  placeholder={c.messagePh}
                  className={`${inputCls} min-h-[180px] flex-1 resize-none`}
                />
                <label htmlFor="message" className={labelCls}>{c.message}</label>
              </div>

              <button type="submit" disabled={status === 'sending'} className="btn-primary group w-full py-4 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0">
                {status === 'sending' ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" /> {c.sending}
                  </>
                ) : (
                  <>
                    {c.send}
                    <Send className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1" />
                  </>
                )}
              </button>

              <div aria-live="polite" className="min-h-[1.5rem]">
                {status === 'success' && (
                  <p className="flex animate-fade-up items-center gap-2 rounded-xl bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-700 dark:text-emerald-300">
                    <CircleCheck className="h-4 w-4 flex-shrink-0" /> {c.success}
                  </p>
                )}
                {status === 'error' && (
                  <p className="flex animate-fade-up items-center gap-2 rounded-xl bg-red-500/10 px-4 py-3 text-sm font-medium text-red-700 dark:text-red-300">
                    <CircleAlert className="h-4 w-4 flex-shrink-0" />
                    <span>
                      {c.error}{' '}
                      <a
                        href={`mailto:${EMAIL}?subject=${encodeURIComponent(`${c.mailSubject} ${form.name}`.trim())}&body=${encodeURIComponent(form.message)}`}
                        className="font-semibold underline underline-offset-2"
                      >
                        {c.mailFallback}
                      </a>
                    </span>
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
