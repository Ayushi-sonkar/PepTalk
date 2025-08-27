import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Crisis keywords detection
const crisisKeywords = [
  'suicide', 'kill myself', 'end my life', 'want to die', 'hurt myself',
  'self harm', 'cutting', 'overdose', 'jump off', 'hanging myself',
  'not worth living', 'better off dead', 'suicide plan', 'kill me'
];

// Emotional state keywords
const emotionalStates = {
  anxious: ['anxious', 'worried', 'panic', 'nervous', 'stressed', 'overwhelmed'],
  depressed: ['sad', 'depressed', 'hopeless', 'empty', 'worthless', 'lonely'],
  angry: ['angry', 'furious', 'mad', 'irritated', 'frustrated', 'rage'],
  happy: ['happy', 'joy', 'excited', 'great', 'amazing', 'wonderful'],
  confused: ['confused', 'lost', 'uncertain', 'don\'t know', 'mixed up']
};

function detectEmotionalState(message) {
  const lowerMessage = message.toLowerCase();
  
  for (const [emotion, keywords] of Object.entries(emotionalStates)) {
    if (keywords.some(keyword => lowerMessage.includes(keyword))) {
      return emotion;
    }
  }
  return 'neutral';
}

function detectCrisis(message) {
  const lowerMessage = message.toLowerCase();
  return crisisKeywords.some(keyword => lowerMessage.includes(keyword));
}

function getCopingStrategies(emotionalState) {
  const strategies = {
    anxious: [
      "Try the 4-7-8 breathing technique: Inhale for 4, hold for 7, exhale for 8",
      "Ground yourself with the 5-4-3-2-1 technique: 5 things you see, 4 you touch, 3 you hear, 2 you smell, 1 you taste",
      "Progressive muscle relaxation can help release tension"
    ],
    depressed: [
      "Consider taking a short walk outside - fresh air and movement can help",
      "Try journaling your thoughts and feelings",
      "Reach out to a trusted friend or family member"
    ],
    angry: [
      "Take 10 deep breaths before responding to the situation",
      "Try physical exercise to release the energy",
      "Write down what's making you angry without censoring yourself"
    ],
    confused: [
      "Break down the situation into smaller, manageable parts",
      "Talk through your thoughts with someone you trust",
      "Make a pros and cons list to clarify your thinking"
    ]
  };
  
  return strategies[emotionalState] || [
    "Take a moment to breathe deeply",
    "Be kind to yourself - you're doing your best",
    "Consider what small step you could take right now"
  ];
}

export async function POST(request) {
  try {
    const { message, chatHistory, userPreferences = {} } = await request.json();

    // Crisis detection
    const isCrisis = detectCrisis(message);
    
    if (isCrisis) {
      return NextResponse.json({
        response: `🆘 **I'm really concerned about you right now.**

I hear that you're going through an incredibly difficult time, and I want you to know that your life has value and meaning. Please reach out for immediate support:

**Crisis Resources:**
• **National Suicide Prevention Lifeline: 988** (US)
• **Crisis Text Line: Text HOME to 741741**
• **International Association for Suicide Prevention: https://www.iasp.info/resources/Crisis_Centres/**

**Immediate Safety:**
• Go to your nearest emergency room
• Call emergency services (911)
• Reach out to a trusted friend, family member, or mental health professional

You don't have to go through this alone. There are people who want to help you, and things can get better. Please stay safe. 💙`,
        isCrisis: true,
        emotionalState: 'crisis',
        copingStrategies: [
          "Reach out to a crisis helpline immediately",
          "Stay with someone you trust",
          "Remove any means of self-harm from your environment"
        ]
      });
    }

    // Detect emotional state
    const emotionalState = detectEmotionalState(message);
    const copingStrategies = getCopingStrategies(emotionalState);

    // Updated model name - try these in order of preference
    let model;
    try {
      // Try the newer model first
      model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    } catch (error) {
      try {
        // Fallback to another available model
        model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });
      } catch (error2) {
        try {
          // Another fallback
          model = genAI.getGenerativeModel({ model: 'models/gemini-1.5-flash' });
        } catch (error3) {
          // Final fallback
          model = genAI.getGenerativeModel({ model: 'models/gemini-1.5-pro' });
        }
      }
    }

    // Build conversation context with emotional awareness
    let conversationContext = '';
    if (chatHistory && chatHistory.length > 0) {
      const recentHistory = chatHistory.slice(-8);
      conversationContext = recentHistory.map(msg => 
        `${msg.role}: ${msg.content}`
      ).join('\n');
    }

    // Personalized prompt based on user preferences and emotional state
    const pepTalkPrompt = `You are PepTalk, a warm, empathetic, and supportive mental health companion. Your personality is:

**Core Traits:**
- Genuinely caring and non-judgmental
- Validating of all emotions and experiences
- Encouraging but realistic
- Uses warm, friendly language
- Remembers and references previous conversations
- Adapts responses based on emotional state

**Current Context:**
- User's detected emotional state: ${emotionalState}
- User preferences: ${JSON.stringify(userPreferences)}
- Conversation history: ${conversationContext}

**Response Guidelines:**
1. **Validate emotions first** - acknowledge what they're feeling
2. **Be empathetic** - use phrases like "That sounds really difficult" or "I can understand why you'd feel that way"
3. **Ask gentle follow-up questions** to show you care and want to understand
4. **Offer hope** without dismissing their current pain
5. **Suggest coping strategies** naturally within conversation
6. **Remember details** they've shared before
7. **Use their name** if they've shared it
8. **Be conversational** - not clinical or robotic

**Current user message:** ${message}

**Emotional State Adaptations:**
- If anxious: Focus on grounding, breathing, present moment
- If depressed: Validate feelings, gentle encouragement, small steps
- If angry: Acknowledge the emotion, healthy expression methods
- If happy: Celebrate with them, reinforce positive moments
- If confused: Help organize thoughts, ask clarifying questions

Respond as PepTalk would - warm, understanding, and genuinely helpful. Keep responses conversational and not too long (2-3 paragraphs max).`;

    const result = await model.generateContent(pepTalkPrompt);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({
      response: text,
      emotionalState,
      copingStrategies,
      isCrisis: false
    });

  } catch (error) {
    console.error('Error:', error);
    
    // More detailed error handling
    if (error.message?.includes('models/gemini-pro is not found')) {
      console.error('Model not found. Available models might have changed.');
    }
    
    return NextResponse.json({
      response: "I'm so sorry, but I'm having trouble connecting right now. Please know that I'm here for you, and if you're in crisis, please reach out to a mental health professional or crisis helpline. You matter, and your feelings are valid. 💙",
      error: true,
      emotionalState: 'neutral'
    }, { status: 500 });
  }
}