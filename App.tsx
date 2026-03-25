import React, { useState } from 'react';
import { HomePage } from './components/HomePage';
import { ChatInterface } from './components/ChatInterface';

type View = 'home' | 'chat';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [selectedQuestion, setSelectedQuestion] = useState<string | null>(null);

  const navigateToChat = (question?: string) => {
    if (question) {
        setSelectedQuestion(question);
    } else {
        setSelectedQuestion(null);
    }
    setView('chat');
  };

  const navigateToHome = () => {
    setView('home');
    setSelectedQuestion(null);
  };

  return (
    <div className="max-w-md mx-auto h-screen bg-gray-100 shadow-2xl overflow-hidden">
        {view === 'home' ? (
            <HomePage onNavigateToChat={navigateToChat} />
        ) : (
            <ChatInterface onBack={navigateToHome} initialQuestion={selectedQuestion} />
        )}
    </div>
  );
};

export default App;