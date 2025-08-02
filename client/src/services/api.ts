// API Service for CareerBoost Platform
// This service handles AI-powered features using Google Gemini AI

interface ResumeData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    linkedin: string;
    github: string;
    location: string;
  };
  summary: string;
  experience: any[];
  education: any[];
  skills: {
    technical: string[];
    soft: string[];
    languages: string[];
  };
  projects: any[];
}

export const aiService = {
  // Generate AI suggestions for resume improvement
  generateSuggestions: async (resumeData: ResumeData): Promise<string[]> => {
    try {
      const response = await fetch('/api/ai/suggestions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(resumeData)
      });
      
      if (!response.ok) {
        throw new Error('Failed to generate suggestions');
      }
      
      const data = await response.json();
      return data.suggestions || [];
    } catch (error) {
      console.error('Error generating AI suggestions:', error);
      return [
        'Add more specific technical skills relevant to your target role',
        'Include quantifiable achievements in your experience section',
        'Optimize your summary with industry keywords',
        'Add links to your professional projects or portfolio'
      ];
    }
  },

  // Generate auto-filled resume content
  autoFillResume: async (jobDescription: string, existingData: Partial<ResumeData>): Promise<Partial<ResumeData>> => {
    try {
      const response = await fetch('/api/ai/autofill', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ jobDescription, existingData })
      });
      
      if (!response.ok) {
        throw new Error('Failed to auto-fill resume');
      }
      
      const data = await response.json();
      return data.resumeData || existingData;
    } catch (error) {
      console.error('Error auto-filling resume:', error);
      return existingData;
    }
  },

  // Calculate ATS score
  calculateATSScore: async (resumeData: ResumeData, jobDescription: string): Promise<{ score: number; suggestions: string[] }> => {
    try {
      const response = await fetch('/api/ai/ats-score', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ resumeData, jobDescription })
      });
      
      if (!response.ok) {
        throw new Error('Failed to calculate ATS score');
      }
      
      const data = await response.json();
      return {
        score: data.score || 75,
        suggestions: data.suggestions || ['Add more relevant keywords', 'Improve formatting for ATS readability']
      };
    } catch (error) {
      console.error('Error calculating ATS score:', error);
      return {
        score: 75,
        suggestions: ['Add more relevant keywords', 'Improve formatting for ATS readability']
      };
    }
  },

  // Generate career advice
  getCareerAdvice: async (userProfile: any): Promise<string[]> => {
    try {
      const response = await fetch('/api/ai/career-advice', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(userProfile)
      });
      
      if (!response.ok) {
        throw new Error('Failed to get career advice');
      }
      
      const data = await response.json();
      return data.advice || [];
    } catch (error) {
      console.error('Error getting career advice:', error);
      return [
        'Consider expanding your technical skills in emerging technologies',
        'Build a strong professional network in your industry',
        'Create a portfolio showcasing your best work',
        'Stay updated with industry trends and certifications'
      ];
    }
  }
};