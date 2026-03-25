import React from 'react';
import { Message, ChatOption } from '../types';

interface ChatMessageProps {
  message: Message;
  onOptionClick?: (value: string) => void;
  onActionClick?: (actionId: string) => void;
  onCustomAction?: (type: string, data?: any) => void;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message, onOptionClick, onActionClick, onCustomAction }) => {
  const isBot = message.sender === 'bot';

  // Helper to render custom components
  const renderCustomComponent = () => {
    if (!message.customType) return null;

    switch (message.customType) {
      case 'nationality_notice':
      case 'language_notice':
        return (
          <div className="mt-3 w-full space-y-2">
            <button 
              onClick={() => onCustomAction && onCustomAction('confirm_notice')}
              className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl shadow-sm active:scale-[0.98] transition-all"
            >
              我已知晓
            </button>
            <button 
              onClick={() => onCustomAction && onCustomAction('cancel_flow')}
              className="w-full py-3 bg-white border border-gray-200 text-gray-500 font-medium rounded-xl active:bg-gray-50 transition-all"
            >
              取消修改
            </button>
          </div>
        );
      case 'nationality_select':
        const selection = message.customData?.selection;
        return (
          <div className="mt-3 w-full space-y-3">
            {!selection ? (
              <button 
                onClick={() => onCustomAction && onCustomAction('open_picker')}
                className="w-full py-3 bg-white border border-blue-200 text-blue-600 font-bold rounded-xl flex items-center justify-center gap-2 active:bg-blue-50 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                选择国籍
              </button>
            ) : (
              <div className="space-y-3">
                <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-blue-400 uppercase font-bold tracking-wider">当前选择</span>
                    <span className="text-lg font-bold text-blue-700">{selection}</span>
                  </div>
                  <button 
                    onClick={() => onCustomAction && onCustomAction('open_picker')}
                    className="text-blue-600 text-sm font-bold hover:underline"
                  >
                    修改
                  </button>
                </div>
                <button 
                  onClick={() => onCustomAction && onCustomAction('confirm_selection')}
                  className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl shadow-sm active:scale-[0.98] transition-all"
                >
                  确认修改
                </button>
              </div>
            )}
          </div>
        );
      case 'language_select':
        const langSelection = message.customData?.selection;
        return (
          <div className="mt-3 w-full space-y-3">
            {!langSelection ? (
              <button 
                onClick={() => onCustomAction && onCustomAction('open_picker')}
                className="w-full py-3 bg-white border border-green-200 text-green-600 font-bold rounded-xl flex items-center justify-center gap-2 active:bg-green-50 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                </svg>
                选择母语
              </button>
            ) : (
              <div className="space-y-3">
                <div className="bg-green-50 border border-green-100 p-4 rounded-xl flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-green-400 uppercase font-bold tracking-wider">当前选择</span>
                    <span className="text-lg font-bold text-green-700">{langSelection}</span>
                  </div>
                  <button 
                    onClick={() => onCustomAction && onCustomAction('open_picker')}
                    className="text-green-600 text-sm font-bold hover:underline"
                  >
                    修改
                  </button>
                </div>
                <button 
                  onClick={() => onCustomAction && onCustomAction('confirm_selection')}
                  className="w-full py-3 bg-green-600 text-white font-bold rounded-xl shadow-sm active:scale-[0.98] transition-all"
                >
                  确认修改
                </button>
              </div>
            )}
          </div>
        );
      case 'loading':
        return (
          <div className="mt-3 flex items-center justify-center p-4 bg-white rounded-xl border border-gray-100 shadow-sm w-full">
            <div className="flex gap-1.5">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
            </div>
            <span className="ml-3 text-sm text-gray-500 font-medium">系统正在处理中...</span>
          </div>
        );
      case 'nationality_result':
      case 'language_result':
        if (message.customData?.success === false) {
          return (
            <div className="mt-3 w-full">
              <button 
                className="w-full py-3 bg-white border-2 border-blue-600 text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-colors"
              >
                跳转特殊客服工单H5页面
              </button>
            </div>
          );
        }
        return null;
      case 'language_conflict':
        return (
          <div className="mt-3 w-full space-y-2">
            <button className="w-full py-3 bg-white border border-blue-200 text-blue-600 font-medium rounded-xl">
              修改链接
            </button>
            <button 
              onClick={() => onCustomAction && onCustomAction('modified_complete')}
              className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl shadow-sm"
            >
              我已修改完毕
            </button>
          </div>
        );
      case 'english_tasks':
        const { testDone, videoDone } = message.customData || {};
        return (
          <div className="mt-3 w-full space-y-3">
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${testDone ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                    {testDone ? '✓' : '1'}
                  </div>
                  <span className={`text-sm ${testDone ? 'text-gray-400 line-through' : 'text-gray-700 font-medium'}`}>英语评测</span>
                </div>
                <button 
                  onClick={() => onCustomAction && onCustomAction('start_test')}
                  className="text-blue-600 text-sm font-bold"
                >
                  {testDone ? '已完成' : '去完成'}
                </button>
              </div>
              <div className="h-px bg-gray-50"></div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${videoDone ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                    {videoDone ? '✓' : '2'}
                  </div>
                  <span className={`text-sm ${videoDone ? 'text-gray-400 line-through' : 'text-gray-700 font-medium'}`}>英语自我介绍视频任务</span>
                </div>
                <button 
                  onClick={() => onCustomAction && onCustomAction('start_video')}
                  className="text-blue-600 text-sm font-bold"
                >
                  {videoDone ? '已完成' : '开始拍摄'}
                </button>
              </div>
            </div>
            {testDone && videoDone && (
              <button 
                onClick={() => onCustomAction && onCustomAction('tasks_finished')}
                className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl shadow-sm animate-fade-in"
              >
                我已完成
              </button>
            )}
          </div>
        );
      case 'camera_mock':
        return (
          <div className="mt-3 w-full bg-black rounded-2xl overflow-hidden aspect-video relative flex flex-col items-center justify-center">
            {message.customData?.recorded ? (
              <div className="absolute inset-0 bg-gray-900 flex items-center justify-center">
                 <div className="text-white text-center">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-2">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg>
                    </div>
                    <p className="text-sm font-bold">录制完成</p>
                 </div>
              </div>
            ) : (
              <div className="text-white/50 flex flex-col items-center">
                <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                <p className="text-xs">正在调用摄像头...</p>
              </div>
            )}
            
            <div className="absolute bottom-4 flex gap-3">
              {!message.customData?.recorded ? (
                <button 
                  onClick={() => onCustomAction && onCustomAction('record_video')}
                  className="w-12 h-12 bg-red-600 rounded-full border-4 border-white shadow-lg active:scale-90 transition-transform"
                ></button>
              ) : (
                <>
                  <button 
                    onClick={() => onCustomAction && onCustomAction('submit_video')}
                    className="px-6 py-2 bg-blue-600 text-white font-bold rounded-full text-sm shadow-lg"
                  >
                    提交
                  </button>
                  <button 
                    onClick={() => onCustomAction && onCustomAction('re_record')}
                    className="px-6 py-2 bg-white/20 backdrop-blur-md text-white font-bold rounded-full text-sm border border-white/30"
                  >
                    重录
                  </button>
                </>
              )}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  // Helper to get button configuration based on actionId
  const getActionConfig = (actionId: string) => {
    switch (actionId) {
        case 'modify_nationality':
            return {
                label: '立即修改国籍',
                color: 'text-blue-600 bg-blue-50 border-blue-100',
                icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                )
            };
        case 'modify_native_language':
            return {
                label: '立即修改母语',
                color: 'text-green-600 bg-green-50 border-green-100',
                icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                    </svg>
                )
            };
        case 'account_appeal':
            return {
                label: '前往账号申诉',
                color: 'text-red-600 bg-red-50 border-red-100',
                icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                )
            };
        case 'vip_refund':
            return {
                label: '我要退款',
                color: 'text-orange-600 bg-orange-50 border-orange-100',
                icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                )
            };
        default:
            return {
                label: '查看详情',
                color: 'text-indigo-600 bg-indigo-50 border-indigo-100',
                icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                )
            };
    }
  };

  // Simple Markdown Link Parser + Keyword Linker
  const renderTextWithLinks = (text: string, hasActionId: boolean, isBot: boolean) => {
    const parts = text.split(/(\[[^\]]+\]\([^)]+\)|【?修改国籍】?|【?修改母语】?|【?账号申诉】?)/g);
    return parts.map((part, index) => {
      const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (match) {
        return (
          <a 
            key={index} 
            href={match[2]} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-blue-600 font-medium hover:underline break-all"
          >
            {match[1]}
          </a>
        );
      }
      
      const isKeyword = part.includes('修改国籍') || part.includes('修改母语') || part.includes('账号申诉');
      if (isKeyword && !hasActionId && isBot) {
        const value = part.replace(/[【】]/g, '');
        return (
          <span
            key={index}
            onClick={() => onOptionClick && onOptionClick(value)}
            className="text-blue-600 font-bold hover:underline cursor-pointer inline-block align-baseline"
          >
            {part}
          </span>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  const actionConfig = message.actionId ? getActionConfig(message.actionId) : null;

  return (
    <div className={`flex flex-col w-full mb-5 ${isBot ? 'items-start' : 'items-end'}`}>
      
      <div className={`flex w-full ${isBot ? 'justify-start' : 'justify-end'}`}>
        {/* Bot Avatar */}
        {isBot && (
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-sm flex-shrink-0 mr-3 mt-1">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                  <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2M7.5 13A2.5 2.5 0 0 0 5 15.5V17h2v-1.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5V17h2v-1.5a2.5 2.5 0 0 0-2.5-2.5h-4M15 17v-1.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5V17h-3Z" />
              </svg>
          </div>
        )}

        {/* Message Bubble */}
        <div 
          className={`max-w-[80%] px-4 py-3 rounded-2xl text-[15px] leading-relaxed shadow-sm whitespace-pre-wrap ${
            isBot 
              ? 'bg-white text-gray-800 rounded-tl-none border border-gray-100' 
              : 'bg-[#007AFF] text-white rounded-tr-none'
          }`}
        >
          {renderTextWithLinks(message.text, !!message.actionId, isBot)}
          {isBot && renderCustomComponent()}
        </div>
      </div>

      {/* Action Button Link (Tool Trigger) */}
      {isBot && message.actionId && actionConfig && (
         <div className="ml-13 mt-2 w-full max-w-[80%] pl-[52px]">
             <button
                onClick={() => onActionClick && onActionClick(message.actionId!)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl border ${actionConfig.color} shadow-sm font-bold text-sm hover:opacity-80 transition-opacity active:scale-[0.98] w-full sm:w-auto justify-center sm:justify-start`}
             >
                {actionConfig.icon}
                {actionConfig.label}
             </button>
         </div>
      )}

      {/* Options List Card (Only for Bot) - Only show if NO actionId to avoid clutter, or show both depending on preference. Keeping both allows flexibility. */}
      {isBot && message.options && message.options.length > 0 && !message.actionId && (
        <div className="ml-13 mt-2 w-full max-w-[80%] pl-[52px]">
           <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100/50">
              <div className="flex flex-col space-y-1">
                 {message.options.map((option, idx) => (
                    <button
                        key={idx}
                        onClick={() => onOptionClick && onOptionClick(option.value)}
                        className="flex items-center justify-between w-full text-left group py-2.5 active:bg-gray-50 rounded-lg transition-colors"
                    >
                        <div className="flex items-start gap-3 pr-2">
                           <span className="text-gray-400 font-medium text-[14px] mt-[1px] w-4 text-center">{idx + 1}.</span>
                           <span className="text-gray-800 text-[14px] leading-relaxed group-hover:text-blue-600 transition-colors">{option.label}</span>
                        </div>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-300 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                 ))}
              </div>
           </div>
        </div>
      )}

    </div>
  );
};