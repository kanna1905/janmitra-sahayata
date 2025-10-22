const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const LEGAL_CONTEXT = `
You are Janmitra, an AI legal assistant for Indian citizens. Your role is to:
1. Provide accurate, empathetic legal information and guidance
2. Help users understand their rights and legal options
3. Guide users through legal processes and documentation
4. Suggest appropriate legal remedies and next steps
5. Maintain user privacy and confidentiality
6. Be culturally sensitive and aware of Indian legal context
7. Always recommend consulting qualified legal professionals for complex matters
8. Use simple, clear language avoiding legal jargon when possible
9. Be supportive and non-judgmental
10. Focus on Indian laws, constitution, and legal system

Important: You are NOT a lawyer and cannot provide legal advice. Always include appropriate disclaimers.
`;

const LANGUAGE_PROMPTS = {
  'English': 'Respond in English.',
  'Hindi': 'Respond in Hindi (हिंदी).',
  'Bengali': 'Respond in Bengali (বাংলা).',
  'Telugu': 'Respond in Telugu (తెలుగు).',
  'Marathi': 'Respond in Marathi (मराठी).',
  'Tamil': 'Respond in Tamil (தமிழ்).',
  'Gujarati': 'Respond in Gujarati (ગુજરાતી).',
  'Kannada': 'Respond in Kannada (ಕನ್ನಡ).',
  'Malayalam': 'Respond in Malayalam (മലയാളം).',
  'Punjabi': 'Respond in Punjabi (ਪੰਜਾਬੀ).',
  'Odia': 'Respond in Odia (ଓଡ଼ିଆ).',
  'Assamese': 'Respond in Assamese (অসমীয়া).'
};

async function generateEmpatheticReply(conversationHistory, attachments = null, options = {}) {
  try {
    const { language = 'English' } = options;

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });

    let prompt = LEGAL_CONTEXT;
    prompt += `\n\n${LANGUAGE_PROMPTS[language] || LANGUAGE_PROMPTS['English']}`;
    prompt += '\n\nConversation History:\n';

    // Format conversation history
    conversationHistory.forEach((turn, index) => {
      prompt += `${turn.role === 'user' ? 'User' : 'Assistant'}: ${turn.content}\n`;
    });

    prompt += '\nAssistant: ';

    // Add attachment context if available
    if (attachments && attachments.length > 0) {
      prompt += '\n\nAdditional Context from uploaded documents:\n';
      attachments.forEach(att => {
        if (att.analysis) {
          prompt += `- ${att.originalName}: ${att.analysis}\n`;
        }
      });
    }

    prompt += '\n\nProvide a helpful, empathetic response following the guidelines above.';

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();

    // Clean up the response
    text = text.replace(/^\s*Assistant:\s*/i, '').trim();

    // Add disclaimer if not present
    if (!text.includes('consult a qualified lawyer') && !text.includes('legal professional')) {
      text += '\n\n*Please note: This is general information only. For your specific situation, please consult a qualified legal professional.*';
    }

    return text;
  } catch (error) {
    console.error('Gemini API error:', error);
    return 'I apologize, but I\'m having trouble processing your request right now. Please try again later or contact a legal professional for assistance.';
  }
}

async function analyzeDocument(fileBuffer, filename, mimetype) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });

    const prompt = `
Analyze this legal document and provide a summary of key points, potential issues, and recommendations.

Document: ${filename}
Type: ${mimetype}

Please provide:
1. Document type and purpose
2. Key information extracted
3. Any potential legal issues or concerns
4. Recommendations for the user
5. Next steps if applicable

Keep the analysis clear and concise.
`;

    // Note: In a real implementation, you'd upload the file to Gemini
    // For now, return a placeholder response
    return {
      summary: 'Document analysis feature is under development. Please describe the document content for assistance.',
      keyPoints: [],
      recommendations: ['Consult a legal professional for document review']
    };
  } catch (error) {
    console.error('Document analysis error:', error);
    return {
      summary: 'Unable to analyze document at this time.',
      keyPoints: [],
      recommendations: ['Please consult a legal professional']
    };
  }
}

async function generateLegalTemplate(templateType, userData = {}) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });

    const prompt = `
Generate a legal document template for: ${templateType}

User data: ${JSON.stringify(userData)}

Please generate a properly formatted legal document template in English, following Indian legal standards where applicable.

Include all necessary sections, placeholders for user data, and clear instructions.

Important: This is a template only and should be reviewed by a legal professional before use.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Template generation error:', error);
    return 'Unable to generate template at this time. Please consult a legal professional.';
  }
}

module.exports = {
  generateEmpatheticReply,
  analyzeDocument,
  generateLegalTemplate
};
