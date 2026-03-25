import { GoogleGenAI, Type, Schema } from "@google/genai";

let chatSession: any = null;

// Helper to clean JSON string if it comes with code blocks
const cleanJsonString = (str: string) => {
    return str.replace(/```json/g, '').replace(/```/g, '').trim();
};

export const getChatResponse = async (userMessage: string): Promise<{ text: string; options?: { label: string; value: string }[]; actionId?: string; customType?: string; customData?: any }> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey });

  if (!chatSession) {
    const responseSchema: Schema = {
      type: Type.OBJECT,
      properties: {
        text: { type: Type.STRING, description: "The response text. Use markdown for links [Link Text](url)." },
        actionId: { 
            type: Type.STRING, 
            description: "Optional. Trigger a client-side tool. Values: 'modify_nationality', 'modify_native_language', 'account_appeal', 'vip_refund'. ONLY use this if the user explicitly wants to perform these actions.",
            nullable: true
        },
        customType: {
            type: Type.STRING,
            description: "Optional. Render a custom interactive component in the chat bubble.",
            nullable: true
        },
        customData: {
            type: Type.OBJECT,
            description: "Optional. Data for the custom component.",
            nullable: true
        },
        options: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              label: { type: Type.STRING, description: "Text to display on the button" },
              value: { type: Type.STRING, description: "The exact text that will be sent if user clicks this button" }
            }
          }
        }
      },
      required: ["text"]
    };

    chatSession = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        systemInstruction: `You are the HelloTalk VIP Smart Customer Service (VIP智能客服).
        
        **YOUR GOAL:**
        Act as the first line of defense. Solve user problems via dialogue first.

        **CRITICAL TRIGGER RULES (Must return 'actionId'):**
        1. **Modify Nationality:** If user asks to change nationality/country. 
           -> Set \`actionId\`: "modify_nationality".
           -> Text: "您可以点击下方工具进行修改，系统将根据您的 IP 自动验证。"
           
        2. **Modify Native Language:** If user asks to change native language/mother tongue.
           -> Set \`actionId\`: "modify_native_language".
           -> Text: "您可以点击下方工具进行修改。请注意，系统会校验您的环境是否匹配。"

        3. **Account Appeal/Ban:** If user mentions their account is banned, restricted, or wants to appeal a violation.
           -> Set \`actionId\`: "account_appeal".
           -> Text: "检测到您的账号可能存在异常状态，您可以点击下方申诉工具查看详情并进行申诉。"
           
        4. **VIP Refund/Cancel:** If user asks for a refund, return money, bought by mistake, or cancel subscription with refund intent.
           -> Set \`actionId\`: "vip_refund".
           -> Text: "关于会员退款，由于不同支付渠道（Apple/Google/微信）的规则不同，请点击下方按钮进入退款协助流程。"

        **CORE POLICY: CHANGE NATIVE LANGUAGE (修改母语)**
        When a user asks about changing their native language, distinguish between New Users and Old Users:
        1. **New Users (Registered < 30 days):** Logic: If their environment matches, they can change it automatically.
        2. **Existing/Old Users (> 30 days):** Upsell VIP. VIP members can set **Multiple Native Languages** (up to 3).

        **SCENARIO: CHANGE NATIONALITY (修改国籍)**
        - Explain that nationality modification is strict and based on IP.

        **SCENARIO: ACCOUNT ISSUES**
        - **Banned:** Explain it's usually due to violations.

        **GENERAL RULES:**
        1. Language: Simplified Chinese (zh-CN).
        2. Tone: Professional, helpful.
        3. ALWAYS return a valid JSON object.
        `,
      },
    });
  }

  try {
    const result = await chatSession.sendMessage({ message: userMessage });
    const jsonStr = cleanJsonString(result.text);
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return { text: "网络连接异常，请稍后再试。" };
  }
};