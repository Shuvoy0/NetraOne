import React, { useState } from 'react';
import { Search, Globe, Youtube, Twitter, Instagram, BookText as TikTok, AlertCircle, Clock, ExternalLink } from 'lucide-react';
import { ScanResult } from '../types';

interface ScanningDashboardProps {
  scanResults: ScanResult[];
}

const ScanningDashboard: React.FC<ScanningDashboardProps> = ({ scanResults }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  const platforms = [
    { name: 'YouTube', icon: Youtube, color: 'text-red-500', scanned: 1247, found: 3 },
    { name: 'Twitter', icon: Twitter, color: 'text-blue-400', scanned: 892, found: 1 },
    { name: 'Instagram', icon: Instagram, color: 'text-pink-500', scanned: 634, found: 0 },
    { name: 'TikTok', icon: TikTok, color: 'text-black', scanned: 423, found: 2 },
  ];

  const startScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          return 100;
        }
        return prev + 2;
      });
    }, 100);
  };

  const getPlatformIcon = (platform: string) => {
    const platformLower = platform.toLowerCase();
    if (platformLower.includes('youtube')) return Youtube;
    if (platformLower.includes('twitter')) return Twitter;
    if (platformLower.includes('instagram')) return Instagram;
    if (platformLower.includes('tiktok')) return TikTok;
    return Globe;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Internet Scanning</h1>
        <p className="text-indigo-100">Continuous monitoring of social platforms for identity misuse</p>
      </div>

      {/* Scan Controls */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Platform Scanner</h2>
          <button
            onClick={startScan}
            disabled={isScanning}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Search className="h-4 w-4" />
            <span>{isScanning ? 'Scanning...' : 'Start Full Scan'}</span>
          </button>
        </div>

        {isScanning && (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Scan Progress</span>
              <span className="text-sm text-gray-500">{scanProgress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${scanProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Platform Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {platforms.map((platform) => {
            const Icon = platform.icon;
            return (
              <div key={platform.name} className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-3">
                  <Icon className={`h-6 w-6 ${platform.color}`} />
                  <span className="font-medium text-gray-900">{platform.name}</span>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Scanned:</span>
                    <span className="font-medium">{platform.scanned.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Found:</span>
                    <span className={`font-medium ${platform.found > 0 ? 'text-red-600' : 'text-green-600'}`}>
                      {platform.found}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Scan Results */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Findings</h2>
        
        {scanResults.length === 0 ? (
          <div className="text-center py-8">
            <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No suspicious content detected yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {scanResults.map((result) => {
              const Icon = getPlatformIcon(result.platform);
              return (
                <div key={result.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="bg-red-100 p-2 rounded">
                        <AlertCircle className="h-4 w-4 text-red-600" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <Icon className="h-4 w-4 text-gray-600" />
                          <span className="font-medium text-gray-900">{result.platform}</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            result.matchType === 'face' ? 'bg-blue-100 text-blue-800' :
                            result.matchType === 'voice' ? 'bg-purple-100 text-purple-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {result.matchType.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">{result.content}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <Clock className="h-4 w-4" />
                        <span>{result.timestamp.toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div>
                        <span className="text-sm text-gray-600">Confidence: </span>
                        <span className="font-medium text-gray-900">{(result.confidence * 100).toFixed(1)}%</span>
                      </div>
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            result.confidence > 0.8 ? 'bg-red-500' : 
                            result.confidence > 0.6 ? 'bg-yellow-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${result.confidence * 100}%` }}
                        />
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium">
                        Report False Positive
                      </button>
                      <a 
                        href={result.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 text-sm text-blue-600 hover:text-blue-800"
                      >
                        <span>View Content</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Scanning Settings */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Scanning Settings</h2>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-900">Automatic Scanning</h3>
              <p className="text-sm text-gray-600">Run scans every 24 hours</p>
            </div>
            <button className="bg-indigo-600 relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
              <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition-transform" />
            </button>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-900">Email Notifications</h3>
              <p className="text-sm text-gray-600">Get notified when suspicious content is found</p>
            </div>
            <button className="bg-indigo-600 relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
              <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition-transform" />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-900">Instant Alerts</h3>
              <p className="text-sm text-gray-600">Real-time notifications for critical findings</p>
            </div>
            <button className="bg-indigo-600 relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
              <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScanningDashboard;