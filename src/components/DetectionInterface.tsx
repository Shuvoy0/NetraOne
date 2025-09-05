import React, { useState, useRef } from 'react';
import { Upload, Mic, Video, Image, Play, Pause, AlertTriangle, CheckCircle, Loader } from 'lucide-react';

interface DetectionResult {
  type: 'deepfake' | 'authentic' | 'processing';
  confidence?: number;
  details?: {
    faceNet?: number;
    voiceClone?: number;
    lipSync?: number;
    artifacts?: number;
  };
}

const DetectionInterface: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<'upload' | 'realtime'>('upload');
  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [detectionResult, setDetectionResult] = useState<DetectionResult | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      analyzeFile(file);
    }
  };

  const analyzeFile = async (file: File) => {
    setIsAnalyzing(true);
    setDetectionResult({ type: 'processing' });
    
    // Simulate AI analysis
    setTimeout(() => {
      const isDeepfake = Math.random() > 0.7; // Mock detection
      const confidence = Math.random() * 0.3 + (isDeepfake ? 0.7 : 0.1);
      
      setDetectionResult({
        type: isDeepfake ? 'deepfake' : 'authentic',
        confidence,
        details: {
          faceNet: Math.random() * 0.3 + (isDeepfake ? 0.7 : 0.1),
          voiceClone: file.type.startsWith('audio') ? Math.random() * 0.3 + (isDeepfake ? 0.7 : 0.1) : undefined,
          lipSync: file.type.startsWith('video') ? Math.random() * 0.3 + (isDeepfake ? 0.7 : 0.1) : undefined,
          artifacts: Math.random() * 0.3 + (isDeepfake ? 0.7 : 0.1)
        }
      });
      setIsAnalyzing(false);
    }, 3000);
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      // Start real-time analysis simulation
      setTimeout(() => {
        setDetectionResult({
          type: Math.random() > 0.8 ? 'deepfake' : 'authentic',
          confidence: Math.random() * 0.4 + 0.6
        });
      }, 2000);
    } else {
      setDetectionResult(null);
    }
  };

  const getResultIcon = () => {
    if (!detectionResult) return null;
    
    switch (detectionResult.type) {
      case 'processing':
        return <Loader className="h-8 w-8 text-blue-500 animate-spin" />;
      case 'deepfake':
        return <AlertTriangle className="h-8 w-8 text-red-500" />;
      case 'authentic':
        return <CheckCircle className="h-8 w-8 text-green-500" />;
    }
  };

  const getResultColor = () => {
    if (!detectionResult) return '';
    
    switch (detectionResult.type) {
      case 'processing':
        return 'border-blue-200 bg-blue-50';
      case 'deepfake':
        return 'border-red-200 bg-red-50';
      case 'authentic':
        return 'border-green-200 bg-green-50';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">AI Detection Engine</h1>
        <p className="text-purple-100">Advanced deepfake detection powered by multiple AI models</p>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg mb-6">
          <button
            onClick={() => setSelectedTab('upload')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              selectedTab === 'upload'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            File Upload
          </button>
          <button
            onClick={() => setSelectedTab('realtime')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              selectedTab === 'realtime'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Real-time Analysis
          </button>
        </div>

        {/* Upload Interface */}
        {selectedTab === 'upload' && (
          <div className="space-y-6">
            <div 
              className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-gray-400 transition-colors cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Upload Media for Analysis
              </h3>
              <p className="text-gray-600 mb-4">
                Supports images (JPG, PNG), videos (MP4, AVI), and audio files (MP3, WAV)
              </p>
              <div className="flex justify-center space-x-4">
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <Image className="h-4 w-4" />
                  <span>Images</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <Video className="h-4 w-4" />
                  <span>Videos</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <Mic className="h-4 w-4" />
                  <span>Audio</span>
                </div>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*,audio/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>

            {uploadedFile && (
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-2 rounded">
                    {uploadedFile.type.startsWith('image') && <Image className="h-5 w-5 text-blue-600" />}
                    {uploadedFile.type.startsWith('video') && <Video className="h-5 w-5 text-blue-600" />}
                    {uploadedFile.type.startsWith('audio') && <Mic className="h-5 w-5 text-blue-600" />}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{uploadedFile.name}</p>
                    <p className="text-sm text-gray-500">{(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Real-time Interface */}
        {selectedTab === 'realtime' && (
          <div className="space-y-6">
            <div className="text-center">
              <div className="bg-gray-900 rounded-xl p-8 mb-6">
                <div className="w-32 h-32 bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Video className="h-16 w-16 text-gray-400" />
                </div>
                <p className="text-white">Camera feed will appear here</p>
              </div>
              
              <button
                onClick={toggleRecording}
                className={`inline-flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                  isRecording
                    ? 'bg-red-600 text-white hover:bg-red-700'
                    : 'bg-green-600 text-white hover:bg-green-700'
                }`}
              >
                {isRecording ? (
                  <>
                    <Pause className="h-5 w-5" />
                    <span>Stop Analysis</span>
                  </>
                ) : (
                  <>
                    <Play className="h-5 w-5" />
                    <span>Start Real-time Analysis</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Results Panel */}
        {detectionResult && (
          <div className={`mt-6 p-6 rounded-xl border-2 ${getResultColor()}`}>
            <div className="flex items-center space-x-4 mb-4">
              {getResultIcon()}
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {detectionResult.type === 'processing' ? 'Analyzing...' :
                   detectionResult.type === 'deepfake' ? 'Deepfake Detected' : 'Content Appears Authentic'}
                </h3>
                {detectionResult.confidence && (
                  <p className="text-sm text-gray-600">
                    Confidence: {(detectionResult.confidence * 100).toFixed(1)}%
                  </p>
                )}
              </div>
            </div>

            {detectionResult.details && detectionResult.type !== 'processing' && (
              <div className="space-y-3">
                <h4 className="font-medium text-gray-900">Analysis Details:</h4>
                <div className="grid grid-cols-2 gap-4">
                  {Object.entries(detectionResult.details).map(([key, value]) => (
                    value !== undefined && (
                      <div key={key} className="bg-white p-3 rounded-lg">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium text-gray-700">
                            {key === 'faceNet' ? 'Face Analysis' :
                             key === 'voiceClone' ? 'Voice Clone Detection' :
                             key === 'lipSync' ? 'Lip Sync Analysis' :
                             'Artifact Detection'}
                          </span>
                          <span className="text-sm text-gray-600">{(value * 100).toFixed(1)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              value > 0.7 ? 'bg-red-500' : value > 0.4 ? 'bg-yellow-500' : 'bg-green-500'
                            }`}
                            style={{ width: `${value * 100}%` }}
                          />
                        </div>
                      </div>
                    )
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DetectionInterface;