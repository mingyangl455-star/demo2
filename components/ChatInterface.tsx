import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { ChatMessage } from './ResultCard'; 
import { getChatResponse } from '../services/geminiService';

interface ChatInterfaceProps {
  onBack: () => void;
  initialQuestion?: string | null;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ onBack, initialQuestion }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      text: '您好，我是智能客服。请问有什么可以帮您？',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentFlow, setCurrentFlow] = useState<{
    type: 'nationality' | 'language';
    step: number;
    selection?: string;
    englishTasks?: { testDone: boolean; videoDone: boolean };
  } | null>(null);

  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const countries = ['中国', '美国', '英国', '德国', '日本', '法国', '韩国', '加拿大', '澳大利亚', '俄罗斯', '意大利', '西班牙', '巴西', '印度', '泰国', '新加坡', '马来西亚', '越南', '菲律宾', '印度尼西亚'];
  const languages = ['中文', '英语', '日语', '法语', '德语', '韩语', '俄语', '意大利语', '西班牙语', '葡萄牙语', '阿拉伯语', '泰语', '越南语', '印尼语', '马来语'];

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const hasInitialized = useRef(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const addBotMessage = (text: string, customType?: Message['customType'], customData?: any, options?: Message['options'], actionId?: string) => {
    const botMsg: Message = {
      id: Date.now().toString() + Math.random(),
      text,
      sender: 'bot',
      timestamp: new Date(),
      customType,
      customData,
      options,
      actionId
    };
    setMessages(prev => [...prev, botMsg]);
  };

  const handleCustomAction = async (type: string, data?: any) => {
    if (type === 'confirm_notice') {
      if (currentFlow?.type === 'nationality') {
        setCurrentFlow(prev => prev ? { ...prev, step: 2 } : null);
        addBotMessage('请选择你想修改的国籍', 'nationality_select');
      } else if (currentFlow?.type === 'language') {
        setCurrentFlow(prev => prev ? { ...prev, step: 2 } : null);
        addBotMessage('请选择你想修改的母语', 'language_select');
      }
    } else if (type === 'open_picker') {
      setIsPickerOpen(true);
    } else if (type === 'select_country') {
      const selection = data;
      setCurrentFlow(prev => prev ? { ...prev, selection } : null);
      setIsPickerOpen(false);
      
      // Update the last message to show the selection
      setMessages(prev => {
        const newMsgs = [...prev];
        const lastMsg = newMsgs[newMsgs.length - 1];
        if (lastMsg.customType === 'nationality_select' || lastMsg.customType === 'language_select') {
          lastMsg.customData = { ...lastMsg.customData, selection };
        }
        return newMsgs;
      });
    } else if (type === 'confirm_selection') {
      const selection = currentFlow?.selection;
      addBotMessage('系统正在处理中...', 'loading');
      
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Remove the loading message
      setMessages(prev => prev.filter(m => m.customType !== 'loading'));
      
      if (currentFlow?.type === 'nationality') {
        if (selection === '中国' || selection === '德国') {
          addBotMessage(`系统自动修改国籍成功！您现在的国籍为：${selection}`, 'nationality_result', { success: true });
        } else {
          addBotMessage('抱歉，系统无法为您自动修改国籍', 'nationality_result', { success: false });
        }
        setCurrentFlow(null);
      } else if (currentFlow?.type === 'language') {
        if (selection === '西班牙语') {
          addBotMessage('语言冲突，请修改', 'language_conflict');
          setCurrentFlow(prev => prev ? { ...prev, step: 3 } : null);
        } else if (selection === '英语') {
          addBotMessage('请您完成以下英语测评任务：', 'english_tasks', { testDone: false, videoDone: false });
          setCurrentFlow(prev => prev ? { ...prev, step: 4, englishTasks: { testDone: false, videoDone: false } } : null);
        } else if (selection === '日语') {
          addBotMessage('系统自动修改母语成功！', 'language_result', { success: true });
          setCurrentFlow(null);
        } else if (selection === '法语') {
          addBotMessage('抱歉，系统无法自动修改您的母语', 'language_result', { success: false });
          setCurrentFlow(null);
        } else {
          addBotMessage('系统自动修改母语成功！', 'language_result', { success: true });
          setCurrentFlow(null);
        }
      }
    } else if (type === 'modified_complete') {
      addBotMessage('系统正在处理中...', 'loading');
      await new Promise(resolve => setTimeout(resolve, 1000));
      addBotMessage('系统自动修改母语成功！', 'language_result', { success: true });
      setCurrentFlow(null);
    } else if (type === 'start_test') {
      // Mock test completion
      addBotMessage('英语评测已完成。');
      setCurrentFlow(prev => {
        if (prev && prev.englishTasks) {
          const newTasks = { ...prev.englishTasks, testDone: true };
          // Update the last message with new task status
          setMessages(msgs => {
            const last = [...msgs];
            for (let i = last.length - 1; i >= 0; i--) {
              if (last[i].customType === 'english_tasks') {
                last[i] = { ...last[i], customData: newTasks };
                break;
              }
            }
            return last;
          });
          return { ...prev, englishTasks: newTasks };
        }
        return prev;
      });
    } else if (type === 'start_video') {
      addBotMessage('请录制您的英语自我介绍视频', 'camera_mock', { recorded: false });
    } else if (type === 'record_video') {
      // Mock recording
      setMessages(msgs => {
        const last = [...msgs];
        for (let i = last.length - 1; i >= 0; i--) {
          if (last[i].customType === 'camera_mock') {
            last[i] = { ...last[i], customData: { recorded: true } };
            break;
          }
        }
        return last;
      });
    } else if (type === 'submit_video') {
      addBotMessage('视频已提交。');
      setCurrentFlow(prev => {
        if (prev && prev.englishTasks) {
          const newTasks = { ...prev.englishTasks, videoDone: true };
          setMessages(msgs => {
            const last = [...msgs];
            for (let i = last.length - 1; i >= 0; i--) {
              if (last[i].customType === 'english_tasks') {
                last[i] = { ...last[i], customData: newTasks };
                break;
              }
            }
            return last;
          });
          return { ...prev, englishTasks: newTasks };
        }
        return prev;
      });
    } else if (type === 're_record') {
      setMessages(msgs => {
        const last = [...msgs];
        for (let i = last.length - 1; i >= 0; i--) {
          if (last[i].customType === 'camera_mock') {
            last[i] = { ...last[i], customData: { recorded: false } };
            break;
          }
        }
        return last;
      });
    } else if (type === 'tasks_finished') {
      addBotMessage('已为您提交修改申请，客服将在24小时内审核');
      setCurrentFlow(null);
    } else if (type === 'cancel_flow') {
      addBotMessage('已取消当前操作。');
      setCurrentFlow(null);
    }
  };

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: text,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Scenario 0: Exact Match Triggers (Priority)
    if (text === '修改国籍') {
      setCurrentFlow({ type: 'nationality', step: 1 });
      addBotMessage('【国籍须知】\n1. 国籍修改具有严格限制。\n2. 系统将根据您的环境进行自动推导。', 'nationality_notice');
      setIsTyping(false);
      return;
    } else if (text === '修改母语') {
      setCurrentFlow({ type: 'language', step: 1 });
      addBotMessage('【母语须知】\n1. 母语修改需符合社区规范。\n2. 部分语言可能需要额外测评。', 'language_notice');
      setIsTyping(false);
      return;
    } else if (text === '账号申诉') {
      addBotMessage('请提供以下信息进行申诉：\n1. 账号ID\n2. 申诉原因\n3. 身份证明材料（[点击上传](https://example.com/upload)）');
      setIsTyping(false);
      return;
    }

    // Scenario 1: Entry Trigger
    const hasNationality = text.includes('国籍');
    const hasLanguage = text.includes('母语');
    const hasAppeal = text.includes('申诉') || text.includes('封禁');
    const hasBoth = text.includes('都改') || (hasNationality && hasLanguage);

    setTimeout(async () => {
      setIsTyping(false);
      if (hasBoth) {
        addBotMessage('您好，您是想进行【修改国籍】操作还是【修改母语】操作呢？');
      } else if (hasLanguage) {
        addBotMessage('您是想进行【修改母语】操作吗？');
      } else if (hasNationality) {
        addBotMessage('您是想进行【修改国籍】操作吗？');
      } else if (hasAppeal) {
        addBotMessage('您是想进行【账号申诉】操作吗？');
      } else {
        try {
          const response = await getChatResponse(text);
          addBotMessage(response.text, response.customType, response.customData, response.options, response.actionId);
        } catch (error) {
          addBotMessage("抱歉，出错了，请稍后再试。");
        }
      }
    }, 600);
  };

  // Handle initial question from Home page
  useEffect(() => {
    if (initialQuestion && !hasInitialized.current) {
        hasInitialized.current = true;
        handleSend(initialQuestion);
    }
  }, [initialQuestion]);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(input);
    }
  };

  const handleActionClick = (actionId: string) => {
    switch (actionId) {
      case 'modify_nationality':
        handleSend('修改国籍');
        break;
      case 'modify_native_language':
        handleSend('修改母语');
        break;
      case 'account_appeal':
        handleSend('账号申诉');
        break;
      case 'vip_refund':
        addBotMessage('关于会员退款，由于不同支付渠道（Apple/Google/微信）的规则不同，请选择您的支付渠道：', undefined, undefined, [
          { label: 'Apple Pay', value: 'Apple退款' },
          { label: 'Google Play', value: 'Google退款' },
          { label: '微信支付', value: '微信退款' }
        ]);
        break;
      default:
        handleSend(actionId);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#F2F4F7] font-sans relative shadow-2xl overflow-hidden">
      
      {/* Header */}
      <header className="flex-shrink-0 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFFBEB] to-[#F2F4F7] z-0 h-full"></div>
        
        <div className="relative z-10 px-4 py-3 flex items-center justify-between">
           <button onClick={onBack} className="p-2 -ml-2 text-gray-800 hover:bg-black/5 rounded-full transition-colors">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
             </svg>
           </button>
           
           <div className="text-center">
              <h1 className="text-[17px] font-bold text-gray-900 leading-tight">VIP智能客服</h1>
              <p className="text-[10px] text-gray-400 scale-90 origin-center">内容由 AI 生成</p>
           </div>
           
           <div className="w-8"></div>
        </div>
      </header>

      {/* Chat Area */}
      <main className="flex-grow overflow-y-auto px-4 py-4 scrollbar-hide">
        {messages.map((msg, index) => (
          <React.Fragment key={msg.id}>
             <ChatMessage 
                message={msg} 
                onOptionClick={handleSend} 
                onActionClick={handleActionClick}
                onCustomAction={handleCustomAction}
             />
          </React.Fragment>
        ))}
        
        {isTyping && (
           <div className="flex w-full mb-4 justify-start">
             <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-sm flex-shrink-0 mr-3">
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                    <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2" />
                 </svg>
             </div>
             <div className="px-4 py-3 bg-white rounded-2xl rounded-tl-none border border-gray-100 shadow-sm flex items-center gap-1">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
             </div>
           </div>
        )}
        
        <div ref={messagesEndRef} />
      </main>

      {/* Input Area */}
      <footer className="flex-shrink-0 bg-white border-t border-gray-100 px-4 pt-2 pb-safe">
        <div className="flex items-end gap-2 bg-gray-100 rounded-[20px] px-4 py-2">
            <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="请输入你想咨询的问题..."
                className="flex-grow bg-transparent border-none outline-none text-[15px] resize-none py-2 max-h-24 text-gray-800 placeholder-gray-400"
                rows={1}
                style={{ minHeight: '36px' }}
            />
            <button 
                onClick={() => handleSend(input)}
                disabled={!input.trim()}
                className={`mb-1 p-1.5 rounded-full transition-colors ${input.trim() ? 'text-blue-600 bg-blue-100' : 'text-gray-400'}`}
            >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 transform -rotate-45 translate-x-[2px] -translate-y-[1px]">
                    <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
                </svg>
            </button>
        </div>
        <div className="h-4"></div>
      </footer>

      {/* Picker Sub-page (Modal) */}
      {isPickerOpen && (
        <div className="fixed inset-0 z-[100] bg-white flex flex-col animate-slide-up">
          <header className="flex-shrink-0 px-4 py-4 flex items-center border-b border-gray-100">
            <button onClick={() => setIsPickerOpen(false)} className="p-2 -ml-2 text-gray-800">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <h2 className="flex-grow text-center text-lg font-bold text-gray-900 mr-8">
              {currentFlow?.type === 'nationality' ? '选择国籍' : '选择母语'}
            </h2>
          </header>
          <main className="flex-grow overflow-y-auto">
            <div className="divide-y divide-gray-50">
              {(currentFlow?.type === 'nationality' ? countries : languages).map((item) => (
                <button
                  key={item}
                  onClick={() => handleCustomAction('select_country', item)}
                  className="w-full px-6 py-4 text-left text-gray-800 hover:bg-gray-50 active:bg-gray-100 transition-colors flex items-center justify-between group"
                >
                  <span className="text-[16px]">{item}</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-300 group-active:text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              ))}
            </div>
          </main>
        </div>
      )}
    </div>
  );
};