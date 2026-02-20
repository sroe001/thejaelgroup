import Section from '@/components/Section'
import Button from '@/components/Button'
import { Star, TrendingUp, Building2 } from 'lucide-react'
import Link from 'next/link'

const testimonials = [
  {
    name: 'Laurie Westheimer',
    company: 'Technology Company',
    role: 'CEO',
    quote: 'The Jael Group transformed our approach to strategic planning. Their methods made complex challenges feel manageable and enjoyable. We\'ve seen measurable improvements in team performance and overall business outcomes.',
    featured: true,
    metrics: [
          { label: 'Team Efficiency', value: '+45%' },
          { label: 'Revenue Growth', value: '+32%' },
          { label: 'Client Satisfaction', value: '+28%' },
        ],
  },
  {
    name: 'Michael Chen',
    company: 'Healthcare Startup',
    role: 'Founder & CEO',
    quote: 'Working with The Jael Group was a game-changer. Their interim executive services provided the leadership we needed during a critical transition period. The results exceeded our expectations.',
    featured: false,
    metrics: null,
  },
  {
    name: 'Sarah Williams',
    company: 'Financial Services',
    role: 'VP of Operations',
    quote: 'The executive coaching program helped our leadership team develop new perspectives and skills. The ROI has been remarkable in both team performance and individual career growth.',
    featured: false,
    metrics: null,
  },
  {
    name: 'David Park',
    company: 'Manufacturing Firm',
    role: 'Director of Strategy',
    quote: 'Their team building workshops transformed how our departments collaborate. Communication improved dramatically, and we\'ve seen significant gains in project delivery speed.',
    featured: false,
    metrics: null,
  },
]

const clients = [
  'Fortune 500 Technology Companies',
  'Growing Mid-Market Firms',
  'Healthcare Organizations',
  'Financial Services Providers',
  'Manufacturing & Industrial',
  'Professional Services Firms',
]

export default function SuccessPage() {
  return (
    <>
      <Section variant="gradient" className="pt-8 pb-16">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Client Success Stories
          </h1>
          <p className="text-xl text-gray-700 leading-relaxed">
            Discover how organizations like yours have achieved measurable victories with The Jael Group.
          </p>
        </div>
      </Section>

      <Section variant="white">
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 md:p-12 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 mb-6">
                <Star className="h-6 w-6 text-yellow-500 fill-current" />
                <span className="text-lg font-semibold text-gray-900">Featured Success Story</span>
              </div>
              <blockquote className="text-2xl text-gray-700 italic leading-relaxed mb-6">
                {"\""}{testimonials[0].quote}{"\""}
              </blockquote>
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex-shrink-0" />
                <div>
                  <p className="font-bold text-gray-900 text-lg">
                    {testimonials[0].name}
                  </p>
                  <p className="text-gray-600">
                    {testimonials[0].role}, {testimonials[0].company}
                  </p>
                </div>
              </div>
              {testimonials[0].metrics && (
                <div className="grid grid-cols-3 gap-4">
                  {testimonials[0].metrics.map((metric, idx) => (
                    <div
                        key={idx}
                        className="text-center p-4 bg-white rounded-xl shadow-md"
                      >
                        <p className="text-3xl font-bold text-blue-600 mb-1">
                          {metric.value}
                        </p>
                        <p className="text-sm text-gray-600">{metric.label}</p>
                      </div>
                  ))}
                </div>
              )}
            </div>
            
            <div className="hidden lg:block">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 bg-white rounded-2xl shadow-lg">
                  <TrendingUp className="h-12 w-12 text-blue-600 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Measurable Results
                  </h3>
                  <p className="text-gray-600">
                    Every engagement delivers quantifiable outcomes that impact your bottom line.
                  </p>
                </div>
                <div className="p-6 bg-white rounded-2xl shadow-lg">
                  <Building2 className="h-12 w-12 text-purple-600 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Lasting Impact
                  </h3>
                  <p className="text-gray-600">
                    Our strategies create sustainable improvements that continue to deliver value long-term.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">
          More Success Stories
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.slice(1).map((testimonial, index) => (
            <div
                key={index}
                className="bg-white border-2 border-gray-100 rounded-2xl p-8 hover:border-blue-500 transition-all"
              >
              <Star className="h-5 w-5 text-yellow-500 fill-current mb-4" />
              <p className="text-gray-700 italic mb-6 leading-relaxed">
                {"\""}{testimonial.quote}{"\""}
              </p>
              <div>
                <p className="font-semibold text-gray-900">
                  {testimonial.name}
                </p>
                <p className="text-sm text-gray-600">
                  {testimonial.role}, {testimonial.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section variant="gray">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Outstanding Client List
          </h2>
          <p className="text-xl text-gray-700">
            Trusted by organizations across industries
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
          {clients.map((client, index) => (
            <div
                key={index}
                className="p-4 bg-white rounded-xl text-center shadow-md hover:shadow-lg transition-shadow"
              >
              <p className="text-sm font-medium text-gray-700">
                {client}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/contact">
            <Button size="lg">
                  Join Our Success Stories
                </Button>
          </Link>
        </div>
      </Section>
    </>
  )
}