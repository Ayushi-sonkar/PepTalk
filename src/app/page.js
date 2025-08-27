'use client';

import { useState, useEffect } from 'react';
import ChatInterface from '../components/ChatInterface';

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    
    // Check if user is new (first time visiting)
    const hasVisited = localStorage.getItem('peptalk-has-visited');
    if (!hasVisited) {
      setShowWelcomeModal(true);
      localStorage.setItem('peptalk-has-visited', 'true');
    }
  }, []);

  const features = [
    {
      icon: '🤗',
      title: 'Empathetic Listening',
      description: 'I validate your emotions and provide a safe space to express yourself'
    },
    {
      icon: '🧠',
      title: 'Personalized Support',
      description: 'Adaptive responses based on your emotional state and preferences'
    },
    {
      icon: '🛡️',
      title: 'Crisis Detection',
      description: 'Immediate support and resources when you need them most'
    },
    {
      icon: '💪',
      title: 'Coping Strategies',
      description: 'Evidence-based techniques tailored to how you&apos;re feeling'
    },
    {
      icon: '🧘‍♀️',
      title: 'Mindfulness Tools',
      description: 'Breathing exercises, grounding techniques, and relaxation methods'
    },
    {
      icon: '📊',
      title: 'Emotional Awareness',
      description: 'Help you recognize and understand your emotional patterns'
    }
  ];

  const testimonials = [
    {
      text: "PepTalk helped me through my darkest moments. Having someone to talk to 24/7 made all the difference.",
      emotion: "💙"
    },
    {
      text: "The coping strategies actually work! I use the breathing techniques daily now.",
      emotion: "🌟"
    },
    {
      text: "Finally, an AI that doesn&apos;t judge. PepTalk just listens and supports.",
      emotion: "🤗"
    }
  ];

  return (
    <main className={`min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      {/* Welcome Modal */}
      {showWelcomeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full animate-fadeIn">
            <div className="text-center">
              <div className="text-4xl mb-4">💙</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">Welcome to PepTalk</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                I&apos;m here to provide a safe, judgment-free space where you can share your thoughts and feelings. 
                Together, we&apos;ll work through whatever you&apos;re experiencing.
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                <p className="text-sm text-blue-800">
                  <strong>Remember:</strong> I&apos;m here to support you, but if you&apos;re in crisis, 
                  please reach out to a mental health professional or call 988.
                </p>
              </div>
              <button
                onClick={() => setShowWelcomeModal(false)}
                className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2 rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all"
              >
                Let&apos;s Talk 💙
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6 animate-fadeIn">
            <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white p-4 rounded-full mr-4 shadow-lg">
              <span className="text-3xl">💙</span>
            </div>
            <div>
              <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                PepTalk
              </h1>
              <p className="text-lg text-gray-600 mt-1">Your Mental Health Companion</p>
            </div>
          </div>
          
          <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed mb-8 animate-slideInLeft">
            A compassionate AI companion designed to provide emotional support, validate your feelings, 
            and help you develop healthy coping strategies. You&apos;re not alone in this journey. 💜
          </p>

          {/* Key Features Pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-8 animate-slideInRight">
            <span className="bg-white px-4 py-2 rounded-full shadow-sm border border-purple-200 text-purple-700 font-medium">
              🤗 Always Empathetic
            </span>
            <span className="bg-white px-4 py-2 rounded-full shadow-sm border border-blue-200 text-blue-700 font-medium">
              🧠 Personalized Care
            </span>
            <span className="bg-white px-4 py-2 rounded-full shadow-sm border border-green-200 text-green-700 font-medium">
              🛡️ Crisis Support
            </span>
            <span className="bg-white px-4 py-2 rounded-full shadow-sm border border-orange-200 text-orange-700 font-medium">
              💪 Coping Tools
            </span>
            <span className="bg-white px-4 py-2 rounded-full shadow-sm border border-pink-200 text-pink-700 font-medium">
              🌱 Growth Focused
            </span>
          </div>

          {/* Call to Action */}
          <div className="mb-12">
            <button
              onClick={() => document.getElementById('chat-section').scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-purple-600 hover:to-blue-600 transition-all transform hover:scale-105 shadow-lg"
            >
              Start Your Conversation 💙
            </button>
            <p className="text-sm text-gray-500 mt-2">Free • Private • Available 24/7</p>
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            How PepTalk Supports You
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all hover:scale-105 animate-fadeIn"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-3xl mb-3">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Interface Section */}
        <div id="chat-section" className="mb-12">
          <ChatInterface />
        </div>

        {/* Testimonials Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            You&apos;re Not Alone
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 animate-fadeIn"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="text-2xl mb-3 text-center">{testimonial.emotion}</div>
                <p className="text-gray-700 italic text-center leading-relaxed">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mental Health Resources */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {/* Crisis Resources */}
          <div className="bg-gradient-to-r from-red-50 to-pink-50 border-2 border-red-200 rounded-lg p-6">
            <div className="flex items-center space-x-3 mb-4">
              <span className="text-2xl">🆘</span>
              <h3 className="text-xl font-bold text-red-800">Crisis Support</h3>
            </div>
            <div className="space-y-4 text-red-700">
              {/* US Resources */}
              <div className="bg-red-100 p-3 rounded border border-red-200">
                <h4 className="font-bold text-red-800 mb-2">🇺🇸 United States</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold">📞 Suicide Prevention:</span>
                    <a href="tel:988" className="text-red-600 hover:underline font-bold">988</a>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold">💬 Crisis Text:</span>
                    <span className="font-bold">Text HOME to 741741</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold">🚨 Emergency:</span>
                    <a href="tel:911" className="text-red-600 hover:underline font-bold">911</a>
                  </div>
                </div>
              </div>

              {/* International Resources */}
              <div className="bg-red-100 p-3 rounded border border-red-200">
                <h4 className="font-bold text-red-800 mb-2">🌍 International Crisis Lines</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                  <div>
                    <div className="font-semibold">🇬🇧 UK:</div>
                    <div>Emergency: <a href="tel:999" className="text-red-600 hover:underline font-bold">999</a></div>
                    <div>Samaritans: <a href="tel:116123" className="text-red-600 hover:underline font-bold">116 123</a></div>
                  </div>
                  <div>
                    <div className="font-semibold">🇨🇦 Canada:</div>
                    <div>Emergency: <a href="tel:911" className="text-red-600 hover:underline font-bold">911</a></div>
                    <div>Crisis Line: <a href="tel:1-833-456-4566" className="text-red-600 hover:underline font-bold">1-833-456-4566</a></div>
                  </div>
                  <div>
                    <div className="font-semibold">🇦🇺 Australia:</div>
                    <div>Emergency: <a href="tel:000" className="text-red-600 hover:underline font-bold">000</a></div>
                    <div>Lifeline: <a href="tel:13-11-14" className="text-red-600 hover:underline font-bold">13 11 14</a></div>
                  </div>
                  <div>
                    <div className="font-semibold">🇮🇳 India:</div>
                    <div>Emergency: <a href="tel:112" className="text-red-600 hover:underline font-bold">112</a></div>
                    <div>Suicide Prevention: <a href="tel:9152987821" className="text-red-600 hover:underline font-bold">91529 87821</a></div>
                  </div>
                  <div>
                    <div className="font-semibold">🇩🇪 Germany:</div>
                    <div>Emergency: <a href="tel:112" className="text-red-600 hover:underline font-bold">112</a></div>
                    <div>Crisis Line: <a href="tel:08001810771" className="text-red-600 hover:underline font-bold">0800 181 0771</a></div>
                  </div>
                  <div>
                    <div className="font-semibold">🇫🇷 France:</div>
                    <div>Emergency: <a href="tel:112" className="text-red-600 hover:underline font-bold">112</a></div>
                    <div>Suicide Prevention: <a href="tel:0145394000" className="text-red-600 hover:underline font-bold">01 45 39 40 00</a></div>
                  </div>
                </div>
                <div className="mt-3 text-xs">
                  <a 
                    href="https://findahelpline.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-red-600 hover:underline font-medium"
                  >
                    🔗 Find crisis helplines for other countries
                  </a>
                </div>
              </div>

              <p className="text-sm mt-4 bg-red-100 p-3 rounded border border-red-200">
                <strong>Remember:</strong> If you&apos;re having thoughts of self-harm or suicide, 
                please reach out for immediate professional help. You matter, and help is available 24/7.
              </p>
            </div>
          </div>

          {/* Wellness Resources */}
          <div className="bg-gradient-to-r from-green-50 to-teal-50 border-2 border-green-200 rounded-lg p-6">
                        <div className="flex items-center space-x-3 mb-4">
              <span className="text-2xl">🌱</span>
              <h3 className="text-xl font-bold text-green-800">Daily Wellness Tips</h3>
            </div>
            <div className="space-y-3 text-green-700">
              <div className="flex items-start space-x-2">
                <span>🫁</span>
                <span>Practice deep breathing for 2 minutes</span>
              </div>
              <div className="flex items-start space-x-2">
                <span>💧</span>
                <span>Stay hydrated - drink water regularly</span>
              </div>
              <div className="flex items-start space-x-2">
                <span>🚶‍♀️</span>
                <span>Take a short walk outside</span>
              </div>
              <div className="flex items-start space-x-2">
                <span>📝</span>
                <span>Write down three things you&apos;re grateful for</span>
              </div>
              <div className="flex items-start space-x-2">
                <span>😴</span>
                <span>Prioritize 7-9 hours of sleep</span>
              </div>
              <div className="flex items-start space-x-2">
                <span>👥</span>
                <span>Connect with someone you care about</span>
              </div>
            </div>
          </div>
        </div>

        {/* Professional Help Section */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0 text-2xl">🏥</div>
            <div>
              <h3 className="font-semibold text-blue-800 mb-3">When to Seek Professional Help</h3>
              <div className="text-sm text-blue-700 leading-relaxed space-y-2">
                <p>
                  <strong>PepTalk provides emotional support and coping strategies, but is not a replacement for professional mental health care.</strong>
                </p>
                <p>Consider reaching out to a mental health professional if you&apos;re experiencing:</p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Persistent feelings of sadness, anxiety, or hopelessness</li>
                  <li>Thoughts of self-harm or suicide</li>
                  <li>Difficulty functioning in daily life</li>
                  <li>Substance abuse issues</li>
                  <li>Relationship or family problems</li>
                  <li>Trauma or grief that feels overwhelming</li>
                </ul>
                <div className="mt-4 p-3 bg-blue-100 rounded border border-blue-300">
                  <p className="font-medium">
                    💡 <strong>Find Help:</strong> Visit{' '}
                    <a 
                      href="https://www.psychologytoday.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      Psychology Today
                    </a>{' '}
                    or{' '}
                    <a 
                      href="https://www.samhsa.gov/find-help/national-helpline" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      SAMHSA
                    </a>{' '}
                    to find mental health professionals in your area.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Privacy & Security */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <div className="flex items-start space-x-3">
            <span className="text-gray-600 text-xl">🔒</span>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Your Privacy Matters</h3>
              <div className="text-sm text-gray-600 leading-relaxed space-y-2">
                <p>
                  <strong>Complete Privacy:</strong> Your conversations with PepTalk are stored only in your browser&apos;s local storage. 
                  We don&apos;t save, analyze, or share your personal information with anyone.
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>No account registration required</li>
                  <li>No data sent to external servers for storage</li>
                  <li>Conversations are deleted when you clear your browser data</li>
                  <li>Anonymous usage - we don&apos;t track who you are</li>
                </ul>
                <p className="mt-3 p-3 bg-gray-100 rounded border border-gray-300">
                  <strong>Note:</strong> While PepTalk prioritizes your privacy, please remember that no digital platform 
                  can guarantee 100% security. For the most sensitive conversations, consider speaking with a licensed 
                  mental health professional in person.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-gray-200">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <span className="text-2xl">💙</span>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                PepTalk
              </span>
            </div>
            <p className="text-gray-600 mb-4">
              Compassionate AI mental health support, available whenever you need it.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500 mb-4">
              <span>🌍 Available 24/7</span>
              <span>🔒 Completely Private</span>
              <span>💝 Always Free</span>
              <span>🤗 Judgment-Free Zone</span>
            </div>
            <div className="text-xs text-gray-400 max-w-2xl mx-auto leading-relaxed">
              PepTalk is designed to provide emotional support and is not intended to replace professional mental health care, 
              therapy, or medical treatment. If you&apos;re experiencing a mental health crisis, please contact a mental health 
              professional, your doctor, or emergency services immediately.
            </div>
            <div className="mt-6 pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-400">
                Made with 💙 for mental health awareness and support
              </p>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}