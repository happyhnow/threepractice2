import React, { useState } from 'react';
import { PracticeDay } from '../types';
import { generateReflectionResponse } from '../services/geminiService';

interface PracticeSessionProps {
  day: PracticeDay;
}

const PracticeSession: React.FC<PracticeSessionProps> = ({ day }) => {
  const [reflection, setReflection] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleReflectionSubmit = async () => {
    if (!reflection.trim()) return;
    
    setIsLoading(true);
    const response = await generateReflectionResponse(day.theme, reflection);
    setAiResponse(response);
    setIsLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-sage-100">
        <div className="bg-sage-50 p-8 border-b border-sage-100">
          <h2 className="text-3xl font-serif font-bold text-sage-800 mb-2">{day.title}：{day.theme}</h2>
          <p className="text-stone-600 italic">{day.description}</p>
        </div>

        <div className="p-8 space-y-8">
          {/* Audio Player Section */}
          <div className="bg-stone-50 rounded-xl p-6">
            <h3 className="font-serif text-xl font-bold text-stone-700 mb-4 flex items-center gap-2">
              <span>🎧</span> 練習指導語
            </h3>
            {day.audioUrl ? (
              <audio controls className="w-full focus:outline-none accent-sage-600">
                <source src={day.audioUrl} type="audio/mpeg" />
                您的瀏覽器不支援音訊播放，請下載檔案聆聽。
              </audio>
            ) : (
              <div className="text-center py-8 text-stone-500 bg-stone-100 rounded-lg">
                音訊連結尚未設定
              </div>
            )}
          </div>

          {/* Instructions */}
          <div>
            <h3 className="font-serif text-xl font-bold text-stone-700 mb-4">練習步驟</h3>
            <ul className="space-y-4">
              {day.instructions.map((step, idx) => (
                <li key={idx} className="flex gap-4 items-start text-stone-600 leading-relaxed">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-sage-200 text-sage-800 flex items-center justify-center text-sm font-bold mt-1">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <hr className="border-sage-100" />

          {/* AI Reflection Section */}
          <div className="bg-sage-50/50 rounded-xl p-6 border border-sage-100">
            <h3 className="font-serif text-xl font-bold text-stone-700 mb-4 flex items-center gap-2">
              <span>✨</span> 練習心得與 AI 陪伴
            </h3>
            
            {!aiResponse ? (
              <div className="space-y-4">
                <p className="text-sm text-stone-500">
                  完成練習後，寫下你的任何感受或發現。AI 導師將給你溫暖的回饋。
                </p>
                <textarea
                  value={reflection}
                  onChange={(e) => setReflection(e.target.value)}
                  placeholder="我感覺到..."
                  className="w-full p-4 rounded-lg border border-sage-200 focus:ring-2 focus:ring-sage-400 focus:border-transparent outline-none min-h-[120px] bg-white text-stone-700 placeholder-stone-400"
                />
                <div className="flex justify-end">
                  <button
                    onClick={handleReflectionSubmit}
                    disabled={isLoading || !reflection.trim()}
                    className={`px-6 py-2 rounded-full font-medium transition-all ${
                      isLoading || !reflection.trim()
                        ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                        : 'bg-sage-600 text-white hover:bg-sage-700 shadow-md hover:shadow-lg'
                    }`}
                  >
                    {isLoading ? '傾聽中...' : '分享心得'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4 animate-fade-in">
                <div className="bg-white p-4 rounded-lg border border-stone-100">
                  <p className="text-sm text-stone-400 mb-1">你的分享：</p>
                  <p className="text-stone-700">{reflection}</p>
                </div>
                <div className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-full bg-sage-600 flex items-center justify-center text-white flex-shrink-0">
                    AI
                  </div>
                  <div className="bg-white p-5 rounded-lg rounded-tl-none shadow-sm border border-sage-100 flex-1">
                    <p className="text-stone-700 leading-relaxed">{aiResponse}</p>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    setAiResponse('');
                    setReflection('');
                  }}
                  className="text-sm text-sage-600 hover:text-sage-800 underline pl-11"
                >
                  記錄新的心得
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PracticeSession;
