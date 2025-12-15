export interface PracticeDay {
  id: number;
  title: string;
  theme: string;
  description: string;
  audioUrl?: string; // Optional: URL to your hosted audio file
  videoUrl?: string; // Optional: Youtube Embed ID or URL
  instructions: string[];
}

export interface ContactFormState {
  name: string;
  email: string;
  message: string;
}

export enum ViewState {
  HOME = 'HOME',
  PRACTICE = 'PRACTICE',
  CONTACT = 'CONTACT',
  DEPLOY_GUIDE = 'DEPLOY_GUIDE'
}
