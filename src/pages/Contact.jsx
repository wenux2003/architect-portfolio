import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Page from '../components/Page.jsx';
import { RevealText, Rise } from '../components/Reveal.jsx';
import { ArrowIcon, WhatsAppIcon } from '../components/Icons.jsx';
import { site, categories } from '../data/site.js';

const types = [...Object.values(categories).map((c) => c.label), 'Interiors only', 'Something else'];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', type: types[0], location: '', message: '' });
  const [sent, setSent] = useState(false);
  const up = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  // No server yet: this opens the visitor's email app with the enquiry filled in.
  // Replace with a form service (Formspree, EmailJS, your own API) when going live.
  const submit = (e) => {
    e.preventDefault();
    const body = [
      `Name: ${form.name}`, `Email: ${form.email}`, `Phone: ${form.phone}`,
      `Project type: ${form.type}`, `Site location: ${form.location}`, '', form.message,
    ].join('\n');
    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(`New project enquiry: ${form.type}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <Page title={`Contact | ${site.name}`} label="Contact">
      <header className="phead wrap">
        <RevealText as="h1" className="phead-title" text="Let’s talk about your project" delay={0.5} stagger={0.07} />
        <Rise as="p" className="phead-text" delay={0.8}>
          Tell us a little about your site and what you want to build. We reply within two working days.
        </Rise>
      </header>

      <section className="contact wrap">
        <aside className="contact-info">
          <Rise>
            <h2 className="label">Email</h2>
            <a className="contact-big" href={`mailto:${site.contact.email}`}>
              <span className="roll" data-text={site.contact.email}>{site.contact.email}</span>
            </a>
          </Rise>
          <Rise delay={0.08}>
            <h2 className="label">Phone</h2>
            <a className="contact-big" href={`tel:${site.contact.phone.replace(/\s/g, '')}`}>
              <span className="roll" data-text={site.contact.phone}>{site.contact.phone}</span>
            </a>
            <a className="btn btn--dark wa-inline" href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noreferrer">
              <WhatsAppIcon size={18} /> Message on WhatsApp
            </a>
          </Rise>
          <Rise delay={0.16}>
            <h2 className="label">Studio</h2>
            <address>{site.contact.address.map((l) => <span key={l}>{l}</span>)}</address>
            <p className="muted">{site.contact.hours}</p>
            <a className="link" href={site.contact.mapLink} target="_blank" rel="noreferrer">Open in Google Maps</a>
          </Rise>
          <Rise delay={0.24}>
            <h2 className="label">Follow</h2>
            <div className="socials">
              {site.social.map((s) => <a key={s.label} className="link" href={s.url} target="_blank" rel="noreferrer">{s.label}</a>)}
            </div>
          </Rise>
        </aside>

        <Rise className="contact-form-wrap" delay={0.2}>
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div key="done" className="sent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h2 className="h2">Thank you, {form.name.split(' ')[0] || 'friend'}.</h2>
                <p>Your email app should have opened with the enquiry ready to send. If it did not, write to us at <a className="link" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.</p>
                <button className="btn btn--line" onClick={() => setSent(false)}>Edit the enquiry</button>
              </motion.div>
            ) : (
              <motion.form key="form" className="form" onSubmit={submit} exit={{ opacity: 0, y: -20 }}>
                <fieldset className="field-types">
                  <legend>What would you like to build?</legend>
                  <div className="chips">
                    {types.map((t) => (
                      <button type="button" key={t} className={`chip ${form.type === t ? 'is-on' : ''}`} onClick={() => setForm({ ...form, type: t })} aria-pressed={form.type === t}>
                        {form.type === t && <motion.span layoutId="type-chip" className="chip-bg" />}
                        <span className="chip-text">{t}</span>
                      </button>
                    ))}
                  </div>
                </fieldset>
                <div className="field-row">
                  <Field label="Your name" value={form.name} onChange={up('name')} required autoComplete="name" />
                  <Field label="Email" type="email" value={form.email} onChange={up('email')} required autoComplete="email" />
                </div>
                <div className="field-row">
                  <Field label="Phone" type="tel" value={form.phone} onChange={up('phone')} autoComplete="tel" />
                  <Field label="Site location" value={form.location} onChange={up('location')} placeholder="Town or area" />
                </div>
                <Field label="About the project" textarea value={form.message} onChange={up('message')} required placeholder="Land size, number of rooms, budget range, when you would like to start" />
                <button className="btn btn--brass btn--big" type="submit">Send enquiry <ArrowIcon /></button>
              </motion.form>
            )}
          </AnimatePresence>
        </Rise>
      </section>
    </Page>
  );
}

function Field({ label, textarea, ...props }) {
  const id = label.toLowerCase().replace(/\s+/g, '-');
  return (
    <label className="field" htmlFor={id}>
      <span>{label}{props.required && <em aria-hidden> *</em>}</span>
      {textarea ? <textarea id={id} rows={5} {...props} /> : <input id={id} {...props} />}
    </label>
  );
}
