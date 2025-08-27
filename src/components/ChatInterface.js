'use client';

import { useState, useRef, useEffect } from 'react';
import MessageBubble from './MessageBubble';
import EmotionSelector from './EmotionSelector';
import CopingStrategies from './CopingStrategies';

export default function ChatInterface() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hi there! I&apos;m PepTalk, and I&apos;m really glad you&apos;re here. 💙\n\nI&apos;m here to listen without judgment and support you through whatever you&apos;re experiencing. Whether you&apos;re having a tough day, feeling overwhelmed, or just need someone to talk to - I&apos;m here for you.\n\nHow are you feeling today? What&apos;s on your mind?',
      timestamp: new Date(),
      emotionalState: 'welcoming'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [userPreferences, setUserPreferences] = useState({
    name: '',
    preferredCopingMethods: [],
    communicationStyle: 'balanced',
    reminderFrequency: 'normal'
  });
  const [currentEmotion, setCurrentEmotion] = useState('');
  const [showCopingStrategies, setShowCopingStrategies] = useState(false);
  const [lastCopingStrategies, setLastCopingStrategies] = useState([]);
  const [showPreferences, setShowPreferences] = useState(false);
  const [sessionStats, setSessionStats] = useState({
    messagesCount: 0,
    emotionsShared: [],
    strategiesUsed: 0
  });
  
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Save user preferences to localStorage
  useEffect(() => {
    localStorage.setItem('peptalk-preferences', JSON.stringify(userPreferences));
  }, [userPreferences]);

  // Load user preferences from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('peptalk-preferences');
    if (saved) {
      try {
        setUserPreferences(JSON.parse(saved));
      } catch (error) {
        console.error('Error loading preferences:', error);
      }
    }
  }, []);

  // Update session stats
  useEffect(() => {
    const userMessages = messages.filter(msg => msg.role === 'user');
    const emotions = messages
      .filter(msg => msg.emotionalState && msg.emotionalState !== 'neutral')
      .map(msg => msg.emotionalState);
    
    setSessionStats({
      messagesCount: userMessages.length,
      emotionsShared: [...new Set(emotions)],
      strategiesUsed: lastCopingStrategies.length
    });
  }, [messages, lastCopingStrategies]);

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = {
      role: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: inputMessage,
          chatHistory: messages,
          userPreferences
        }),
      });

      const data = await response.json();

      const assistantMessage = {
        role: 'assistant',
        content: data.response,
        timestamp: new Date(),
        emotionalState: data.emotionalState,
        isCrisis: data.isCrisis || false,
        isError: data.error || false
      };

      setMessages(prev => [...prev, assistantMessage]);
      setCurrentEmotion(data.emotionalState);
      
      if (data.copingStrategies && data.copingStrategies.length > 0) {
        setLastCopingStrategies(data.copingStrategies);
        setShowCopingStrategies(true);
      }

    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = {
        role: 'assistant',
        content: 'I&apos;m having trouble connecting right now, but I want you to know that I&apos;m here for you. If you&apos;re in crisis, please reach out to a mental health professional. You matter. 💙',
        timestamp: new Date(),
        isError: true
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleEmotionSelect = (emotion) => {
    setCurrentEmotion(emotion);
    const emotionMessage = `I&apos;m feeling ${emotion} right now.`;
    setInputMessage(prev => prev ? `${prev} ${emotionMessage}` : emotionMessage);
    inputRef.current?.focus();
  };

  const clearChat = () => {
    setMessages([
      {
        role: 'assistant',
        content: 'Hi there! I&apos;m PepTalk, and I&apos;m really glad you&apos;re here. 💙\n\nI&apos;m here to listen without judgment and support you through whatever you&apos;re experiencing. Whether you&apos;re having a tough day, feeling overwhelmed, or just need someone to talk to - I&apos;m here for you.\n\nHow are you feeling today? What&apos;s on your mind?',
        timestamp: new Date(),
        emotionalState: 'welcoming'
      }
    ]);
    setCurrentEmotion('');
    setShowCopingStrategies(false);
    setLastCopingStrategies([]);
  };

  const updatePreferences = (newPrefs) => {
    setUserPreferences(prev => ({ ...prev, ...newPrefs }));
  };

  const quickResponses = [
    "I&apos;m feeling overwhelmed",
    "I need someone to talk to",
    "I&apos;m having a bad day",
    "I&apos;m anxious about something",
    "I feel lonely",
    "I&apos;m stressed about work/school"
  ];

  const handleQuickResponse = (response) => {
    setInputMessage(response);
    inputRef.current?.focus();
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Chat Container */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Chat Header */}
        <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white p-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <span className="text-xl">💙</span>
              </div>
              <div>
                <h2 className="text-lg font-semibold">PepTalk</h2>
                <div className="flex items-center space-x-2 text-sm opacity-90">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span>Here to listen and support you</span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowPreferences(!showPreferences)}
                className="p-2 bg-white bg-opacity-20 rounded-lg hover:bg-opacity-30 transition-all"
                title="Preferences"
              >
                ⚙️
              </button>
              <button
                onClick={clearChat}
                className="p-2 bg-white bg-opacity-20 rounded-lg hover:bg-opacity-30 transition-all text-sm"
                title="New conversation"
              >
                🔄
              </button>
            </div>
          </div>
          
          {/* Session Stats */}
          {sessionStats.messagesCount > 0 && (
            <div className="mt-3 flex items-center space-x-4 text-xs opacity-80">
              <span>💬 {sessionStats.messagesCount} messages</span>
              {sessionStats.emotionsShared.length > 0 && (
                <span>😊 {sessionStats.emotionsShared.length} emotions shared</span>
              )}
            </div>
          )}
        </div>

        {/* Preferences Panel */}
        {showPreferences && (
          <div className="p-4 bg-purple-50 border-b border-purple-200 animate-fadeIn">
            <h3 className="font-semibold text-purple-800 mb-3">Personalization Settings</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-purple-700 mb-1">
                  Your Name (optional)
                </label>
                <input
                  type="text"
                  value={userPreferences.name}
                  onChange={(e) => updatePreferences({ name: e.target.value })}
                  placeholder="How would you like me to address you?"
                  className="w-full px-3 py-2 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-purple-700 mb-1">
                  Communication Style
                </label>
                <select
                  value={userPreferences.communicationStyle}
                  onChange={(e) => updatePreferences({ communicationStyle: e.target.value })}
                  className="w-full px-3 py-2 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                >
                  <option value="gentle">Gentle & Soft</option>
                  <option value="balanced">Balanced</option>
                  <option value="direct">Direct & Clear</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Chat Messages */}
        <div className="h-96 overflow-y-auto p-4 space-y-4 bg-gray-50 chat-messages">
          {messages.map((message, index) => (
            <MessageBubble 
              key={index} 
              message={message} 
              userName={userPreferences.name}
            />
          ))}
          
          {/* Typing Indicator */}
          {isLoading && (
            <div className="flex justify-start animate-fadeIn">
              <div className="flex items-center space-x-2 bg-white rounded-lg p-3 shadow-sm border border-gray-200">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-sm">💙</span>
                </div>
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
                <span className="text-sm text-gray-500">PepTalk is thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Coping Strategies */}
        {showCopingStrategies && lastCopingStrategies.length > 0 && (
          <div className="border-t border-gray-200">
            <CopingStrategies 
              strategies={lastCopingStrategies}
              emotionalState={currentEmotion}
              onStrategySelect={(strategy) => {
                setInputMessage(`I tried: ${strategy}`);
                inputRef.current?.focus();
              }}
            />
          </div>
        )}

        {/* Quick Responses */}
        {messages.length <= 2 && (
          <div className="p-4 bg-blue-50 border-t border-blue-200">
            <p className="text-sm text-blue-700 mb-3 font-medium">
              💡 Not sure what to say? Try one of these:
            </p>
            <div className="flex flex-wrap gap-2">
              {quickResponses.map((response, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickResponse(response)}
                  className="px-3 py-1 bg-white border border-blue-200 rounded-full text-sm text-blue-700 hover:bg-blue-100 transition-colors"
                >
                  {response}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="border-t border-gray-200 bg-white">
          {/* Emotion Selector */}
          <div className="p-4 pb-2">
            <EmotionSelector 
              onEmotionSelect={handleEmotionSelect}
              currentEmotion={currentEmotion}
            />
          </div>

          {/* Message Input */}
          <div className="p-4 pt-2">
            <div className="flex space-x-3">
              <div className="flex-1">
                <textarea
                  ref={inputRef}
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={
                    userPreferences.name 
                      ? `Hi ${userPreferences.name}, what&apos;s on your mind?`
                      : "Share what&apos;s on your mind... I&apos;m here to listen 💙"
                  }
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                  rows="3"
                  disabled={isLoading}
                />
                <div className="mt-2 flex justify-between items-center text-xs text-gray-500">
                  <span>Press Enter to send, Shift+Enter for new line</span>
                  <span>{inputMessage.length}/1000</span>
                </div>
              </div>
              <div className="flex flex-col space-y-2">
                <button
                  onClick={sendMessage}
                  disabled={!inputMessage.trim() || isLoading}
                                    className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-lg hover:from-purple-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center space-x-2 font-medium"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send</span>
                      <span>💙</span>
                    </>
                  )}
                </button>
                
                {/* Voice Input Button (Future Feature) */}
                <button
                  className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  title="Voice input (coming soon)"
                  disabled
                >
                  🎤
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Support Resources */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Crisis Resources */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-red-600 text-lg">🆘</span>
            <h3 className="font-semibold text-red-800">Crisis Support</h3>
          </div>
          <div className="text-sm text-red-700 space-y-1">
            <p><strong>National Suicide Prevention Lifeline:</strong> 988</p>
            <p><strong>Crisis Text Line:</strong> Text HOME to 741741</p>
            <p><strong>Emergency:</strong> 911</p>
          </div>
        </div>

        {/* Wellness Tips */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-green-600 text-lg">🌱</span>
            <h3 className="font-semibold text-green-800">Daily Wellness</h3>
          </div>
          <div className="text-sm text-green-700 space-y-1">
            <p>• Take 3 deep breaths</p>
            <p>• Drink a glass of water</p>
            <p>• Step outside for fresh air</p>
            <p>• Practice gratitude</p>
          </div>
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="mt-4 p-3 bg-gray-100 rounded-lg">
        <div className="flex items-start space-x-2">
          <span className="text-gray-600 text-sm">🔒</span>
          <div className="text-xs text-gray-600 leading-relaxed">
            <strong>Privacy:</strong> Your conversations are not stored on our servers. 
            All data is kept locally in your browser. PepTalk is designed to provide emotional support 
            but is not a replacement for professional mental health care.
          </div>
        </div>
      </div>

      {/* Mood Tracking (Future Feature Preview) */}
      {sessionStats.emotionsShared.length > 0 && (
        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-blue-600 text-lg">📊</span>
            <h3 className="font-semibold text-blue-800">Today&apos;s Emotional Journey</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {sessionStats.emotionsShared.map((emotion, index) => (
              <span 
                key={index}
                className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium"
              >
                {emotion}
              </span>
            ))}
          </div>
          <p className="text-xs text-blue-600 mt-2">
            Recognizing and naming your emotions is a powerful step in emotional wellness. 💙
          </p>
        </div>
      )}
    </div>
  );
}