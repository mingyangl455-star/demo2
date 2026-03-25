export type Sender = 'user' | 'bot';

export interface ChatOption {
  label: string;
  value: string;
}

export interface Message {
  id: string;
  text: string;
  sender: Sender;
  timestamp: Date;
  options?: ChatOption[];
  actionId?: string; // New field to store the tool trigger ID
  customType?: string;
  customData?: any;
}

// Updated questions based on specific user requirements
export const SUGGESTED_QUESTIONS = [
  "如何修改国籍？",
  "如何修改母语？",
  "我的账号被封禁了",
  "我无法登录，需要找回账号",
  "我想反馈一个功能问题",
  "被要求验证手机号，但收不到验证码"
];