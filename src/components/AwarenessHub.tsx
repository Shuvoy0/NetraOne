import React, { useState } from 'react';
import { BookOpen, AlertTriangle, Users, Lightbulb, ExternalLink, Clock, TrendingUp } from 'lucide-react';
import { ScamAlert } from '../types';

interface AwarenessHubProps {
  scamAlerts: ScamAlert[];
}

const AwarenessHub: React.FC<AwarenessHubProps> = ({ scamAlerts }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Alerts', count: scamAlerts.length },
    { id: 'Business Fraud', label: 'Business', count: scamAlerts.filter(s => s.category === 'Business Fraud').length },
    { id: 'Personal Scam', label: 'Personal', count: scamAlerts.filter(s => s.category === 'Personal Scam').length },
    { id: 'Technology', label: 'Technology', count: scamAlerts.filter(s => s.category === 'Technology').length },
  ];

  const filteredAlerts = selectedCategory === 'all' 
    ? scamAlerts 
    : scamAlerts.filter(alert => alert.category === selectedCategory);

  const educationalResources = [
    {
      title: 'How to Spot Deepfake Videos',
      description: 'Learn the key visual and audio indicators that reveal AI-generated content',
      type: 'Guide',
      duration: '5 min read',
      level: 'Beginner'
    },
    {
      title: 'Voice Cloning Protection Strategies',
      description: 'Protect yourself from voice cloning scams with these proven techniques',
      type: 'Tutorial',
      duration: '8 min read',
      level: 'Intermediate'
    },
    {
      title: 'Business Email Compromise Prevention',
      description: 'Advanced strategies to prevent CEO fraud and business impersonation',
      type: 'Best Practices',
      duration: '12 min read',
      level: 'Advanced'
    }
  ];

  const statistics = [
    { label: 'Deepfake Incidents Reported', value: '2,847', change: '+23%', period: 'this month' },
    { label: 'Financial Loss Prevented', value: '$1.2M', change: '+45%', period: 'this quarter' },
    { label: 'People Protected', value: '15,429', change: '+18%', period: 'this year' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Cyber Awareness Hub</h1>
        <p className="text-emerald-100">Stay informed about the latest threats and protection strategies</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statistics.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">{stat.label}</h3>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
            <div className="flex items-center space-x-1">
              <span className="text-sm font-semibold text-green-600">{stat.change}</span>
              <span className="text-sm text-gray-500">{stat.period}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Scam Alerts */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Active Threat Alerts</h2>
              <AlertTriangle className="h-5 w-5 text-orange-500" />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-6">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-orange-100 text-orange-800'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <span>{category.label}</span>
                  <span className="bg-white px-1.5 py-0.5 rounded-full text-xs">{category.count}</span>
                </button>
              ))}
            </div>

            {/* Alert List */}
            <div className="space-y-4">
              {filteredAlerts.map((alert) => (
                <div key={alert.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          alert.severity === 'high' ? 'bg-red-100 text-red-800' :
                          alert.severity === 'medium' ? 'bg-orange-100 text-orange-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {alert.severity.toUpperCase()}
                        </span>
                        <span className="text-xs text-gray-500">{alert.category}</span>
                      </div>
                      <h3 className="font-medium text-gray-900 mb-2">{alert.title}</h3>
                      <p className="text-sm text-gray-600 mb-3">{alert.description}</p>
                      
                      <div className="mb-3">
                        <h4 className="text-sm font-medium text-gray-900 mb-1">Prevention Tips:</h4>
                        <ul className="text-xs text-gray-600 space-y-1">
                          {alert.preventionTips.slice(0, 2).map((tip, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <span className="text-green-500 mt-0.5">•</span>
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{alert.date.toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-3 w-3" />
                        <span>{alert.affectedRegions.join(', ')}</span>
                      </div>
                    </div>
                    <button className="text-xs text-blue-600 hover:text-blue-800 font-medium">
                      View Full Alert
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Educational Resources */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-2 mb-4">
              <BookOpen className="h-5 w-5 text-blue-600" />
              <h2 className="text-lg font-semibold text-gray-900">Learning Resources</h2>
            </div>
            
            <div className="space-y-4">
              {educationalResources.map((resource, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-gray-900 text-sm leading-tight">{resource.title}</h3>
                    <ExternalLink className="h-3 w-3 text-gray-400 flex-shrink-0 mt-0.5" />
                  </div>
                  <p className="text-xs text-gray-600 mb-3">{resource.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-xs">
                      <span className={`px-2 py-1 rounded-full font-medium ${
                        resource.level === 'Beginner' ? 'bg-green-100 text-green-800' :
                        resource.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {resource.level}
                      </span>
                      <span className="text-gray-500">{resource.duration}</span>
                    </div>
                    <span className="text-xs text-blue-600 font-medium">{resource.type}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Tips */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Lightbulb className="h-5 w-5 text-yellow-500" />
              <h2 className="text-lg font-semibold text-gray-900">Daily Safety Tip</h2>
            </div>
            
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4">
              <h3 className="font-medium text-gray-900 mb-2">
                Verify Before You Trust
              </h3>
              <p className="text-sm text-gray-700">
                When receiving unexpected calls or messages claiming to be from family, friends, or colleagues 
                asking for money or sensitive information, always verify their identity through a separate 
                communication channel before responding.
              </p>
            </div>
          </div>

          {/* Report Incident */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Report an Incident</h2>
            <p className="text-sm text-gray-600 mb-4">
              Help protect the community by reporting suspected deepfake incidents
            </p>
            <button className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors">
              Report Incident
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AwarenessHub;