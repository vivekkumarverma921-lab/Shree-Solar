import React, { useState, useRef, useEffect } from "react";
import { ChatMessage } from "../types";
import { Send, Sparkles, User, HelpCircle, AlertCircle, Bot, CornerDownRight, ThumbsUp } from "lucide-react";

const QUICK_QUERIES = [
  "3KW Solar Information",
  "5KW Solar Information",
  "Government Subsidy",
  "Book Free Site Visit",
  "Call Support"
];

export default function AdvisorChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "🙏 नमस्कार! मैं Shree Solar Advisor हूँ। मैं आपको Rooftop Solar, 3KW & 5KW Solar System, PM Surya Ghar Yojana, Government Subsidy और Solar Installation Process की जानकारी दे सकता हूँ।",
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  // Conversational Lead Generation State
  const [activeLeadStep, setActiveLeadStep] = useState<number>(-1); 
  const [leadAnswers, setLeadAnswers] = useState({ name: "", city: "", bill: "", bookVisit: "" });

  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const startLeadGeneration = () => {
    setActiveLeadStep(0);
    const welcomeLeadMsg: ChatMessage = {
      id: Math.random().toString(),
      role: "assistant",
      content: "🙏 निश्चित रूप से! आइए आपकी मुफ़्त साइट विजिट प्रक्रिया शुरू करते हैं।\n\nसवाल 1: आपका नाम क्या है?",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, welcomeLeadMsg]);
  };

  const handleLeadInput = (messageText: string) => {
    // Append user input msg to history
    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: "user",
      content: messageText,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);

    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      if (activeLeadStep === 0) {
        setLeadAnswers(prev => ({ ...prev, name: messageText }));
        setActiveLeadStep(1);
        const nextMsg: ChatMessage = {
          id: Math.random().toString(),
          role: "assistant",
          content: `नमस्ते ${messageText}! धन्यवाद।\n\nसवाल 2: आप किस शहर से हैं? (City/Town)`,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, nextMsg]);
      } else if (activeLeadStep === 1) {
        setLeadAnswers(prev => ({ ...prev, city: messageText }));
        setActiveLeadStep(2);
        const nextMsg: ChatMessage = {
          id: Math.random().toString(),
          role: "assistant",
          content: "शानदार! 👍\n\nसवाल 3: आपका मासिक बिजली बिल (Monthly Electricity Bill) कितना आता है? (₹ प्रति माह)",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, nextMsg]);
      } else if (activeLeadStep === 2) {
        setLeadAnswers(prev => ({ ...prev, bill: messageText }));
        setActiveLeadStep(3);
        const nextMsg: ChatMessage = {
          id: Math.random().toString(),
          role: "assistant",
          content: "अंतिम सवाल: क्या आप वाकई में Free Site Visit बुक करना चाहते हैं? (हाँ / नहीं)",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, nextMsg]);
      } else if (activeLeadStep === 3) {
        const finalAnswers = { ...leadAnswers, bookVisit: messageText };
        setLeadAnswers(finalAnswers);
        setActiveLeadStep(-1); // Reset
        
        const nextMsg: ChatMessage = {
          id: Math.random().toString(),
          role: "assistant",
          content: `🙏 बहुत-बहुत धन्यवाद ${finalAnswers.name} जी! आपकी जानकारी सुरक्षित कर ली गई है:\n\n👤 नाम: ${finalAnswers.name}\n📍 शहर: ${finalAnswers.city}\n⚡ मासिक बिल: ₹${finalAnswers.bill}\n📅 मुफ़्त साइट विजिट: ${finalAnswers.bookVisit}\n\nराजेंद्र निमीवाल जी (9166140852) जल्द ही आपसे संपर्क करेंगे। आप हमारी साइट पर दिए गए 'Book Free Site Visit' फ़ॉर्म से भी विस्तृत जानकारी भेज सकते हैं।`,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, nextMsg]);
      }
    }, 850);
  };

  const testApi = async (messageText: string) => {
    setIsTyping(true);
    setErrorStatus(null);

    // Save user message to log
    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: "user",
      content: messageText,
      timestamp: new Date(),
    };
    
    setMessages((prev) => [...prev, userMsg]);

    try {
      // Check for advanced math/design fallbacks
      const loweredText = messageText.toLowerCase();
      if (
        loweredText.includes("design") || 
        loweredText.includes("drawing") || 
        loweredText.includes("calculation") || 
        loweredText.includes("quotation") || 
        loweredText.includes("estimate") ||
        loweredText.includes("गणित") ||
        loweredText.includes("नक्शा")
      ) {
        setTimeout(() => {
          setIsTyping(false);
          const fallbackMsg: ChatMessage = {
            id: Math.random().toString(),
            role: "assistant",
            content: "🙏 मैं Shree Solar Advisor हूँ। इस विषय पर अधिक सटीक जानकारी के लिए कृपया Free Site Visit बुक करें या 9166140852 पर Call Support से संपर्क करें।",
            timestamp: new Date(),
          };
          setMessages((prev) => [...prev, fallbackMsg]);
        }, 600);
        return;
      }

      // Package clean message history (limit to last 6 messages to keep payloads compact)
      const relativeHistory = messages
        .filter((m) => m.id !== "welcome")
        .slice(-6)
        .map((m) => ({
          role: m.role,
          content: m.content,
        }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: messageText,
          history: relativeHistory,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to reach AI server");
      }

      const data = await res.json();
      
      const assistantMsg: ChatMessage = {
        id: Math.random().toString(),
        role: "assistant",
        content: data.response || "Mafi chahta hoon, main response generate nahi kar paya. Kripya dubaara koshish karein.",
        timestamp: new Date(),
      };
      
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error("AI Error:", err);
      setErrorStatus(err.message || "An unexpected error occurred while communicating with the AI Solar Advisor.");
      
      const errorResponseMsg: ChatMessage = {
        id: Math.random().toString(),
        role: "assistant",
        content: "अधिक जानकारी के लिए कृपया 9166140852 पर कॉल करें या Free Site Visit बुक करें।",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorResponseMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || isTyping) return;
    const msg = inputMessage;
    setInputMessage("");

    if (activeLeadStep >= 0) {
      handleLeadInput(msg);
    } else if (msg.toLowerCase().includes("book") || msg.toLowerCase().includes("site visit") || msg.toLowerCase().includes("visit") || msg.includes("विजिट") || msg.includes("बुक")) {
      startLeadGeneration();
    } else {
      testApi(msg);
    }
  };

  const handleQuickQueryClick = (queryText: string) => {
    if (isTyping) return;
    if (queryText.includes("Book Free Site Visit")) {
      startLeadGeneration();
    } else if (queryText.includes("Call Support")) {
      const userMsg: ChatMessage = {
        id: Math.random().toString(),
        role: "user",
        content: "Call Support",
        timestamp: new Date(),
      };
      const assistantMsg: ChatMessage = {
        id: Math.random().toString(),
        role: "assistant",
        content: "📞 आप किसी भी समय श्री राजेंद्र निमीवाल जी से 9166140852 पर कॉल कर सकते हैं। हमारी सहायता टीम आपकी पूरी मदद करेगी।",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, userMsg, assistantMsg]);
    } else {
      testApi(queryText);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden flex flex-col h-[550px]" id="ai-advisor-chatbox">
      {/* Dynamic Solar Sparkle Header */}
      <div className="bg-gradient-to-r from-[#F57C00] to-[#E65100] text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/10 rounded-lg">
            <Sparkles className="w-5 h-5 text-[#FFC107] animate-pulse" />
          </div>
          <div>
            <h4 className="text-base font-extrabold tracking-tight flex items-center gap-1.5">
              Shree Solar Advisor
              <span className="text-[10px] bg-green-500 text-white font-black px-1.5 py-0.5 rounded-full animate-pulse uppercase tracking-widest leading-none">
                Live
              </span>
            </h4>
            <p className="text-xs text-orange-100/90 font-medium">हिंदी और English बातचीत</p>
          </div>
        </div>
      </div>

      {/* Chat scroll workspace */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 bg-gray-50/50" id="chat-messages-scroll-area">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 max-w-[85%] ${
              msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
            }`}
          >
            {/* Avatar */}
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${
                msg.role === "user"
                  ? "bg-[#0D47A1] text-white"
                  : "bg-gradient-to-br from-[#F57C00] to-orange-500 text-white"
              }`}
            >
              {msg.role === "user" ? (
                <User className="w-4 h-4" />
              ) : (
                <Bot className="w-4 h-4 fill-current text-[#FFC107]" />
              )}
            </div>

            {/* Content box */}
            <div className="flex flex-col">
              <div
                className={`p-3.5 rounded-2xl text-xs md:text-sm shadow-sm leading-relaxed whitespace-pre-line ${
                  msg.role === "user"
                    ? "bg-[#0D47A1] text-white rounded-tr-none"
                    : "bg-white text-gray-800 border border-gray-150 rounded-tl-none font-medium"
                }`}
              >
                {msg.content}
              </div>
              <span className="text-[9px] text-gray-400 mt-1 select-none px-2 font-mono">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex gap-3 max-w-[80%] mr-auto items-center">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F57C00] to-orange-500 text-white flex items-center justify-center shadow-sm">
              <Bot className="w-4 h-4 fill-current text-[#FFC107] animate-spin" />
            </div>
            <div className="bg-white border border-gray-150 p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1">
              <span className="w-2.5 h-2.5 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
              <span className="w-2.5 h-2.5 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
              <span className="w-2.5 h-2.5 bg-orange-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
              <span className="text-xs text-gray-400 ml-2 font-semibold">Generating advice...</span>
            </div>
          </div>
        )}

        <div ref={endOfMessagesRef} />
      </div>

      {/* Suggestion Chips */}
      <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-none select-none">
        {QUICK_QUERIES.map((q, idx) => (
          <button
            key={idx}
            type="button"
            disabled={isTyping}
            onClick={() => handleQuickQueryClick(q)}
            className="text-[11px] bg-white text-gray-600 rounded-full px-3 py-1.5 font-bold border border-gray-200 hover:border-[#F57C00] hover:text-[#F57C00] transition-all flex items-center gap-1 cursor-pointer shrink-0 disabled:opacity-50"
          >
            <CornerDownRight className="w-3 h-3 text-orange-400" />
            {q}
          </button>
        ))}
      </div>

      {/* Input Tray */}
      <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-gray-100 flex gap-2 items-center">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder={isTyping ? "Advisor is thinking..." : "Ask in Hindi or English (e.g., 3kw ka kharcha?)"}
          disabled={isTyping}
          className="flex-1 text-sm md:text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-orange-500 border border-gray-200 rounded-xl px-4 py-3 bg-gray-50/50 disabled:opacity-50"
          id="advisor-message-input"
        />
        <button
          type="submit"
          disabled={!inputMessage.trim() || isTyping}
          className="bg-[#F57C00] text-white p-3 rounded-xl hover:bg-[#E65100] transition-colors shadow-md disabled:bg-gray-300 disabled:shadow-none flex items-center justify-center shrink-0 cursor-pointer"
          id="send-message-button"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
