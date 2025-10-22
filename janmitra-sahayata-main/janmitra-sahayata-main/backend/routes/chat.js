const express = require('express');
const Message = require('../models/Message');
const { generateEmpatheticReply } = require('../lib/gemini');
const { auth, optionalAuth } = require('../middleware/auth');

const router = express.Router();

// Get conversation history
router.get('/history/:conversationId', optionalAuth, async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { page = 1, limit = 50 } = req.query;

    const messages = await Message.find({ conversationId })
      .sort({ createdAt: 1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('userId', 'name avatar');

    res.json({ messages });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Send message and get AI response
router.post('/message', optionalAuth, async (req, res) => {
  try {
    const { conversationId, content, language, attachments } = req.body;

    // Save user message
    const userMessage = new Message({
      conversationId,
      userId: req.user ? req.user._id : null,
      role: 'user',
      content,
      language: language || 'English',
      attachments: attachments || []
    });

    await userMessage.save();

    // Get conversation history for context
    const history = await Message.find({ conversationId })
      .sort({ createdAt: -1 })
      .limit(20)
      .sort({ createdAt: 1 });

    const turns = history.map(msg => ({
      role: msg.role,
      content: msg.content
    }));

    // Generate AI response
    const startTime = Date.now();
    const aiResponse = await generateEmpatheticReply(turns, null, { language });
    const processingTime = Date.now() - startTime;

    // Save AI response
    const aiMessage = new Message({
      conversationId,
      role: 'assistant',
      content: aiResponse,
      language: language || 'English',
      metadata: {
        processingTime,
        model: 'gemini-1.5-pro'
      }
    });

    await aiMessage.save();

    res.json({
      userMessage,
      aiMessage,
      processingTime
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ message: 'Failed to process message', error: error.message });
  }
});

// Upload file for chat analysis
router.post('/upload', optionalAuth, async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const fileData = {
      filename: req.file.filename,
      originalName: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
      url: `/uploads/${req.file.filename}`
    };

    // Here you could add AI analysis of the uploaded document
    // For now, just return the file info
    fileData.analysis = 'Document uploaded successfully. AI analysis feature coming soon.';

    res.json({
      message: 'File uploaded successfully',
      file: fileData
    });
  } catch (error) {
    res.status(500).json({ message: 'Upload failed', error: error.message });
  }
});

// Get supported languages
router.get('/languages', (req, res) => {
  const languages = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
    { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
    { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
    { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
    { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
    { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
    { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
    { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
    { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
    { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ' },
    { code: 'as', name: 'Assamese', nativeName: 'অসমীয়া' }
  ];

  res.json({ languages });
});

// Clear conversation history
router.delete('/history/:conversationId', auth, async (req, res) => {
  try {
    const { conversationId } = req.params;

    await Message.deleteMany({ conversationId });

    res.json({ message: 'Conversation history cleared' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
