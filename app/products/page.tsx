'use client'

import { useState } from 'react'
import Section from '@/components/Section'
import Button from '@/components/Button'
import { Video, Package, Star, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const products = [
  {
    type: 'masterclass',
    title: 'Strategic Planning Masterclass',
    description: 'Master our proven strategic planning framework. Learn to transform vision into actionable strategies that drive measurable results.',
    price: 297,
    features: [
      '8 comprehensive video modules',
      'Downloadable templates and worksheets',
      'Case studies from real engagements',
      'Lifetime access to content',
      'Community forum access',
    ],
    duration: '4 hours',
    level: 'Intermediate',
  },
  {
    type: 'masterclass',
    title: 'Executive Leadership Masterclass',
    description: 'Develop transformational leadership skills. Learn coaching techniques, decision-making frameworks, and team development strategies.',
    price: 397,
    features: [
      '12 in-depth video sessions',
      'Leadership assessment tools',
      'Peer learning community',
      '1-on-1 coaching session',
      'Certificate of completion',
    ],
    duration: '6 hours',
    level: 'Advanced',
  },
  {
    type: 'toolkit',
    title: 'Team Building Toolkit',
    description: 'Complete toolkit for building cohesive, high-performing teams. Includes exercises, facilitation guides, and measurement tools.',
    price: 197,
    features: [
      '20+ team exercises and activities',
      'Facilitation templates',
      'Team assessment surveys',
      'Progress tracking tools',
      'Implementation guide',
    ],
    duration: 'Self-paced',
    level: 'Beginner',
  },
  {
    type: 'toolkit',
    title: 'Strategic Planning Toolkit',
    description: 'Everything you need to create effective strategic plans. Templates, frameworks, and examples for immediate implementation.',
    price: 247,
    features: [
      'Strategic planning templates',
      'SWOT and PESTLE analysis tools',
      'Goal-setting frameworks',
      'KPI tracking dashboards',
      'Annual review templates',
    ],
    duration: 'Self-paced',
    level: 'Intermediate',
  },
]

export default function ProductsPage() {
  const [filter, setFilter] = useState<'all' | 'masterclass' | 'toolkit'>('all')
  
  const filteredProducts = filter === 'all'
    ? products
    : products.filter((p) => p.type === filter)
  
  return (
    <>
      <Section variant="gradient" className="pt-8 pb-16">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Online Master Classes & Strategic Toolkits
          </h1>
          <p className="text-xl text-gray-700 leading-relaxed mb-8">
            Transform your skills and capabilities with our comprehensive learning resources. Perfect for leaders and teams ready to level up.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              variant={filter === 'all' ? 'primary' : 'outline'}
              onClick={() => setFilter('all')}
            >
              All Products
            </Button>
            <Button
              variant={filter === 'masterclass' ? 'primary' : 'outline'}
              onClick={() => setFilter('masterclass')}
            >
              <Video className="mr-2 h-5 w-5" />
              Master Classes
            </Button>
            <Button
              variant={filter === 'toolkit' ? 'primary' : 'outline'}
              onClick={() => setFilter('toolkit')}
            >
              <Package className="mr-2 h-5 w-5" />
              Toolkits
            </Button>
          </div>
        </div>
      </Section>

      <Section variant="white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProducts.map((product, index) => (
            <div
                key={index}
                className="bg-white border-2 border-gray-100 rounded-2xl overflow-hidden hover:border-blue-500 transition-all hover:shadow-xl"
              >
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    {product.type === 'masterclass' ? (
                      <Video className="h-6 w-6 text-blue-600" />
                    ) : (
                      <Package className="h-6 w-6 text-purple-600" />
                    )}
                    <span className="text-sm font-semibold text-gray-700 uppercase">
                      {product.type}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                            key={star}
                            className="h-4 w-4 text-yellow-500 fill-current"
                          />
                    ))}
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  {product.title}
                </h2>
                <p className="text-gray-700">
                  {product.description}
                </p>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600">Duration:</span>
                      <span className="text-sm font-semibold text-gray-900">
                        {product.duration}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600">Level:</span>
                      <span className="text-sm font-semibold text-gray-900">
                        {product.level}
                      </span>
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-blue-600">
                    ${product.price}
                  </div>
                </div>
                
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    What{"'"}s Included
                  </h3>
                  <ul className="space-y-2">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="w-2 h-2 bg-white rounded-full" />
                        </div>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Button className="w-full" size="lg">
                  Get Instant Access
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section variant="gray" className="text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Questions About Our Products?
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Our team is here to help you choose the right resources for your needs. Contact us for personalized recommendations.
          </p>
          <Link href="/contact">
            <Button size="lg">
                  Contact Our Team
                </Button>
          </Link>
        </div>
      </Section>
    </>
  )
}