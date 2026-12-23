import React, { useState } from 'react';
import { Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { profileData } from '../../data/profile';
import { mac } from '../UI/mac';

export const MailWindow: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website_hp: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      setStatus('error');
      setStatusMessage('Please fill in all required fields.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setStatus('error');
      setStatusMessage('Please enter a valid email address.');
      return;
    }

    setStatus('loading');
    setStatusMessage('');

    try {
      const response = await fetch('/api/send-mail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          hp: formData.website_hp,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setStatusMessage(data.message || 'Your message was sent successfully!');
        confetti({
          particleCount: 30,
          spread: 50,
          origin: { y: 0.6 },
          colors: ['#38BDF8', '#34D399', '#FB7185', '#A78BFA'],
        });
        setFormData({ name: '', email: '', subject: '', message: '', website_hp: '' });
      } else {
        setStatus('error');
        setStatusMessage(data.error || 'Failed to deliver message. Use the mail app link instead.');
      }
    } catch (err) {
      console.error('Mail submit error:', err);
      setStatus('error');
      setStatusMessage('Couldn’t reach the server. Use the mail app link instead.');
    }
  };

  const mailtoFallbackUrl = `mailto:${profileData.email}?subject=${encodeURIComponent(
    formData.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `From: ${formData.name || 'Visitor'} (${formData.email || 'Email'})\n\n${formData.message}`
  )}`;

  const rowClass = `flex items-center gap-2 px-5 h-11 border-b text-[14px] ${mac.hairline}`;
  const inputClass = 'flex-1 min-w-0 h-full bg-transparent outline-none placeholder:text-black/40 dark:placeholder:text-white/40';

  return (
    <form onSubmit={handleSubmit} noValidate className={`h-full flex flex-col ${mac.window}`}>
      <div className={`h-12 flex-shrink-0 px-4 flex items-center justify-between ${mac.toolbar}`}>
        <span className="text-[13px] font-semibold">New Message</span>
        <button type="submit" disabled={status === 'loading'} className={mac.primary}>
          <Send className="w-3.5 h-3.5" />
          {status === 'loading' ? 'Sending' : 'Send'}
        </button>
      </div>

      {/* Honeypot field */}
      <div className="hidden" aria-hidden="true">
        <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" value={formData.website_hp} onChange={handleChange} />
      </div>

      <div className={rowClass}>
        <span className={mac.secondary}>To:</span>
        <span className="px-2 py-0.5 rounded-md bg-[#0A6CFF]/15 text-[#0050C0] dark:text-[#8DC1FF] truncate" title={profileData.email}>
          {profileData.name}
        </span>
      </div>
      <label className={rowClass}>
        <span className={mac.secondary}>Your name:</span>
        <input type="text" name="name" required autoComplete="name" value={formData.name} onChange={handleChange} className={inputClass} />
      </label>
      <label className={rowClass}>
        <span className={mac.secondary}>Your email:</span>
        <input type="email" name="email" required autoComplete="email" value={formData.email} onChange={handleChange} className={inputClass} />
      </label>
      <label className={rowClass}>
        <span className={mac.secondary}>Subject:</span>
        <input type="text" name="subject" required value={formData.subject} onChange={handleChange} className={inputClass} />
      </label>
      <textarea
        name="message"
        required
        aria-label="Message"
        placeholder="Hi Bhoomi, I came across your portfolio and wanted to connect about..."
        value={formData.message}
        onChange={handleChange}
        className="flex-1 min-h-[140px] px-5 py-4 bg-transparent outline-none resize-none text-[14px] leading-relaxed placeholder:text-black/40 dark:placeholder:text-white/40"
      />

      <div role="status" className={`flex-shrink-0 px-5 py-2.5 border-t flex items-center justify-between gap-4 text-[13px] ${mac.hairline}`}>
        {status === 'success' && <span className="text-[#1B7F35] dark:text-[#4CD964]">{statusMessage}</span>}
        {status === 'error' && <span className="text-[#C5221F] dark:text-[#FF7B72]">{statusMessage}</span>}
        <a href={mailtoFallbackUrl} className={`ml-auto flex-shrink-0 ${mac.link}`}>Open in your mail app</a>
      </div>
    </form>
  );
};
