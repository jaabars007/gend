
export interface PCComponent {
  cpu: string;
  gpu: string;
  motherboard: string;
  psu: string;
  storage: string;
}

export interface NewsItem {
  title: string;
  summary: string;
  url: string;
  source: string;
}

export interface GameFPS {
  game: string;
  resolution: string;
  settings: string;
  fps: string;
}

export interface SoftwareRecommendation {
  name: string;
  category: string;
  description: string;
}

export interface AnalysisResult {
  compatibility: string;
  bottleneckDescription: string;
  bottleneckPercentage: number;
  recommendations: string[];
  gamePerformance: GameFPS[];
  usefulSoftware: SoftwareRecommendation[];
  sources: { title: string; uri: string }[];
}
