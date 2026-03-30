import React from 'react';
import { 
  Calendar as CalendarIcon, Bot, Save, Globe, 
  MessageSquare, ShieldCheck, Zap
} from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="flex-1 p-6 flex flex-col gap-6 min-h-0 overflow-y-auto custom-scrollbar">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shrink-0">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Tenant & AI Configuration</h2>
          <p className="text-sm text-slate-400">Manage integrations, AI persona, and behavior rules.</p>
        </div>
        <button className="flex items-center gap-2 bg-accent-cyan hover:bg-accent-cyan-hover text-slate-900 px-4 py-2 rounded-lg text-sm font-bold transition-colors shadow-sm">
          <Save className="w-4 h-4" /> Save Changes
        </button>
      </div>

      <div className="flex flex-col xl:flex-row gap-6">
        
        {/* Left Column: Integrations */}
        <div className="w-full xl:w-1/3 flex flex-col gap-6 shrink-0">
          
          {/* Calendar Sync Panel */}
          <section className="bg-panel border border-panel-border rounded-xl p-5 flex flex-col shadow-sm">
            <h3 className="text-lg font-semibold mb-2 text-white flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-accent-cyan-text" />
              Google Calendar Sync
            </h3>
            <p className="text-sm text-slate-400 mb-6">
              Connect your Google Workspace. The AI Agent will read your availability and book appointments directly into your business calendar.
            </p>
            
            <div className="bg-slate-900 border border-slate-700 rounded-lg p-4 flex flex-col items-center justify-center text-center gap-4 py-8">
              <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center shadow-inner">
                <CalendarIcon className="w-8 h-8 text-slate-500" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-300">Not Connected</h4>
                <p className="text-xs text-slate-500 mt-1">Calendar requires authorization</p>
              </div>
              <button className="w-full max-w-[200px] mt-2 bg-white hover:bg-slate-100 text-slate-900 px-4 py-2.5 rounded-lg text-sm font-bold transition-colors flex items-center justify-center gap-2">
                <Globe className="w-4 h-4 text-blue-500" /> Connect Calendar
              </button>
            </div>
          </section>

          {/* Business Info snippet */}
          <section className="bg-panel border border-panel-border rounded-xl p-5 flex flex-col shadow-sm">
            <h3 className="text-lg font-semibold mb-4 text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-accent-cyan-text" />
              Store Information
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Business Name</label>
                <input 
                  type="text" 
                  defaultValue="Callcenter Demo Corp"
                  className="w-full bg-slate-900 border border-panel-border text-sm rounded-lg px-3 py-2 text-white focus:outline-none focus:border-accent-cyan transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Timezone</label>
                <select className="w-full bg-slate-900 border border-panel-border text-sm rounded-lg px-3 py-2 text-white focus:outline-none focus:border-accent-cyan appearance-none transition-colors">
                  <option>UTC -05:00 (Eastern Time)</option>
                  <option>UTC -08:00 (Pacific Time)</option>
                  <option>UTC +01:00 (Central European)</option>
                </select>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: AI Prompts */}
        <div className="flex-1 flex flex-col gap-6 min-w-0">
          <section className="bg-panel border border-panel-border rounded-xl p-5 flex flex-col shadow-sm h-full">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <Bot className="w-5 h-5 text-accent-cyan-text" />
                Dynamic AI Prompts
              </h3>
              <span className="flex items-center gap-1.5 text-xs font-medium bg-green-500/10 text-green-500 border border-green-500/20 px-2 py-1 rounded">
                <Zap className="w-3 h-3" /> LiveKit Agent Active
              </span>
            </div>
            
            <p className="text-sm text-slate-400 mb-6">
              Configure how your voice and chat agents behave, sound, and respond to customers.
            </p>

            <div className="space-y-5 flex-1 flex flex-col">
              
              {/* Persona Setup */}
              <div className="flex flex-col">
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-300 mb-2">
                  <MessageSquare className="w-4 h-4 text-slate-500" /> AI Persona & System Prompt
                </label>
                <p className="text-xs text-slate-500 mb-2">Define the agent&apos;s personality, tone, and core identity.</p>
                <textarea 
                  rows={4}
                  defaultValue="You are 'Alex', an empathetic, highly professional, and efficient customer service representative for Callcenter Demo Corp. You speak clearly, concisely, and use a friendly tone. Never break character. Your primary objective is to assist customers and book appointments."
                  className="w-full bg-slate-900 border border-panel-border text-sm rounded-lg p-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-accent-cyan transition-colors resize-none custom-scrollbar"
                />
              </div>

              {/* Business Rules */}
              <div className="flex flex-col flex-1 min-h-[150px]">
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-300 mb-2">
                  <ShieldCheck className="w-4 h-4 text-slate-500" /> Business Rules & Specific Instructions
                </label>
                <p className="text-xs text-slate-500 mb-2">Detailed instructions on handling objections, pricing, and specific flows.</p>
                <textarea 
                  defaultValue={`1. If a customer asks for a discount, you can offer a maximum of 10% off their first service.\n2. Always verify the customer's phone number before booking an appointment.\n3. If the customer is angry or upset, apologize immediately and offer to escalate to a human manager.\n4. Do not offer refunds under any circumstances; instead, offer store credit.\n5. If asked about operating hours, state we are open Monday to Friday, 9 AM to 6 PM EST.`}
                  className="w-full flex-1 bg-slate-900 border border-panel-border text-sm rounded-lg p-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-accent-cyan transition-colors resize-none custom-scrollbar"
                />
              </div>

            </div>
          </section>
        </div>

      </div>
    </div>
  );
}
