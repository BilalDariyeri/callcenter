import React from 'react';
import { 
  Search, MessageCircle, Smartphone, Send, MoreVertical, Paperclip, Bot
} from 'lucide-react';

const chatList = [
  { id: 1, name: 'Alice Smith', preview: 'Sure, I can confirm the appointment.', time: '10:42 AM', type: 'whatsapp', unread: 2 },
  { id: 2, name: 'Bob Johnson', preview: 'Do you have the blue variant in stock?', time: '09:15 AM', type: 'sms', unread: 0 },
  { id: 3, name: 'Charlie Davis', preview: 'Thanks for the update!', time: 'Yesterday', type: 'whatsapp', unread: 0 },
  { id: 4, name: 'Diana King', preview: 'I need to cancel my subscription', time: 'Yesterday', type: 'sms', unread: 0 },
  { id: 5, name: 'Edward Norton', preview: 'Great service, thank you.', time: 'Monday', type: 'whatsapp', unread: 0 },
];

export default function MessagesPage() {
  return (
    <div className="flex h-full p-6 gap-6 min-h-0">
      
      {/* Left Pane: Chat List */}
      <div className="w-80 bg-panel border flex-shrink-0 border-panel-border rounded-xl flex flex-col overflow-hidden shadow-sm">
        <div className="p-4 border-b border-panel-border shrink-0">
          <h2 className="text-lg font-semibold text-white mb-4">Inbox</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search conversations..." 
              className="w-full bg-slate-900 border border-panel-border text-sm rounded-lg pl-9 pr-4 py-2 text-white placeholder:text-slate-500 focus:outline-none focus:border-accent-cyan transition-colors"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {chatList.map((chat) => (
            <div 
              key={chat.id} 
              className={`p-4 border-b border-panel-border cursor-pointer transition-colors ${chat.id === 1 ? 'bg-slate-800 border-l-2 border-l-accent-cyan' : 'hover:bg-slate-800/50'}`}
            >
              <div className="flex justify-between items-start mb-1">
                <h4 className={`font-medium ${chat.unread > 0 ? 'text-white font-semibold' : 'text-slate-200'}`}>{chat.name}</h4>
                <span className="text-xs text-slate-500">{chat.time}</span>
              </div>
              <div className="flex items-center justify-between mt-2">
                <p className={`text-xs truncate max-w-[180px] ${chat.unread > 0 ? 'text-slate-300 font-medium' : 'text-slate-500'}`}>
                  {chat.preview}
                </p>
                <div className="flex items-center gap-2">
                  {chat.type === 'whatsapp' ? (
                    <MessageCircle className="w-3.5 h-3.5 text-green-500" />
                  ) : (
                    <Smartphone className="w-3.5 h-3.5 text-blue-400" />
                  )}
                  {chat.unread > 0 && (
                    <span className="w-4 h-4 rounded-full bg-accent-cyan text-slate-900 flex items-center justify-center text-[10px] font-bold">
                      {chat.unread}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Pane: Chat Detail View */}
      <div className="flex-1 bg-panel border flex-shrink border-panel-border rounded-xl flex flex-col min-w-0 shadow-sm">
        {/* Chat Header */}
        <div className="h-16 border-b border-panel-border px-6 flex items-center justify-between shrink-0 bg-slate-800/50">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold text-sm">
              AS
            </div>
            <div>
              <h2 className="text-sm font-semibold text-white">Alice Smith</h2>
              <div className="flex items-center gap-2 text-xs mt-0.5">
                <span className="flex items-center gap-1 bg-green-500/10 text-green-500 px-1.5 py-0.5 rounded border border-green-500/20">
                  <MessageCircle className="w-3 h-3" /> WhatsApp
                </span>
                <span className="text-slate-400">+1 (555) 302-9844</span>
              </div>
            </div>
          </div>
          <button className="text-slate-400 hover:text-white transition-colors p-2">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-slate-900/50">
          <div className="text-center">
            <span className="text-xs text-slate-500 bg-slate-800 px-3 py-1 rounded-full border border-slate-700 w-auto inline-block">Today</span>
          </div>
          
          {/* Incoming Customer Message */}
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-700 shrink-0 flex items-center justify-center text-xs text-white">AS</div>
            <div className="flex flex-col gap-1 max-w-[70%]">
              <div className="bg-slate-700 text-slate-200 p-3 rounded-2xl rounded-tl-none border border-slate-600 text-sm">
                Hi, I wanted to schedule an appointment for tomorrow.
              </div>
              <span className="text-[10px] text-slate-500 ml-1">10:40 AM</span>
            </div>
          </div>

          {/* Outgoing AI Chatbot Message */}
          <div className="flex items-start justify-end gap-3 flex-row-reverse">
            <div className="w-8 h-8 rounded-full bg-accent-cyan border-2 border-slate-900 shrink-0 flex items-center justify-center">
              <Bot className="w-4 h-4 text-slate-900" />
            </div>
            <div className="flex flex-col items-end gap-1 max-w-[70%]">
              <div className="bg-accent-cyan/10 text-accent-cyan-text p-3 rounded-2xl border border-accent-cyan/20 rounded-tr-none text-sm">
                Hello Alice! I&apos;d be happy to help. What time tomorrow works best for you? We have openings at 10 AM, 1 PM, and 4 PM.
              </div>
              <span className="text-[10px] text-slate-500 mr-1 flex flex-row items-center gap-1">
                <span>10:41 AM · AI Chatbot</span>
                <span className="text-accent-cyan-text leading-none mt-[1px]">✓✓</span>
              </span>
            </div>
          </div>

          {/* Incoming Customer Message */}
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-700 shrink-0 flex items-center justify-center text-xs text-white">AS</div>
            <div className="flex flex-col gap-1 max-w-[70%]">
              <div className="bg-slate-700 text-slate-200 p-3 rounded-2xl rounded-tl-none border border-slate-600 text-sm">
                1 PM works perfectly.
              </div>
              <div className="bg-slate-700 text-slate-200 p-3 mt-1 rounded-2xl rounded-tl-none border border-slate-600 text-sm">
                Sure, I can confirm the appointment.
              </div>
              <span className="text-[10px] text-slate-500 ml-1">10:42 AM</span>
            </div>
          </div>
          
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-panel-border bg-panel shrink-0">
          <div className="flex items-center gap-3 bg-slate-900 border border-panel-border p-2 rounded-xl focus-within:border-accent-cyan transition-colors">
            <button className="p-2 text-slate-400 hover:text-white transition-colors shrink-0">
              <Paperclip className="w-5 h-5" />
            </button>
            <input 
              type="text" 
              placeholder="Intervene in the AI conversation or type a message..." 
              className="flex-1 bg-transparent border-none focus:outline-none text-sm text-white placeholder:text-slate-500 min-w-0"
            />
            <button className="w-10 h-10 bg-accent-cyan hover:bg-accent-cyan-hover rounded-lg flex items-center justify-center text-slate-900 transition-colors shrink-0">
              <Send className="w-4 h-4" />
            </button>
          </div>
          <div className="mt-2 text-[10px] text-center text-slate-500 font-medium uppercase tracking-wider">
            <span className="text-alert-red mr-1">●</span> AI Agent is currently managing this conversation
          </div>
        </div>
      </div>
    </div>
  );
}
