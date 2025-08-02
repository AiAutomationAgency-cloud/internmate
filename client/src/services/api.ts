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
  },

  matchInternships: async (userProfile: any, internships: any[]) => {
    try {
      // Mock AI matching for development
      const matches = internships.map(internship => ({
        ...internship,
        matchPercentage: Math.floor(Math.random() * 30) + 70 // 70-100% match
      }));
      
      return {
        success: true,
        matches: matches.sort((a, b) => b.matchPercentage - a.matchPercentage)
      };
    } catch (error) {
      console.error('Internship matching error:', error);
      return { success: false, matches: [] };
    }
  }
};

// User service for user management
export const userService = {
  getUser: async (id: number) => {
    const response = await fetch(`/api/users/${id}`);
    if (!response.ok) throw new Error('Failed to fetch user');
    return response.json();
  },

  createUser: async (userData: { email: string; full_name: string; supabase_id?: string }) => {
    const response = await fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    if (!response.ok) throw new Error('Failed to create user');
    return response.json();
  },

  getUserByEmail: async (email: string) => {
    const response = await fetch(`/api/users/email/${email}`);
    if (!response.ok) throw new Error('Failed to fetch user by email');
    return response.json();
  }
};

// Automation service for job applications and processes
export const automationService = {
  searchJobs: async (criteria: any) => {
    try {
      const response = await fetch('/api/jobs/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(criteria)
      });
      if (!response.ok) throw new Error('Failed to search jobs');
      return response.json();
    } catch (error) {
      console.error('Job search error:', error);
      return { jobs: [], total: 0 };
    }
  },

  autoApply: async (jobId: string, resumeId: number) => {
    try {
      const response = await fetch('/api/jobs/auto-apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobId, resumeId })
      });
      if (!response.ok) throw new Error('Failed to auto-apply');
      return response.json();
    } catch (error) {
      console.error('Auto-apply error:', error);
      return { success: false, error: error.message };
    }
  },

  scrapeInternships: async (filters = {}) => {
    try {
      const response = await fetch('/api/internships/scrape', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(filters)
      });
      if (!response.ok) throw new Error('Failed to scrape internships');
      return response.json();
    } catch (error) {
      console.error('Internship scraping error:', error);
      return { success: false, internships: [], error: error.message };
    }
  },

  startAutoApply: async (criteria: any) => {
    try {
      const response = await fetch('/api/auto-apply/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(criteria)
      });
      if (!response.ok) throw new Error('Failed to start auto-apply');
      return response.json();
    } catch (error) {
      console.error('Auto-apply start error:', error);
      return { success: false, error: error.message };
    }
  },

  stopAutoApply: async () => {
    try {
      const response = await fetch('/api/auto-apply/stop', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      if (!response.ok) throw new Error('Failed to stop auto-apply');
      return response.json();
    } catch (error) {
      console.error('Auto-apply stop error:', error);
      return { success: false, error: error.message };
    }
  },

  getAutoApplyStatus: async () => {
    try {
      const response = await fetch('/api/auto-apply/status');
      if (!response.ok) throw new Error('Failed to get auto-apply status');
      return response.json();
    } catch (error) {
      console.error('Auto-apply status error:', error);
      return { isActive: false, applicationsCount: 0 };
    }
  }
};

// Higher studies service for university and scholarship search
export const higherStudiesService = {
  searchUniversities: async (filters: any) => {
    try {
      const response = await fetch('/api/universities/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(filters)
      });
      if (!response.ok) throw new Error('Failed to search universities');
      return response.json();
    } catch (error) {
      console.error('University search error:', error);
      return { universities: [], total: 0 };
    }
  },

  searchScholarships: async (filters: any) => {
    try {
      const response = await fetch('/api/scholarships/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(filters)
      });
      if (!response.ok) throw new Error('Failed to search scholarships');
      return response.json();
    } catch (error) {
      console.error('Scholarship search error:', error);
      return { scholarships: [], total: 0 };
    }
  },

  getRecommendations: async (userProfile: any) => {
    try {
      const response = await fetch('/api/higher-studies/recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userProfile)
      });
      if (!response.ok) throw new Error('Failed to get recommendations');
      return response.json();
    } catch (error) {
      console.error('Recommendations error:', error);
      return { recommendations: [] };
    }
  }
};