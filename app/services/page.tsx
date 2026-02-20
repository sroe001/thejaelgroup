import Section from '@/components/Section'
import Button from '@/components/Button'
import { Target, Users, Briefcase, Trophy } from 'lucide-react'
import Link from 'next/link'

const services = [
  {
    icon: Target,
    title: 'Strategic Planning',
    description: 'Transform your vision into actionable strategies with our proven planning framework.',
    longDescription: 'Our strategic planning services help organizations define clear objectives, assess current capabilities, and create roadmaps for sustainable growth. We work closely with leadership to identify opportunities, mitigate risks, and align resources with your vision.',
    features: [
      'Vision-to-action roadmaps',
      'Market analysis and positioning',
      'Resource allocation optimization',
      'Performance metrics and tracking',
    ],
  },
  {
    icon: Briefcase,
    title: 'Interim Executive',
    description: 'Experienced leadership during transitions and critical business periods.',
    longDescription: 'Our interim executives bring immediate expertise to fill leadership gaps, manage transitions, or lead special initiatives. With deep experience across industries, we ensure continuity while driving progress.',
    features: [
      'Immediate leadership capability',
      'Change management expertise',
      'Team stabilization and alignment',
      'Smooth succession planning',
    ],
  },
  {
    icon: Users,
    title: 'Executive Coaching',
    description: 'Develop transformational leadership that drives organizational success.',
    longDescription: 'Our executive coaching programs are designed to unlock leadership potential and enhance decision-making capabilities. We work one-on-one with executives to build skills, overcome challenges, and achieve career goals.',
    features: [
      'Personalized development plans',
      '360-degree feedback integration',
      'Leadership style refinement',
      'Career advancement strategies',
    ],
  },
  {
    icon: Trophy,
    title: 'Team Building',
    description: 'Create cohesive, high-performing teams that deliver exceptional results.',
    longDescription: 'Our team building services transform groups into aligned, motivated teams. Through facilitated sessions, workshops, and ongoing support, we improve communication, collaboration, and collective performance.',
    features: [
      'Team alignment workshops',
      'Communication enhancement',
      'Conflict resolution strategies',
      'Team culture development',
    ],
  },
]

export default function ServicesPage() {
  return (
    <>
      <Section variant="gradient" className="pt-8 pb-16">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Our Services
          </h1>
          <p className="text-xl text-gray-700 leading-relaxed mb-8">
            Comprehensive solutions for strategic growth and organizational excellence. Choose the services that align with your goals.
          </p>
          <Link href="/contact">
            <Button size="lg">
                Discuss Your Needs
              </Button>
          </Link>
        </div>
      </Section>

      <Section variant="white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white border-2 border-gray-100 rounded-2xl p-8 hover:border-blue-500 transition-all hover:shadow-xl"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="p-3 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl">
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {service.title}
                </h2>
              </div>
              
              <p className="text-lg text-gray-700 mb-6">
                {service.description}
              </p>
              
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  What We Deliver
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.longDescription}
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Key Features
                </h3>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section variant="gray" className="text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Let{"'"}s discuss how our services can help you achieve your goals. We offer a complimentary initial consultation to understand your needs.
          </p>
          <Link href="/contact">
            <Button size="lg">
                  Schedule Consultation
                </Button>
          </Link>
        </div>
      </Section>
    </>
  )
}