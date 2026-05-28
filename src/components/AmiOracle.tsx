import { useState, useRef, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircleHeart, Send, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';
import { OracleMessage } from '../types';

export default function AmiOracle() {
  const [messages, setMessages] = useState<OracleMessage[]>([
    {
      id: 'welcome',
      sender: 'ami',
      text: 'Salam, ay canım sənə qurban! Xoş gəlmisən bizim ChaiMood-a! Mən sənin üçün həmişə burdayam. Bir dənə təzə dəm kəklikotulu çay süzüm sənə? De gəlsin görüm nə qulluğunda dururam, nə sualın var mənə?',
      timestamp: new Date(),
    },
  ]);

  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll on new message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const sendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMessage: OracleMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);
    setErrorStatus(null);

    try {
      const response = await fetch('/api/oracle', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: textToSend,
          history: messages.map((m) => ({ role: m.sender === 'user' ? 'user' : 'model', parts: [{ text: m.text }] })),
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const amiMessage: OracleMessage = {
          id: `ami-${Date.now()}`,
          sender: 'ami',
          text: data.text,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, amiMessage]);
      } else {
        setErrorStatus('Çaydanımız soyudu qadası, bir az sonra yenidən soruşarsan.');
      }
    } catch (err) {
      setErrorStatus('Deyəsən İnternetimiz İçərişəhərin qala divarlarından keçə bilmir, bir də cəhd elə.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(inputText);
  };

  const handleSuggestionClick = (suggestion: string) => {
    sendMessage(suggestion);
  };

  const SUGGESTIONS = [
    'Ən dadlı çay dəstgahında nə var?',
    'Uduzanın dəm çaygah süzəcəyi nərd oyunu necə olur?',
    'Hansı mürəbbələr can dərmanıdı?',
    'Mənim üçün bir möcüzəli Baku nağılı danış',
  ];

  return (
    <div className="bg-gradient-to-br from-crimson-900 to-crimson-950 border-2 border-amber-500/30 p-4 md:p-6 rounded-2xl shadow-xl space-y-4">
      <div className="flex items-center gap-3 pb-3 border-b border-amber-500/20">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-400 to-amber-600 flex items-center justify-center border border-amber-300">
          <span className="text-red-950 text-xl font-bold select-none">👴</span>
        </div>
        <div>
          <h4 className="font-serif text-lg text-amber-300 font-bold flex items-center gap-1.5 leading-none">
            Bakılı Çayçı Əmi <span className="text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded font-sans font-semibold">ONLAYN</span>
          </h4>
          <p className="font-sans text-[11px] text-stone-300 mt-1">
            "İçərişəhər xatirələri və nərd fəndlərinin əsl ağsaqqalı."
          </p>
        </div>
      </div>

      {/* Messages Canvas */}
      <div className="h-80 overflow-y-auto space-y-3.5 pr-1.5 scrollbar-none">
        {messages.map((m) => {
          const isAmi = m.sender === 'ami';
          return (
            <div
              key={m.id}
              className={`flex ${isAmi ? 'justify-start' : 'justify-end'} items-start gap-2.5`}
            >
              {isAmi && (
                <div className="w-6.5 h-6.5 rounded-full bg-amber-950 border border-amber-500/40 font-sans text-[11px] flex items-center justify-center">
                  👴
                </div>
              )}
              <div
                className={`max-w-[85%] p-3.5 rounded-xl text-xs md:text-sm leading-relaxed ${
                  isAmi
                    ? 'bg-amber-950/50 text-stone-100 border border-amber-500/10'
                    : 'bg-gradient-to-r from-amber-500 to-amber-600 text-red-950 font-medium border border-amber-400'
                }`}
              >
                {m.text}
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex justify-start items-center gap-2.5">
            <div className="w-6.5 h-6.5 rounded-full bg-amber-950 border border-amber-500/40 text-[11px] flex items-center justify-center animate-spin">
              ☕
            </div>
            <div className="bg-amber-950/20 text-stone-300 border border-amber-500/5 px-4 py-2.5 rounded-xl text-xs font-sans italic animate-pulse">
              Pürrəngi çayınız dəm alır, bir saniyə gözlə qadası...
            </div>
          </div>
        )}

        {errorStatus && (
          <div className="bg-red-950/60 border border-red-500/20 text-amber-200 p-3 rounded-xl flex items-center gap-2 text-xs font-sans">
            <AlertCircle className="w-4 h-4 text-amber-500" />
            <span>{errorStatus}</span>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Suggested Prompts */}
      <div className="space-y-1.5 border-t border-amber-500/10 pt-3">
        <span className="text-[10px] font-sans text-stone-400 block uppercase tracking-wider">Əmidən Sorun:</span>
        <div className="flex flex-wrap gap-1.5">
          {SUGGESTIONS.map((s, idx) => (
            <button
              key={idx}
              onClick={() => handleSuggestionClick(s)}
              disabled={isLoading}
              className="text-[10px] md:text-xs text-amber-400/90 hover:text-amber-100 bg-crimson-950/80 hover:bg-amber-950/30 border border-amber-500/25 px-2.5 py-1.5 rounded-full text-left transition-all duration-300 pointer-events-auto cursor-pointer"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Input */}
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Məsələn: Əmi, gümüş çaydan dərgahından danış..."
          disabled={isLoading}
          className="flex-1 px-4 py-2.5 bg-crimson-950 text-stone-200 border border-amber-500/30 rounded-xl font-sans text-xs md:text-sm focus:outline-none focus:border-amber-400"
        />
        <button
          type="submit"
          disabled={isLoading || !inputText.trim()}
          className={`px-4.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-red-950 border border-amber-400 transition-all cursor-pointer ${
            isLoading || !inputText.trim() ? 'opacity-50 cursor-not-allowed' : 'active:scale-95'
          }`}
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
