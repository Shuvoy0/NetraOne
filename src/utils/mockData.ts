import { DetectionResult, Alert, ScanResult, ScamAlert } from '../types';

export const mockDetectionResults: DetectionResult[] = [
  {
    id: '1',
    type: 'video',
    fileName: 'suspicious_video.mp4',
    confidence: 0.94,
    isDeepfake: true,
    timestamp: new Date('2024-01-15T10:30:00'),
    analysisDetails: {
      faceNet: 0.92,
      lipSync: 0.89,
      artifacts: 0.97
    }
  },
  {
    id: '2',
    type: 'audio',
    fileName: 'voice_clone_attempt.wav',
    confidence: 0.87,
    isDeepfake: true,
    timestamp: new Date('2024-01-14T15:20:00'),
    analysisDetails: {
      voiceClone: 0.91
    }
  },
  {
    id: '3',
    type: 'image',
    fileName: 'profile_fake.jpg',
    confidence: 0.23,
    isDeepfake: false,
    timestamp: new Date('2024-01-13T09:15:00'),
    analysisDetails: {
      faceNet: 0.18,
      artifacts: 0.28
    }
  }
];

export const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'identity_misuse',
    severity: 'critical',
    title: 'Identity Misuse Detected',
    description: 'Your face has been detected in a deepfake video on social media',
    timestamp: new Date('2024-01-15T14:30:00'),
    source: 'Twitter',
    actionRequired: true
  },
  {
    id: '2',
    type: 'scam_alert',
    severity: 'high',
    title: 'New Voice Cloning Scam',
    description: 'Increased reports of voice cloning scams targeting elderly population',
    timestamp: new Date('2024-01-14T11:20:00'),
    actionRequired: false
  }
];

export const mockScanResults: ScanResult[] = [
  {
    id: '1',
    platform: 'YouTube',
    url: 'https://youtube.com/watch?v=fake123',
    content: 'Suspicious video using your likeness',
    confidence: 0.89,
    matchType: 'face',
    timestamp: new Date('2024-01-15T12:00:00')
  },
  {
    id: '2',
    platform: 'TikTok',
    url: 'https://tiktok.com/@fake_user/video/123',
    content: 'Voice clone detected in trending video',
    confidence: 0.76,
    matchType: 'voice',
    timestamp: new Date('2024-01-14T16:30:00')
  }
];

export const mockScamAlerts: ScamAlert[] = [
  {
    id: '1',
    title: 'CEO Fraud Using Voice Clones',
    description: 'Criminals are using AI voice clones to impersonate executives and authorize fraudulent transactions.',
    category: 'Business Fraud',
    severity: 'high',
    date: new Date('2024-01-15T00:00:00'),
    affectedRegions: ['North America', 'Europe'],
    preventionTips: [
      'Always verify requests through multiple channels',
      'Establish code words for sensitive transactions',
      'Be suspicious of urgent financial requests'
    ]
  },
  {
    id: '2',
    title: 'Family Emergency Deepfake Scams',
    description: 'Scammers are creating voice clones of family members to request emergency money transfers.',
    category: 'Personal Scam',
    severity: 'medium',
    date: new Date('2024-01-14T00:00:00'),
    affectedRegions: ['Global'],
    preventionTips: [
      'Ask personal questions only the real person would know',
      'Hang up and call the person directly',
      'Never send money without verification'
    ]
  }
];