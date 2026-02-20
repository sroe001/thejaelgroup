'use client'

import { useState } from 'react'
import Section from '@/components/Section'
import Button from '@/components/Button'
import { Mail, Calendar, CheckCircle2, XCircle, Loader2 } from 'lucide-react'

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: {
        url: string
        parentElement: HTMLElement | null
        prefill?: Record<string, string>
        utm?: Record<string, string>
      }) => void
    }
  }
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    role: '',
    interest: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setSubmitted(true)
        setFormData({
          name: '',
          email: '',
          company: '',
          role: '',
          interest: '',
          message: '',
        })
        setTimeout(() => setSubmitted(false), 5000)
      } else {
        setError(data.error || 'Failed to submit form. Please try again.')
      }
    } catch {
      setError('An unexpected error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <>
      <Section variant="gradient" className="pt-10 pb-5">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-0">
            Start Your Journey
          </h1>
          <p className="text-xl text-gray-700 leading-relaxed mb-0">
            Ready to transform your vision into measurable victories? Let{"'"}s connect and explore how we can help.
          </p>
        </div>
      </Section>

      <Section variant="white" className="pt-5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Planning Design Team Intake
              </h2>
              <p className="text-gray-600 mb-6">
                Tell us about your challenges and goals. We{"'"}ll reach out with personalized recommendations.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                      placeholder="John Doe"
                      disabled={loading}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                      placeholder="john@example.com"
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="company"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Company Name *
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                      placeholder="Your Company"
                      disabled={loading}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="role"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Your Role *
                    </label>
                    <input
                      type="text"
                      id="role"
                      name="role"
                      required
                      value={formData.role}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                      placeholder="CEO, VP, Director, etc."
                      disabled={loading}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="interest"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Area of Interest *
                  </label>
                  <select
                    id="interest"
                    name="interest"
                    required
                    value={formData.interest}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                    disabled={loading}
                  >
                    <option value="">Select an option</option>
                    <option value="strategic-planning">
                      Strategic Planning
                    </option>
                    <option value="interim-executive">
                      Interim Executive Services
                    </option>
                    <option value="executive-coaching">
                      Executive Coaching
                    </option>
                    <option value="team-building">
                      Team Building
                    </option>
                    <option value="masterclass">
                      Online Master Classes
                    </option>
                    <option value="toolkit">
                      Strategic Toolkits
                    </option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Tell Us More About Your Needs *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors resize-none"
                    placeholder="Describe your challenges, goals, or what you're hoping to achieve..."
                    disabled={loading}
                  />
                </div>

                {submitted ? (
                  <div className="bg-green-50 border-2 border-green-500 rounded-xl p-6 text-center">
                    <CheckCircle2 className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <p className="text-green-700 font-semibold">
                      Thank you! We{"'"}ve received your information and will be in touch soon.
                    </p>
                  </div>
                ) : error ? (
                  <div className="bg-red-50 border-2 border-red-500 rounded-xl p-6 text-center">
                    <XCircle className="h-8 w-8 text-red-600 mx-auto mb-2" />
                    <p className="text-red-700 font-semibold">{error}</p>
                  </div>
                ) : (
                  <Button type="submit" size="lg" className="w-full" disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin mr-2" />
                        Submitting...
                      </>
                    ) : (
                      'Submit Inquiry'
                    )}
                  </Button>
                )}
              </form>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Other Ways to Connect
              </h3>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-blue-600 rounded-lg">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Email Us</p>
                    <a
                      href="mailto:thejaelgroup@gmail.com"
                      className="text-blue-600 hover:text-blue-700"
                    >
                      thejaelgroup@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-purple-600 rounded-lg">
                    <Calendar className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">
                      Schedule a Consultation
                    </p>
                    <a
                      href="https://calendly.com/thejaelgroup/30min"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-700"
                    >
                      Book time with our team
                    </a>
                  </div>
                </div>

                <div>
                  <p className="font-semibold text-gray-900 mb-4">
                    Our Services
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-600 rounded-full" />
                      <p className="text-gray-700">Strategic Planning</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-purple-600 rounded-full" />
                      <p className="text-gray-700">Interim Executive Services</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-pink-600 rounded-full" />
                      <p className="text-gray-700">Executive Coaching</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-600 rounded-full" />
                      <p className="text-gray-700">Team Building</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:pl-8">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Book a Consultation
              </h3>
              <p className="text-gray-600 mb-6">
                Schedule a 30-minute discovery call with our team to discuss your needs.
              </p>
              <div
                className="calendly-inline-widget"
                data-url="https://calendly.com/thejaelgroup/30min"
                style={{ minWidth: '320px', height: '630px' }}
                suppressHydrationWarning
              />
              <script
                src="https://assets.calendly.com/assets/external/widget.js"
                async
              />
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
