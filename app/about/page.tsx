import Section from '@/components/Section'
import { Award, Mail, Linkedin } from 'lucide-react'

const teamMembers = [
  {
    name: 'Jalyn Roe',
    title: 'Strategy & Business Advisor',
    photo: '/Images/Jalyn Roe - Bust.png',
    bio: 'Jalyn brings extensive experience in strategic planning and organizational development. With a passion for simplifying complex challenges, she helps leaders transform vision into actionable strategies that drive measurable results.',
    linkedin: 'https://www.linkedin.com/in/jalyn-q-roe-24b49410',
  },
  {
    name: 'Steven Roe, Sr.',
    title: 'Strategy & Business Advisor',
    photo: '/Images/steven-roe-vest.png',
    bio: 'Steven Sr. combines decades of executive leadership with a unique ability to develop high-performing teams. His focus on people-centric strategies has helped numerous organizations achieve sustainable growth.',
    linkedin: '',
  },
]

export default function AboutPage() {
  return (
    <>
      <Section variant="gradient" className="pt-8 pb-16">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            About The Jael Group
          </h1>
          <p className="text-xl text-gray-700 leading-relaxed">
            We are a team of experienced strategy and business advisors dedicated to helping organizations achieve their full potential through Enjoyable, Effective, and Simple approaches.
          </p>
        </div>
      </Section>

      <Section variant="white">
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">
            Our Mission
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed text-center">
            To empower organizations and leaders to transform vision into measurable victories by providing strategic guidance, executive development, and team building services that are Enjoyable, Effective, and Simple.
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">
            Our Vision
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed text-center">
            To be the trusted partner that organizations turn to when they need clarity, direction, and results. We envision a business world where complexity is simplified and goals are achieved with confidence.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">
            The Paradigm Shift
          </h2>
          <div className="prose prose-lg mx-auto text-gray-700">
            <p className="mb-4">
              Traditional consulting often overcomplicates solutions. We believe in a different approach—one that makes success achievable and even enjoyable.
            </p>
            <p className="mb-4">
              The Jael Group represents a paradigm shift: instead of adding layers of complexity, we strip away unnecessary elements and focus on what truly matters. Our three-pillar philosophy—Enjoyable, Effective, Simple—guides everything we do.
            </p>
            <p>
              When you work with us, you{"'"}re not getting another consulting framework. You{"'"}re getting a partnership that respects your expertise, understands your challenges, and delivers solutions that work in the real world.
            </p>
          </div>
        </div>
      </Section>

      <Section variant="gray">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 pt-[10px]">
            Meet Our Founders
          </h2>
          <p className="text-xl text-gray-700">
            Experienced leaders with a passion for helping others succeed
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg"
            >
              <div className="h-64 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                <div className="w-40 h-40 bg-white rounded-full flex items-center justify-center shadow-lg overflow-hidden">
                  {member.photo ? (
                    <img 
                      src={member.photo} 
                      alt={member.name} 
                      className={index === 1 ? "w-56 h-56 object-cover rounded-full object-center" : "w-39 h-39 object-cover rounded-full"}
                      style={index === 1 ? { transform: 'translate(-20px, 50px) scale(1.265)' } : undefined}
                    />
                  ) : (
                    <Award className="h-20 w-20 text-gray-400" />
                  )}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-lg text-blue-600 font-semibold mb-4">
                  {member.title}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {member.bio}
                </p>
                <div className="mt-6 flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Mail className="h-5 w-5 text-blue-600" />
                    <a
                      href="mailto:info@thejaelgroup.com"
                      className="text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Contact {member.name}
                    </a>
                  </div>
                  {member.linkedin && (
                    <div className="flex items-center space-x-2">
                      <Linkedin className="h-5 w-5 text-blue-600" />
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-700 font-medium"
                      >
                        LinkedIn Profile
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}