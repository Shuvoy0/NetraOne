export interface User {
  id: string;
  email: string;
  name: string;
  profilePhoto?: string;
  voicePrint?: string;
  videoFingerprint?: string;
  createdAt: Date;
  verified: boolean;
}

export interface DetectionResult {
  id: string;
  type: 'image' | 'video' | 'audio';
  fileName: string;
  confidence: number;
  isDeepfake: boolean;
  timestamp: Date;
  analysisDetails: {
    faceNet?: number;
    voiceClone?: number;
    lipSync?: number;
    artifacts?: number;
  };
}

export interface Alert {
  id: string;
  type: 'identity_misuse' | 'deepfake_detected' | 'scam_alert';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  timestamp: Date;
  source?: string;
  actionRequired?: boolean;
}

export interface ScanResult {
  id: string;
  platform: string;
  url: string;
  content: string;
  confidence: number;
  matchType: 'face' | 'voice' | 'video';
  timestamp: Date;
}

export interface ScamAlert {
  id: string;
  title: string;
  description: string;
  category: string;
  severity: 'low' | 'medium' | 'high';
  date: Date;
  affectedRegions: string[];
  preventionTips: string[];
}