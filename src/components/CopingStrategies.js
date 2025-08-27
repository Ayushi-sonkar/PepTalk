'use client';

import { useState } from 'react';

export default function CopingStrategies({ strategies, emotionalState, onStrategySelect }) {
  const [expandedStrategy, setExpandedStrategy] = useState(null);
  const [completedStrategies, setCompletedStrategies] = useState([]);

  const strategyIcons = {
    breathing: '🫁',
    grounding: '🌱',
    movement: '🚶‍♀️',
    journaling: '📝',
    social: '👥',
    mindfulness: '🧘‍♀️',
    creative: '🎨',
    nature: '🌿',
    music: '🎵',
    default: '💡'
  };

  const getStrategyIcon = (strategy) => {
    const text = strategy.toLowerCase();
    if (text.includes('breath')) return strategyIcons.breathing;
    if (text.includes('ground') || text.includes('5-4-3-2-1')) return strategyIcons.grounding;
    if (text.includes('walk') || text.includes('exercise')) return strategyIcons.movement;
    if (text.includes('journal') || text.includes('write')) return strategyIcons.journaling;
    if (text.includes('friend') || text.includes('reach out')) return strategyIcons.social;
    if (text.includes('meditat') || text.includes('mindful')) return strategyIcons.mindfulness;
    if (text.includes('music')) return strategyIcons.music;
    if (text.includes('nature') || text.includes('outside')) return strategyIcons.nature;
    return strategyIcons.default;
  };

  const handleStrategyComplete = (index) => {
    setCompletedStrategies(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const getDetailedInstructions = (strategy) => {
    const text = strategy.toLowerCase();
    
    if (text.includes('4-7-8 breathing')) {
      return {
        title: "4-7-8 Breathing Technique",
        steps: [
          "Sit comfortably with your back straight",
          "Exhale completely through your mouth",
          "Close your mouth and inhale through your nose for 4 counts",
          "Hold your breath for 7 counts",
          "Exhale through your mouth for 8 counts",
          "Repeat 3-4 times"
        ],
        duration: "3-5 minutes"
      };
    }
    
    if (text.includes('5-4-3-2-1')) {
      return {
        title: "5-4-3-2-1 Grounding Technique",
        steps: [
          "Name 5 things you can see around you",
          "Name 4 things you can touch",
          "Name 3 things you can hear",
          "Name 2 things you can smell",
          "Name 1 thing you can taste"
        ],
        duration: "5-10 minutes"
      };
    }
    
    if (text.includes('progressive muscle')) {
      return {
        title: "Progressive Muscle Relaxation",
        steps: [
          "Start with your toes - tense for 5 seconds, then relax",
          "Move to your calves, then thighs",
          "Continue with your hands, arms, shoulders",
          "Tense and relax your face muscles",
          "Notice the difference between tension and relaxation"
        ],
        duration: "10-15 minutes"
      };
    }
    
    return null;
  };

  if (!strategies || strategies.length === 0) return null;

  return (
    <div className="mt-4 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
      <div className="flex items-center space-x-2 mb-3">
        <span className="text-lg">💪</span>
        <h3 className="font-semibold text-purple-800">
          Coping Strategies for {emotionalState === 'neutral' ? 'You' : `Feeling ${emotionalState}`}
        </h3>
      </div>
      
      <div className="space-y-3">
        {strategies.map((strategy, index) => {
          const isCompleted = completedStrategies.includes(index);
          const isExpanded = expandedStrategy === index;
          const detailedInstructions = getDetailedInstructions(strategy);
          
          return (
            <div 
              key={index} 
              className={`p-3 rounded-lg border transition-all ${
                isCompleted 
                  ? 'bg-green-50 border-green-200' 
                  : 'bg-white border-gray-200 hover:border-purple-300'
              }`}
            >
              <div className="flex items-start space-x-3">
                <span className="text-xl flex-shrink-0 mt-0.5">
                  {getStrategyIcon(strategy)}
                </span>
                <div className="flex-1">
                  <p className={`text-sm ${isCompleted ? 'line-through text-gray-500' : 'text-gray-700'}`}>
                    {strategy}
                  </p>
                  
                  {detailedInstructions && (
                    <button
                      onClick={() => setExpandedStrategy(isExpanded ? null : index)}
                      className="mt-2 text-xs text-purple-600 hover:text-purple-800 underline"
                    >
                      {isExpanded ? 'Hide details' : 'Show step-by-step guide'}
                    </button>
                  )}
                  
                  {isExpanded && detailedInstructions && (
                    <div className="mt-3 p-3 bg-purple-50 rounded border border-purple-200 animate-fadeIn">
                      <h4 className="font-medium text-purple-800 mb-2">
                        {detailedInstructions.title}
                      </h4>
                      <ol className="text-xs text-purple-700 space-y-1 mb-2">
                        {detailedInstructions.steps.map((step, stepIndex) => (
                          <li key={stepIndex} className="flex items-start">
                            <span className="font-medium mr-2">{stepIndex + 1}.</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                      <p className="text-xs text-purple-600 font-medium">
                        ⏱️ Duration: {detailedInstructions.duration}
                      </p>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => handleStrategyComplete(index)}
                  className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    isCompleted
                      ? 'bg-green-500 border-green-500 text-white'
                      : 'border-gray-300 hover:border-green-400'
                  }`}
                >
                  {isCompleted && <span className="text-xs">✓</span>}
                </button>
              </div>
            </div>
          );
        })}
      </div>
      
      {completedStrategies.length > 0 && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-800">
            🎉 Great job! You&apos;ve tried {completedStrategies.length} coping strateg{completedStrategies.length === 1 ? 'y' : 'ies'}. 
            How are you feeling now?
          </p>
        </div>
      )}
    </div>
  );
}