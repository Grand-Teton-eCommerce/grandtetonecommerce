'use client'

import { useState, FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Button from '@/components/ui/Button'

// [TODO: replace with your real Formspree form ID from formspree.io]
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID'

type FormStatus = 'idle' | 'loading' | 'success' | 'error'

interface FormState {
  firstName: string
  lastName: string
  email: string
  company: string
  revenue: string
  challenge: string
  referral: string
  message: string
}

const initialState: FormState = {
  firstName: '',
  lastName: '',
  email: '',
  company: '',
  revenue: '',
  challenge: '',
  referral: '',
  message: '',
}

const inputClasses = 'w-full font-sans text-sm text-ink bg-white border border-border rounded-card px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber/50 focus:border-amber transition-colors placeholder:text-stone/60'
const labelClasses = 'block font-sans text-sm font-medium text-ink mb-2'

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState)
  const [status, setStatus] = useState<FormStatus>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          'First Name': form.firstName,
          'Last Name': form.lastName,
          Email: form.email,
          'Brand / Company': form.company,
          'Monthly Revenue Range': form.revenue,
          'Primary Challenge': form.challenge,
          'How did you hear about us?': form.referral,
          'Additional Info': form.message,
        }),
      })

      if (res.ok) {
        setStatus('success')
        setForm(initialState)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <AnimatePresence mode="wait">
      {status === 'success' ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-pine/10 border border-pine/20 rounded-card p-10 text-center"
        >
          <div className="font-serif text-2xl text-ink mb-3">Request Received</div>
          <p className="font-sans text-base text-stone leading-relaxed">
            Thank you for reaching out. David will review your submission and reply within 1 business day.
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={handleSubmit}
          className="space-y-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {/* Name row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="firstName" className={labelClasses}>First Name <span className="text-amber">*</span></label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                required
                value={form.firstName}
                onChange={handleChange}
                placeholder="John"
                className={inputClasses}
              />
            </div>
            <div>
              <label htmlFor="lastName" className={labelClasses}>Last Name <span className="text-amber">*</span></label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                required
                value={form.lastName}
                onChange={handleChange}
                placeholder="Smith"
                className={inputClasses}
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className={labelClasses}>Email <span className="text-amber">*</span></label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="john@yourbrand.com"
              className={inputClasses}
            />
          </div>

          {/* Company */}
          <div>
            <label htmlFor="company" className={labelClasses}>Brand / Company Name</label>
            <input
              id="company"
              name="company"
              type="text"
              value={form.company}
              onChange={handleChange}
              placeholder="Your Brand Co."
              className={inputClasses}
            />
          </div>

          {/* Revenue + Challenge */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="revenue" className={labelClasses}>Monthly Revenue Range</label>
              <select
                id="revenue"
                name="revenue"
                value={form.revenue}
                onChange={handleChange}
                className={inputClasses}
              >
                <option value="">Select range…</option>
                <option value="Under $50K">Under $50K</option>
                <option value="$50K–$250K">$50K–$250K</option>
                <option value="$250K–$1M">$250K–$1M</option>
                <option value="$1M–$5M">$1M–$5M</option>
                <option value="$5M+">$5M+</option>
              </select>
            </div>
            <div>
              <label htmlFor="challenge" className={labelClasses}>Primary Challenge</label>
              <select
                id="challenge"
                name="challenge"
                value={form.challenge}
                onChange={handleChange}
                className={inputClasses}
              >
                <option value="">Select one…</option>
                <option value="Paid Media">Paid Media</option>
                <option value="Email & SMS">Email &amp; SMS</option>
                <option value="CRO">Conversion Rate Optimization</option>
                <option value="Overall Growth Strategy">Overall Growth Strategy</option>
                <option value="Not Sure">Not Sure</option>
              </select>
            </div>
          </div>

          {/* Referral */}
          <div>
            <label htmlFor="referral" className={labelClasses}>How did you hear about us?</label>
            <input
              id="referral"
              name="referral"
              type="text"
              value={form.referral}
              onChange={handleChange}
              placeholder="Referral, Google, LinkedIn, etc."
              className={inputClasses}
            />
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className={labelClasses}>Anything else you&apos;d like us to know?</label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us about your brand, goals, or challenges…"
              className={`${inputClasses} resize-none`}
            />
          </div>

          {/* Error */}
          {status === 'error' && (
            <p className="font-sans text-sm text-red-600 bg-red-50 border border-red-200 rounded-card px-4 py-3">
              Something went wrong. Please try again or email us directly.
            </p>
          )}

          <Button
            type="submit"
            size="lg"
            disabled={status === 'loading'}
            className="w-full justify-center"
          >
            {status === 'loading' ? 'Sending…' : 'Request Discovery Call'}
          </Button>

          <p className="font-sans text-xs text-stone text-center">
            We respond to every inquiry within 1 business day.
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  )
}
