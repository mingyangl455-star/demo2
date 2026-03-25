import React from 'react';
import { SUGGESTED_QUESTIONS } from '../types';

interface HomePageProps {
  onNavigateToChat: (question?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigateToChat }) => {
  return (
    <div className="flex flex-col h-screen bg-[#F3F4F6] font-sans max-w-md mx-auto relative overflow-y-auto">
      
      {/* Header */}
      <header className="bg-[#F3F4F6] sticky top-0 z-20 px-4 py-3 flex items-center justify-between">
        <button className="p-2 -ml-2 text-gray-900">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
           </svg>
        </button>
        <h1 className="text-[17px] font-bold text-gray-900">帮助与反馈</h1>
        <button className="p-2 -mr-2 text-gray-900">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
           </svg>
        </button>
      </header>

      {/* Search Bar */}
      <div className="px-4 pb-2">
        <div className="bg-[#E5E7EB] rounded-full flex items-center px-4 py-2.5">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span className="text-gray-400 text-sm">输入你遇到的问题</span>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-grow overflow-y-auto pb-6">
        
        {/* Smart Customer Service Entry - Single Card */}
        <div className="mx-4 mt-6">
             <button 
                onClick={() => onNavigateToChat()} 
                className="w-full bg-white rounded-2xl p-6 shadow-sm flex items-center justify-between group active:scale-[0.99] transition-all duration-200 border border-gray-100"
            >
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white shadow-blue-100 shadow-xl">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                        </svg>
                    </div>
                    <div className="text-left">
                        <span className="block text-xl font-bold text-gray-900">智能客服</span>
                        <span className="block text-sm text-gray-400 mt-1">7x24小时 极速响应 您的问题</span>
                    </div>
                </div>
                
                <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                    </svg>
                </div>
            </button>
        </div>

      </div>
    </div>
  );
};