export interface AIMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface AIRequest {
  messages: AIMessage[];
  model?: string;
  maxTokens?: number;
  temperature?: number;
}

export interface AIResponse {
  content: string;
  model: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

export interface AIConfig {
  provider: "mock" | "qwen" | "ernie" | "doubao" | "glm";
  apiKey?: string;
  baseURL?: string;
  model?: string;
}

const defaultConfig: AIConfig = {
  provider: "qwen",
  apiKey: "sk-ws-H.EIHPDRE.2Aqq.MEQCIGUtk72ebOcyU9-V-A0GGMZzGGQYWXHjJcGborBaeKIFAiBtu5kjSiL1953nx4eWaiq0kW1q6vKNHDl-nc-mhDAhAg",
  baseURL: "https://ws-ujd69h3lsska95u4.cn-beijing.maas.aliyuncs.com/compatible-mode/v1",
  model: "qwen3.7-plus",
};

let config = { ...defaultConfig };

export function setAIConfig(newConfig: Partial<AIConfig>) {
  config = { ...config, ...newConfig };
}

export function getAIConfig() {
  return { ...config };
}

const mockResponses = [
  "Great question! 💡 Let me explain...",
  "Excellent point! Here's what you need to know...",
  "Perfect example! Let me break this down for you...",
  "Good observation! The key here is...",
  "That's a common mistake. Let me clarify...",
];

const grammarResponses: Record<string, string[]> = {
  present: [
    "现在完成时表示过去发生的动作对现在造成的影响。例如：'I have eaten' 表示我已经吃了（现在不饿）。",
    "记住：现在完成时强调结果，过去时强调时间。标志词有 already, just, yet, since, for。",
    "现在完成时结构：have/has + 过去分词。主语决定助动词：I/You/We/They 用 have，He/She/It 用 has。",
  ],
  past: [
    "一般过去时表示过去某个时间发生的动作，常与 yesterday, last week, ago 等时间状语连用。",
    "过去时强调动作发生的具体时间，而现在完成时强调对现在的影响。",
    "规则动词加 -ed，不规则动词需要特殊记忆。例如：go-went, see-saw, eat-ate。",
  ],
  business: [
    "商务英语要注意正式程度。邮件中常用 'I would like to...' 而不是 'I want...'",
    "会议常用表达：'Could you elaborate?'、'Let me summarize'、'Let's move on to...'",
    "商务谈判技巧：用委婉语气提出要求，如 'I was wondering if we could...'",
  ],
};

function getMockResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase();
  
  if (lower.includes("现在完成") || lower.includes("present perfect")) {
    return grammarResponses.present[Math.floor(Math.random() * grammarResponses.present.length)];
  }
  if (lower.includes("过去") || lower.includes("past tense")) {
    return grammarResponses.past[Math.floor(Math.random() * grammarResponses.past.length)];
  }
  if (lower.includes("商务") || lower.includes("business")) {
    return grammarResponses.business[Math.floor(Math.random() * grammarResponses.business.length)];
  }
  
  const systemPrompt = "你是一位专业的英语助教老师。请用友好、鼓励的语气回答学生的英语学习问题。回答要简洁明了，适合英语学习者理解。";
  const fullPrompt = `${systemPrompt}\n\n学生问：${userMessage}`;
  
  if (userMessage.length < 10) {
    return "请问有什么可以帮你的？😊 你可以问我关于英语语法、词汇、发音或口语表达的问题。";
  }
  
  if (lower.includes("什么") || lower.includes("how") || lower.includes("what")) {
    return "这是一个很好的问题！📚 " + mockResponses[Math.floor(Math.random() * mockResponses.length)] + "\n\n具体来说，你的问题涉及到" + (Math.random() > 0.5 ? "语法结构" : "词汇用法") + "。让我给你举几个例子：\n\n1. Example sentence one\n2. Example sentence two\n\n明白了吗？还有其他问题吗？";
  }
  
  return mockResponses[Math.floor(Math.random() * mockResponses.length)] + "\n\n针对你的问题，这里有几个关键点：\n\n1. 核心知识点一\n2. 核心知识点二\n\n你可以尝试用这些知识造几个句子，我来帮你检查！";
}

async function callMockAPI(request: AIRequest): Promise<AIResponse> {
  const userMsg = request.messages.find(m => m.role === "user")?.content || "";
  
  await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 1200));
  
  return {
    content: getMockResponse(userMsg),
    model: "mock",
    usage: {
      promptTokens: userMsg.length,
      completionTokens: 150,
      totalTokens: userMsg.length + 150,
    },
  };
}

async function callQwenAPI(request: AIRequest): Promise<AIResponse> {
  if (!config.apiKey) {
    throw new Error("Qwen API Key not configured");
  }
  
  const baseURL = config.baseURL || "https://dashscope.aliyuncs.com/compatible-mode/v1";
  const url = `${baseURL}/chat/completions`;
  
  const body = {
    model: config.model || "qwen-2",
    messages: request.messages,
    max_tokens: request.maxTokens || 512,
    temperature: request.temperature || 0.7,
    stream: false,
  };
  
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify(body),
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error?.message || `HTTP error ${response.status}`);
  }
  
  if (data.choices && data.choices[0] && data.choices[0].message) {
    return {
      content: data.choices[0].message.content,
      model: data.model || "qwen-2",
      usage: data.usage,
    };
  }
  
  throw new Error(data.message || "Qwen API call failed");
}

export async function callAI(request: AIRequest): Promise<AIResponse> {
  if (config.provider === "qwen") {
    try {
      return await callQwenAPI(request);
    } catch (error) {
      console.warn("Qwen API failed, falling back to mock:", error);
      return callMockAPI(request);
    }
  }
  
  return callMockAPI(request);
}

export async function chatWithAI(message: string, context?: string): Promise<string> {
  const messages: AIMessage[] = [];
  
  if (context) {
    messages.push({ role: "system", content: context });
  } else {
    messages.push({
      role: "system",
      content: "你是一位专业的英语助教老师。请用友好、鼓励的语气回答学生的英语学习问题。回答要简洁明了，适合英语学习者理解。如果是语法问题，请提供例句。如果是词汇问题，请提供音标和例句。",
    });
  }
  
  messages.push({ role: "user", content: message });
  
  const response = await callAI({ messages });
  return response.content;
}

export async function analyzeSentence(sentence: string): Promise<string> {
  const context = "请分析以下英语句子的语法结构，包括时态、句型和重点词汇。用中文解释，语言简洁明了。";
  return chatWithAI(sentence, context);
}

export async function correctGrammar(text: string): Promise<string> {
  const context = "请检查以下英语句子的语法错误，并提供修正后的句子。用中文解释错误原因。";
  return chatWithAI(text, context);
}

export async function translateToEnglish(chinese: string): Promise<string> {
  const context = "请将以下中文翻译成地道的英语，并提供例句。";
  return chatWithAI(chinese, context);
}

export async function practiceSpeaking(topic: string): Promise<string> {
  const context = `请围绕主题"${topic}"设计一个简短的英语口语练习对话或场景，并提供3-5个常用表达。`;
  return chatWithAI(topic, context);
}
