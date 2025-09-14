export interface ScoreAndAdvice {
  score: number;
  advice: string;
}

export interface MarketAnalysis {
  targetAudience: string;
  purchasingPowerAndPrice: string;
  marketSize: string;
  competition: ScoreAndAdvice;
  sustainability: ScoreAndAdvice;
}

export interface SuggestionDetail {
  score: number;
  suggestion: string;
}

export interface HormoziSuggestions {
  dreamOutcome: SuggestionDetail;
  likelihoodOfAchievement: SuggestionDetail;
  timeDelay: SuggestionDetail;
  effortAndSacrifice: SuggestionDetail;
}

export interface OfferAnalysis {
  strengths: string;
  weaknesses: string;
  suggestions: HormoziSuggestions;
  optimizedOffer: string;
  score: number; // Overall score
  recommendations: string;
}

export interface LeadMagnet {
  ideas: string[];
}

export interface Email {
  day: string;
  subject: string;
  body: string;
  role: string;
}

export interface Report {
  marketAnalysis: MarketAnalysis;
  offerAnalysis: OfferAnalysis;
  leadMagnet: LeadMagnet;
  emailSequence: Email[];
}