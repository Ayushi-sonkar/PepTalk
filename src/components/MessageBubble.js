'use client';

export default function MessageBubble({ message, userName }) {
  const isUser = message.role === 'user';
  const isEmergency = message.isCrisis;
  const isError = message.isError;
  const emotionalState = message.emotionalState;

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const getEmotionalStateColor = (state) => {
    const colors = {
      happy: 'bg-yellow-50 border-yellow-200',
      sad: 'bg-blue-50 border-blue-200',
      anxious: 'bg-orange-50 border-orange-200',
      angry: 'bg-red-50 border-red-200',
      confused: 'bg-purple-50 border-purple-200',
      excited: 'bg-green-50 border-green-200',
      overwhelmed: 'bg-gray-50 border-gray-200',
      peaceful: 'bg-teal-50 border-teal-200',
      frustrated: 'bg-pink-50 border-pink-200',
      lonely: 'bg-indigo-50 border-indigo-200',
      welcoming: 'bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200',
      crisis: 'bg-red-100 border-red-400'
    };
    return colors[state] || 'bg-white border-gray-200';
  };

  const getEmotionalStateEmoji = (state) => {
    const emojis = {
      happy: '😊',
      sad: '😢',
      anxious: '😰',
      angry: '😠',
      confused: '😕',
      excited: '🤗',
      overwhelmed: '😵',
      peaceful: '😌',
      frustrated: '😤',
      lonely: '😔',
      welcoming: '💙',
      crisis: '🆘'
    };
    return emojis[state] || '💙';
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-fadeIn`}>
      <div className={`flex ${isUser ? 'flex-row-reverse' : 'flex-row'} items-start space-x-3 max-w-xs lg:max-w-md`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold shadow-sm ${
          isUser 
            ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white ml-3' 
            : 'bg-white border-2 border-purple-200 text-purple-600 mr-3'
        }`}>
          {isUser ? (userName ? userName.charAt(0).toUpperCase() : 'Y') : '💙'}
        </div>
        
        {/* Message Content */}
        <div
          className={`px-4 py-3 rounded-lg shadow-sm border-2 ${
            isUser
              ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-br-none'
              : isEmergency
              ? 'bg-red-100 border-red-500 text-red-800 rounded-bl-none animate-pulse'
              : isError
              ? 'bg-red-50 border-red-200 text-red-700 rounded-bl-none'
              : `${getEmotionalStateColor(emotionalState)} rounded-bl-none`
          }`}
        >
          {/* Emergency Alert Header */}
          {isEmergency && (
            <div className="flex items-center space-x-2 mb-3 pb-2 border-b border-red-300">
              <span className="text-red-600 text-xl animate-pulse">🆘</span>
              <span className="text-sm font-bold text-red-600 uppercase tracking-wide">
                Crisis Support
              </span>
            </div>
          )}
          
          {/* Emotional State Indicator */}
          {!isUser && emotionalState && emotionalState !== 'neutral' && !isEmergency && (
            <div className="flex items-center space-x-2 mb-2 text-xs opacity-75">
              <span>{getEmotionalStateEmoji(emotionalState)}</span>
              <span className="capitalize font-medium">
                Responding to: {emotionalState}
              </span>
            </div>
          )}
          
          {/* Message Text */}
          <p className={`text-sm whitespace-pre-wrap leading-relaxed ${
            isUser ? 'text-white' : isEmergency ? 'text-red-800' : 'text-gray-800'
          }`}>
            {message.content}
          </p>
          
          {/* Message Footer */}
          <div className="flex justify-between items-center mt-3 pt-2 border-t border-opacity-20">
            <p className={`text-xs ${
              isUser ? 'text-purple-100' : 'text-gray-500'
            }`}>
              {formatTime(message.timestamp)}
            </p>
            
            {/* Status Indicators */}
            <div className="flex items-center space-x-2">
              {!isUser && !isEmergency && !isError && (
                <div className="flex items-center space-x-1">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-xs text-gray-400 font-medium">PepTalk</span>
                </div>
              )}
              
              {isEmergency && (
                <div className="flex items-center space-x-1">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-red-600 font-medium">URGENT</span>
                </div>
              )}
              
              {isError && (
                <div className="flex items-center space-x-1">
                  <span className="text-xs text-red-500">⚠️</span>
                  <span className="text-xs text-red-500 font-medium">Error</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}