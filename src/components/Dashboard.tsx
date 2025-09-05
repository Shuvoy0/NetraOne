import React from 'react';
import { Shield, AlertTriangle, Eye, TrendingUp, Users, Clock, Zap, Activity, Target } from 'lucide-react';
import { DetectionResult, Alert } from '../types';

interface DashboardProps {
  detectionResults: DetectionResult[];
  alerts: Alert[];
}

const Dashboard: React.FC<DashboardProps> = ({ detectionResults, alerts }) => {
  const totalScans = detectionResults.length;
  const deepfakeCount = detectionResults.filter(r => r.isDeepfake).length;
  const criticalAlerts = alerts.filter(a => a.severity === 'critical').length;
  const detectionRate = totalScans > 0 ? (deepfakeCount / totalScans * 100).toFixed(1) : '0';

  const stats = [
    {
      label: 'Total Scans',
      value: totalScans.toString(),
      icon: Eye,
      color: 'from-blue-500 to-cyan-500',
      change: '+12%'
    },
    {
      label: 'Deepfakes Detected',
      value: deepfakeCount.toString(),
      icon: AlertTriangle,
      color: 'from-red-500 to-pink-500',
      change: '+8%'
    },
    {
      label: 'Detection Rate',
      value: `${detectionRate}%`,
      icon: TrendingUp,
      color: 'from-green-500 to-emerald-500',
      change: '+2.1%'
    },
    {
      label: 'Critical Alerts',
      value: criticalAlerts.toString(),
      icon: Shield,
      color: 'from-orange-500 to-red-500',
      change: '-5%'
    }
  ];

  return (
    <div className="space-y-8 relative">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-purple-200 to-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-blue-200 to-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-2000"></div>
      </div>

      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-3xl p-8 text-white shadow-2xl hover:shadow-purple-500/25 transition-all duration-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
        <div className="relative">
          <div className="flex items-center space-x-4 mb-4">
            <div className="bg-white/20 p-3 rounded-2xl">
              <Activity className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold">Dashboard Overview</h1>
            <div className="flex space-x-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse animation-delay-1000"></div>
              <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse animation-delay-2000"></div>
            </div>
          </div>
          <p className="text-purple-100 text-xl">🛡️ Monitor your digital identity protection in real-time with advanced AI analytics</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-xl hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 border border-purple-100 group cursor-pointer">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-gray-600 uppercase tracking-wide">{stat.label}</p>
                <p className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mt-2 group-hover:scale-110 transition-transform duration-300">{stat.value}</p>
                <div className="flex items-center mt-3">
                  <span className={`text-xs font-semibold px-2 py-1 rounded ${
                    stat.change.startsWith('+') ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white' : 'bg-gradient-to-r from-red-500 to-pink-500 text-white'
                  }`}>
                    {stat.change}
                  </span>
                  <span className="text-xs text-gray-600 ml-2 font-medium">vs last month</span>
                </div>
              </div>
              <div className={`bg-gradient-to-r ${stat.color} p-4 rounded-2xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                <stat.icon className="h-8 w-8 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative">
        {/* Recent Detections */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-xl hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-500 border border-blue-100">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-3 rounded-2xl">
              <Target className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Recent Detections</h2>
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-3 py-1 rounded-full text-sm font-bold animate-pulse">Live</div>
          </div>
          <div className="space-y-5">
            {detectionResults.slice(0, 3).map((result) => (
              <div key={result.id} className="flex items-center justify-between p-5 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl hover:from-blue-50 hover:to-purple-50 transition-all duration-300 cursor-pointer group">
                <div className="flex items-center space-x-4">
                  <div className={`w-3 h-3 rounded-full ${
                    result.isDeepfake ? 'bg-red-500 animate-pulse' : 'bg-green-500 animate-pulse'
                  } shadow-lg`} />
                  <div>
                    <p className="font-bold text-gray-900 group-hover:text-purple-700 transition-colors duration-300">{result.fileName}</p>
                    <p className="text-sm text-gray-600">{result.type} • {result.confidence.toFixed(2)} confidence</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600 font-medium">
                    {result.timestamp.toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security Alerts */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-xl hover:shadow-2xl hover:shadow-red-500/25 transition-all duration-500 border border-red-100">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-gradient-to-r from-red-500 to-pink-500 p-3 rounded-2xl">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Security Alerts</h2>
            <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold animate-bounce">Alert</div>
          </div>
          <div className="space-y-5">
            {alerts.slice(0, 3).map((alert) => (
              <div key={alert.id} className="p-5 bg-gradient-to-r from-gray-50 to-red-50 rounded-2xl hover:from-red-50 hover:to-pink-50 transition-all duration-300 cursor-pointer group">
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    alert.severity === 'critical' ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white animate-pulse' :
                    alert.severity === 'high' ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white' :
                    'bg-gradient-to-r from-yellow-500 to-orange-500 text-white'
                  }`}>
                    {alert.severity.toUpperCase()}
                  </span>
                  <span className="text-sm text-gray-600 font-medium">
                    {alert.timestamp.toLocaleDateString()}
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-red-700 transition-colors duration-300">{alert.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{alert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-xl hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-500 border border-purple-100 relative">
        <div className="flex items-center space-x-3 mb-8">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-2xl">
            <Zap className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Quick Actions</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button className="group p-6 bg-gradient-to-br from-blue-50 to-cyan-50 hover:from-blue-100 hover:to-cyan-100 rounded-2xl transition-all duration-300 text-left transform hover:scale-105 hover:shadow-xl border border-blue-200">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-3 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                <Eye className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg group-hover:text-blue-700 transition-colors duration-300">Scan Media</h3>
                <p className="text-gray-600 group-hover:text-blue-600 transition-colors duration-300">Upload files for analysis</p>
              </div>
            </div>
          </button>
          <button className="group p-6 bg-gradient-to-br from-emerald-50 to-teal-50 hover:from-emerald-100 hover:to-teal-100 rounded-2xl transition-all duration-300 text-left transform hover:scale-105 hover:shadow-xl border border-emerald-200">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-3 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                <Users className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg group-hover:text-emerald-700 transition-colors duration-300">Identity Setup</h3>
                <p className="text-gray-600 group-hover:text-emerald-600 transition-colors duration-300">Create your fingerprint</p>
              </div>
            </div>
          </button>
          <button className="group p-6 bg-gradient-to-br from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 rounded-2xl transition-all duration-300 text-left transform hover:scale-105 hover:shadow-xl border border-purple-200">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg group-hover:text-purple-700 transition-colors duration-300">Security Report</h3>
                <p className="text-gray-600 group-hover:text-purple-600 transition-colors duration-300">Download full report</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;