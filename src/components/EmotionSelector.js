'use client';

import { useState } from 'react';

const emotions = [
  { name: 'happy', emoji: '😊', color: 'bg-yellow-100 border-yellow-300 text-yellow-800' },
  { name: 'sad', emoji: '😢', color: 'bg-blue-100 border-blue-300 text-blue-800' },
  { name: 'anxious', emoji: '😰', color: 'bg-orange-100 border-orange-300 text-orange-800' },
  { name: 'angry', emoji: '😠', color: 'bg-red-100 border-red-300 text-red-800' },
  { name: 'confused', emoji: '😕', color: 'bg-purple-100 border-purple-300 text-purple-800' },
  { name: 'excited', emoji: '🤗', color: 'bg-green-100 border-green-300 text-green-800' },
  { name: 'overwhelmed', emoji: '😵', color: 'bg-gray-100 border-gray-300 text-gray-800' },
  { name: 'peaceful', emoji: '😌', color: 'bg-teal-100 border-teal-300 text-teal-800' },
  { name: 'frustrated', emoji: '😤', color: 'bg-pink-100 border-pink-300 text-pink-800' },
  { name: 'lonely', emoji: '😔', color: 'bg-indigo-100 border-indigo-300 text-indigo-800' }
];

export default function EmotionSelector({ onEmotionSelect, currentEmotion }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleEmotionClick = (emotion) => {
    onEmotionSelect(emotion.name);
    setIsExpanded(false);
  };

  return (
    <div className="mb-4">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center space-x-2 text-sm text-gray-600 hover:text-purple-600 transition-colors"
      >
        <span>😊</span>
        <span>How are you feeling?</span>
        <span className={`transform transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </button>
      
      {isExpanded && (
        <div className="mt-3 p-4 bg-white rounded-lg border border-gray-200 shadow-sm animate-fadeIn">
          <p className="text-sm text-gray-600 mb-3">Select how you&apos;re feeling right now:</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
            {emotions.map((emotion) => (
              <button
                key={emotion.name}
                onClick={() => handleEmotionClick(emotion)}
                                className={`
                  flex flex-col items-center p-3 rounded-lg border-2 transition-all hover:scale-105
                  ${currentEmotion === emotion.name 
                    ? emotion.color + ' ring-2 ring-purple-400' 
                    : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                  }
                `}
              >
                <span className="text-2xl mb-1">{emotion.emoji}</span>
                <span className="text-xs font-medium capitalize">{emotion.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}