import React, { useState } from 'react';
import Header from './components/Header';
import PracticeSession from './components/PracticeSession';
import ContactForm from './components/ContactForm';
import DeploymentTutorial from './components/DeploymentTutorial';
import { ViewState, PracticeDay } from './types';
import { PRACTICE_DAYS } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.HOME);
  const [selectedDay, setSelectedDay] = useState<number>(1);

  const activeDay = PRACTICE_DAYS.find(d => d.id === selectedDay) || PRACTICE_DAYS[0];

  const renderContent = () => {
    switch (view) {
      case ViewState.HOME:
        return (
          <div className="max-w-4xl mx-auto px-4 py-16 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-sage-800 mb-6 leading-tight">
              每日正念，<br />
              找回內心的平靜
            </h1>
            <p className="text-xl text-stone-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              歡迎來到這趟為期三天的正念旅程。無論生活多麼忙碌，
              只要每天花一點時間，我們都能重新連結身心，找回安定的力量。
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-16">
              {PRACTICE_DAYS.map((day) => (
                <div 
                  key={day.id}
                  className="bg-white p-6 rounded-xl shadow-md border border-stone-100 hover:shadow-xl transition-all duration-300 cursor-pointer group"
                  onClick={() => {
                    setSelectedDay(day.id);
                    setView(ViewState.PRACTICE);
                  }}
                >
                  <div className="w-12 h-12 bg-sage-100 rounded-full flex items-center justify-center text-sage-600 font-bold text-lg mb-4 group-hover:bg-sage-600 group-hover:text-white transition-colors">
                    {day.id}
                  </div>
                  <h3 className="text-xl font-serif font-bold text-stone-800 mb-2">{day.title}</h3>
                  <p className="text-sage-700 font-medium mb-3">{day.theme}</p>
                  <p className="text-stone-500 text-sm">{day.description}</p>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                setSelectedDay(1);
                setView(ViewState.PRACTICE);
              }}
              className="bg-sage-600 text-white px-8 py-3 rounded-full text-lg font-medium hover:bg-sage-700 transition-colors shadow-lg hover:shadow-xl"
            >
              開始第一天練習
            </button>
          </div>
        );

      case ViewState.PRACTICE:
        return (
          <div className="pb-12">
            {/* Day Selector Tabs */}
            <div className="bg-white border-b border-stone-100 sticky top-16 z-40">
              <div className="max-w-3xl mx-auto flex overflow-x-auto no-scrollbar">
                {PRACTICE_DAYS.map(day => (
                  <button
                    key={day.id}
                    onClick={() => setSelectedDay(day.id)}
                    className={`flex-1 py-4 px-6 text-center whitespace-nowrap border-b-2 font-medium transition-colors ${
                      selectedDay === day.id
                        ? 'border-sage-600 text-sage-800 bg-sage-50/50'
                        : 'border-transparent text-stone-500 hover:text-stone-800 hover:bg-stone-50'
                    }`}
                  >
                    <span className="text-xs uppercase tracking-wider block text-stone-400">Day {day.id}</span>
                    {day.theme}
                  </button>
                ))}
              </div>
            </div>
            <PracticeSession day={activeDay} />
          </div>
        );

      case ViewState.CONTACT:
        return <ContactForm />;

      case ViewState.DEPLOY_GUIDE:
        return <DeploymentTutorial />;
        
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans">
      <Header currentView={view} onChangeView={setView} />
      <main className="animate-fade-in">
        {renderContent()}
      </main>
      
      <footer className="bg-white border-t border-stone-200 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-stone-500 text-sm">
          <p>© {new Date().getFullYear()} Mindful Journey. All rights reserved.</p>
          <p className="mt-2">Designed with Mindfulness & Code.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
