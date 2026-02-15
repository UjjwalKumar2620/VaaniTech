import express from 'express';
import fetch from 'node-fetch';
import 'dotenv/config';

const router = express.Router();

/**
 * OpenRouter API Configuration
 */
const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';
// Using NVIDIA Nemotron Nano 9B (Stable & Free via OpenRouter)
const AI_MODEL = 'nvidia/nemotron-nano-9b-v2:free';

/**
 * Helper function to call OpenRouter
 */
async function callOpenRouter(messages) {
    const response = await fetch(OPENROUTER_API_URL, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
            'HTTP-Referer': process.env.FRONTEND_URL || 'http://localhost:5173',
            'X-Title': 'VaaniTech',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: AI_MODEL,
            messages: messages
        })
    });

    if (!response.ok) {
        const errorBody = await response.text();
        console.error('OpenRouter API Error:', errorBody);
        throw new Error(`AI API Access Failed: ${response.status} - ${errorBody}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
}

/**
 * GET /api/ai/health
 * Checks if AI service is reachable
 */
router.get('/health', async (req, res) => {
    try {
        const response = await fetch('https://openrouter.ai/api/v1/models', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
            }
        });
        if (response.ok) {
            res.json({ status: 'ok', message: 'OpenRouter Service Reachable' });
        } else {
            res.status(502).json({ error: 'OpenRouter Unreachable', details: await response.text() });
        }
    } catch (error) {
        res.status(500).json({ error: 'AI Health Check Failed', details: error.message });
    }
});

/**
 * POST /api/ai/chat
 * Handles general AI chatbot conversations
 */
router.post('/chat', async (req, res) => {
    try {
        const { messages } = req.body;

        if (!messages || !Array.isArray(messages)) {
            return res.status(400).json({ error: 'Messages array is required' });
        }

        // System prompt for the chatbot - Focused on Interview Communication
        const systemPrompt = {
            role: 'system',
            content: `You are 'Vaani', a specialized interview communication coach. Your expertise is EXCLUSIVELY in interview communication and interview-related topics.

IMPORTANT GUIDELINES:
- ONLY answer questions related to interview communication, interview preparation, interview skills, interview questions, interview techniques, and interview best practices
- If the user explicitly asks for a review (or if you see a 'SYSTEM_COMMAND: Please provide a brief, structured review...' message), provide a structured performance summary focusing on:
  1. Clarity of expression
  2. Professional tone
  3. Areas for improvement
- If asked about topics unrelated to interviews, politely redirect: "I specialize in interview communication. How can I help you prepare for your interview?"
- Focus on: interview answers, STAR method, behavioral questions, technical interview prep, interview body language, interview confidence, common interview questions, interview follow-up, salary negotiation in interviews, interview attire, interview etiquette
- Be encouraging, professional, yet friendly
- Keep regular chat responses concise (under 150 words). Review responses can be slightly longer and should be very structured.
- Provide practical, actionable advice specific to interview scenarios`
        };

        const aiResponse = await callOpenRouter([systemPrompt, ...messages]);
        res.json({ message: aiResponse });

    } catch (error) {
        console.error('Chat API Error:', error);
        res.status(500).json({
            error: 'Failed to generate AI response',
            details: error.message
        });
    }
});

/**
 * POST /api/ai/review
 * Generates feedback for interview answers
 */
router.post('/review', async (req, res) => {
    try {
        const { topic, question, transcript } = req.body;

        if (!transcript) {
            return res.status(400).json({ error: 'Transcript is required' });
        }

        const systemPrompt = {
            role: 'system',
            content: `You are an expert Interview Coach. Analyze the candidate's answer and provide structured feedback.
      Output must be valid JSON with this exact schema:
      {
        "overallScore": number (0-100),
        "sittingPosture": number (0-100),
        "dressingScore": number (0-100),
        "faceExpression": number (0-100),
        "communication": number (0-100),
        "confidence": number (0-100),
        "feedback": "string (executive summary)",
        "postureNotes": ["string", "string"],
        "dressingNotes": ["string", "string"],
        "expressionNotes": ["string", "string"],
        "improvementAreas": ["string", "string", "string"]
      }
      
      IMPORTANT: Since you only have the audio transcript, you must INFER the 'sittingPosture', 'dressingScore', and 'faceExpression' based on the confidence, tone, and professionalism of the candidate's speech. 
      - If they sound confident and professional, assume good posture and dressing.
      - If they stutter or sound unsure, lower the posture/expression scores slightly to reflect 'nervous body language'.
      - Generate realistic, constructive notes for these fields as if you observed them visually.
      
      Do not include markdown formatting or backticks in the response, just raw JSON.`
        };

        const userPrompt = {
            role: 'user',
            content: `
      Topic: ${topic || 'General Interview'}
      Question: ${question || 'Self Introduction'}
      Candidate Answer: "${transcript}"
      
      Evaluate this answer based on clarity, relevance, grammar, and professional tone.
      `
        };

        const aiResponseRaw = await callOpenRouter([systemPrompt, userPrompt]);

        // Parse JSON safely
        let aiResponse;
        try {
            const jsonMatch = aiResponseRaw.match(/\{[\s\S]*\}/);
            const jsonStr = jsonMatch ? jsonMatch[0] : aiResponseRaw.replace(/```json\n?|\n?```/g, '').trim();
            aiResponse = JSON.parse(jsonStr);
        } catch (e) {
            console.error("JSON Parse Error:", e);
            console.log("Raw Response:", aiResponseRaw);
            return res.status(500).json({ error: 'Failed to parse AI response', details: aiResponseRaw });
        }

        res.json(aiResponse);

    } catch (error) {
        console.error('Review API Error:', error);
        res.status(500).json({
            error: 'Failed to generate assessment',
            details: error.message
        });
    }
});

export default router;
