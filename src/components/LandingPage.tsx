import React from 'react';
import { Shield, Eye, Users, Zap, ArrowRight, CheckCircle, Sparkles, Star, Rocket, Globe } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  const features = [
    {
      icon: Eye,
      title: 'Real-time Detection',
      description: 'Advanced AI models detect deepfakes in images, videos, and audio with 99.2% accuracy',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Shield,
      title: 'Identity Protection',
      description: 'Create secure identity fingerprints and monitor for unauthorized use across platforms',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Users,
      title: 'Community Alerts',
      description: 'Stay informed about the latest scam tactics and threat intelligence from our network',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: Zap,
      title: 'Instant Response',
      description: 'Get immediate alerts and actionable guidance when suspicious content is detected',
      gradient: 'from-orange-500 to-red-500'
    }
  ];

  const benefits = [
    'Prevent identity theft and impersonation',
    'Protect against financial fraud',
    'Safeguard your reputation',
    'Real-time threat monitoring',
    'Expert security guidance',
    'Community-driven intelligence'
  ];

  const stats = [
    { value: '50M+', label: 'Files Analyzed', icon: Globe },
    { value: '99.2%', label: 'Detection Accuracy', icon: Star },
    { value: '24/7', label: 'Monitoring', icon: Eye },
    { value: '200K+', label: 'Users Protected', icon: Shield }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-40 left-1/2 w-60 h-60 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Hero Section */}
      <div className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="mb-8">
              <div className="inline-flex items-center space-x-4 bg-white/80 backdrop-blur-md rounded-full px-8 py-4 shadow-2xl border border-purple-100 hover:shadow-purple-500/25 transition-all duration-500 hover:scale-105">
                <div className="relative">
                  <Shield className="h-10 w-10 text-purple-600" />
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-ping"></div>
                </div>
                <span className="text-3xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                  NetraOne
                </span>
                <Sparkles className="h-6 w-6 text-purple-500 animate-pulse" />
              </div>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-extrabold text-gray-900 mb-8 leading-tight">
              <span className="inline-block hover:scale-105 transition-transform duration-300">Protect</span>{' '}
              <span className="inline-block hover:scale-105 transition-transform duration-300 delay-100">Your</span>{' '}
              <span className="inline-block hover:scale-105 transition-transform duration-300 delay-200">Digital</span>
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent block animate-pulse">
                Identity from AI Threats
              </span>
            </h1>
            
            <p className="text-2xl text-gray-700 mb-10 max-w-4xl mx-auto leading-relaxed font-medium">
              🚀 Advanced AI-powered platform that detects deepfakes, prevents identity misuse, 
              and protects you from sophisticated AI-generated scams in real-time. ✨
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-6 sm:space-y-0 sm:space-x-8 mb-16">
              <button
                onClick={onGetStarted}
                className="group inline-flex items-center space-x-3 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white px-10 py-5 rounded-2xl font-bold text-xl hover:shadow-2xl hover:shadow-purple-500/50 transform hover:scale-110 transition-all duration-300 animate-pulse hover:animate-none"
              >
                <Rocket className="h-6 w-6 group-hover:rotate-12 transition-transform duration-300" />
                <span>Get Protected Now</span>
                <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              
              <button className="group inline-flex items-center space-x-3 text-purple-700 px-10 py-5 border-2 border-purple-300 rounded-2xl font-bold text-xl hover:bg-purple-50 hover:border-purple-500 hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                <Eye className="h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
                <span>Watch Demo</span>
              </button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
              {stats.map((stat, index) => (
                <div key={index} className="text-center group cursor-pointer">
                  <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:shadow-purple-500/25 transform hover:scale-110 transition-all duration-300 border border-purple-100">
                    <stat.icon className="h-8 w-8 text-purple-600 mx-auto mb-3 group-hover:scale-125 transition-transform duration-300" />
                    <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">{stat.value}</div>
                    <div className="text-gray-700 font-medium">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 bg-white/80 backdrop-blur-md relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-50/50 to-pink-50/50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 relative">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Comprehensive Protection Against AI Threats
            </h2>
            <p className="text-2xl text-gray-700 max-w-4xl mx-auto font-medium">
              Our platform combines cutting-edge AI detection with real-time monitoring 
              to keep you safe from evolving digital threats.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 relative">
            {features.map((feature, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl group-hover:shadow-purple-500/25 transform hover:scale-105 hover:-translate-y-2 transition-all duration-500 border border-purple-100 relative overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                  <div className={`bg-gradient-to-br ${feature.gradient} p-4 rounded-2xl mx-auto mb-6 w-fit group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="h-12 w-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-purple-700 transition-colors duration-300">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-24 bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-40 h-40 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-2000"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative">
            <div className="relative">
              <h2 className="text-5xl font-bold text-gray-900 mb-8">
                Why Choose NetraOne?
              </h2>
              <p className="text-xl text-gray-700 mb-10 leading-relaxed">
                In an era where AI can clone anyone's voice, face, or digital presence, 
                you need advanced protection that stays ahead of emerging threats.
              </p>
              
              <div className="space-y-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-4 group cursor-pointer hover:bg-white/50 rounded-xl p-3 transition-all duration-300">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-1 rounded-full group-hover:scale-110 transition-transform duration-300">
                      <CheckCircle className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-gray-800 font-medium text-lg group-hover:text-purple-700 transition-colors duration-300">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-10 border border-purple-200 hover:shadow-purple-500/25 transition-all duration-500">
                <div className="space-y-8">
                  <div className="flex items-center space-x-5 p-4 bg-red-50 rounded-2xl hover:bg-red-100 transition-colors duration-300 cursor-pointer">
                    <div className="bg-gradient-to-r from-red-500 to-pink-500 p-3 rounded-xl shadow-lg">
                      <Eye className="h-6 w-6 text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">Deepfake Detected</h4>
                      <p className="text-gray-600">Suspicious video content found</p>
                    </div>
                    <div className="text-red-600 font-bold text-xl animate-pulse">94.2%</div>
                  </div>
                  
                  <div className="flex items-center space-x-5 p-4 bg-green-50 rounded-2xl hover:bg-green-100 transition-colors duration-300 cursor-pointer">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-3 rounded-xl shadow-lg">
                      <Shield className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">Identity Protected</h4>
                      <p className="text-gray-600">No unauthorized usage detected</p>
                    </div>
                    <div className="text-green-600 font-bold text-2xl">✓</div>
                  </div>
                  
                  <div className="flex items-center space-x-5 p-4 bg-blue-50 rounded-2xl hover:bg-blue-100 transition-colors duration-300 cursor-pointer">
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-3 rounded-xl shadow-lg">
                      <Users className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">Community Alert</h4>
                      <p className="text-gray-600">New scam pattern identified</p>
                    </div>
                    <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-full text-sm font-bold animate-bounce">New</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-24 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-black/10"></div>
          <div className="absolute top-10 left-10 w-20 h-20 bg-white/20 rounded-full animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/10 rounded-full animate-pulse animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 w-16 h-16 bg-white/15 rounded-full animate-pulse animation-delay-4000"></div>
        </div>
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-6xl font-bold text-white mb-8 relative">
            Ready to Protect Your Digital Identity?
            <Sparkles className="inline-block h-8 w-8 ml-4 animate-pulse" />
          </h2>
          <p className="text-2xl text-purple-100 mb-12 leading-relaxed">
            Join thousands of users who trust NetraOne to protect them from AI-generated threats.
          </p>
          <button
            onClick={onGetStarted}
            className="group inline-flex items-center space-x-4 bg-white text-purple-600 px-12 py-6 rounded-2xl font-bold text-2xl hover:shadow-2xl hover:shadow-white/25 transform hover:scale-110 transition-all duration-300 hover:bg-purple-50"
          >
            <Star className="h-8 w-8 group-hover:rotate-12 transition-transform duration-300" />
            <span>Start Your Free Trial</span>
            <ArrowRight className="h-8 w-8 group-hover:translate-x-2 transition-transform duration-300" />
          </button>
          <p className="text-purple-100 mt-6 text-lg">🎉 No credit card required • 14-day free trial • Cancel anytime</p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;