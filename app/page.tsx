import Section from '@/components/Section'
import Button from '@/components/Button'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function HomePage() {
  return (
    <>
      <Section variant="gradient" className="pt-16 pb-20">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-black">
            Welcome To The Jael Group
          </h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Turning Vision Into{' '}
              <span className="text-purple-600">Measurable</span>
              <span className="text-yellow-500"> Victories</span>
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              We deliver high-impact outcomes, every time. Our approach is built on three pillars:
              Enjoyable, Effective, and Simple.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button size="lg">
                  Start Your Journey
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline">
                  Explore Services
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-3xl transform rotate-3" />
            <div className="relative bg-white p-8 rounded-3xl shadow-2xl">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Image
                    src="/Images/strategic-planning.png"
                    alt="Strategic Planning"
                    width={48}
                    height={48}
                    className="h-12 w-auto flex-shrink-0 border border-black"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Strategic Planning</h3>
                    <p className="text-gray-600">Transform your vision into actionable strategies</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Image
                    src="/Images/Executive Coaching.png"
                    alt="Executive Coaching"
                    width={48}
                    height={48}
                    className="h-12 w-auto flex-shrink-0 border border-black"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Executive Coaching</h3>
                    <p className="text-gray-600">Develop leadership that drives results</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Image
                    src="/Images/team-building.png"
                    alt="Team Building"
                    width={48}
                    height={48}
                    className="h-12 w-auto flex-shrink-0 border border-black"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Team Building</h3>
                    <p className="text-gray-600">Create cohesive, high-performing teams</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>
      
      <Section variant="white">
        <div className="bg-yellow-500 py-[10px] px-4 mb-16">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-[#47034E] mb-4">
              Our Philosophy: Enjoyable, Effective, Simple
            </h2>
            <p className="text-xl text-gray-900">
              We believe the best results come from an approach that{"'"}s engaging, results-driven, and straightforward.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center space-y-4 p-8 bg-blue-50 rounded-2xl">
            <div className="flex items-center justify-center w-80 h-44 bg-blue-600 rounded-lg mb-4 mx-auto overflow-hidden">
              <Image
                src="/Images/Lodge Training Retreat.png"
                alt="Lodge Training Retreat"
                width={384}
                height={224}
                className="object-cover"
              />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Enjoyable</h3>
            <p className="text-gray-600">
              Engaging experiences that inspire and motivate your team to achieve their best.
            </p>
          </div>
          
          <div className="text-center space-y-4 p-8 bg-purple-50 rounded-2xl">
            <div className="flex items-center justify-center w-80 h-44 bg-purple-600 rounded-lg mb-4 mx-auto overflow-hidden">
              <Image
                src="/Images/Effective Proven Strategies.png"
                alt="Effective Proven Strategies"
                width={384}
                height={224}
                className="object-cover"
              />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Effective</h3>
            <p className="text-gray-600">
              Proven strategies that deliver measurable, tangible outcomes every time.
            </p>
          </div>
          
          <div className="text-center space-y-4 p-8 bg-pink-50 rounded-2xl">
            <div className="flex items-center justify-center w-80 h-44 bg-pink-600 rounded-lg mb-4 mx-auto overflow-hidden">
              <Image
                src="/Images/simple-clear-straightforward.png"
                alt="Simple"
                width={384}
                height={224}
                className="object-cover"
              />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Simple</h3>
            <p className="text-gray-600">
              Clear, straightforward processes that eliminate complexity and drive clarity.
            </p>
          </div>
        </div>
      </Section>
      
      <Section variant="gray">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Ready to Transform Your Business?
            </h2>
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0" />
                <p className="text-gray-700">Expert guidance from experienced advisors</p>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0" />
                <p className="text-gray-700">Tailored strategies for your unique challenges</p>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0" />
                <p className="text-gray-700">Measurable results and ROI focus</p>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0" />
                <p className="text-gray-700">Ongoing support and partnership approach</p>
              </div>
            </div>
            <Link href="/contact">
              <Button size="lg">
                  Schedule a Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
            </Link>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              What Our Clients Say
            </h3>
            <blockquote className="text-lg text-gray-700 italic mb-6">
              {"\""}The Jael Group transformed our approach to strategic planning. Their methods made complex challenges feel manageable and enjoyable. We{"'"}ve seen measurable improvements in team performance and overall business outcomes.{"\""}
            </blockquote>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full" />
              <div>
                <p className="font-semibold text-gray-900">Laurie Westheimer</p>
                <p className="text-sm text-gray-600">CEO, Technology Company</p>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}