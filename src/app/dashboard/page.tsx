import React from 'react';
import { 
  Search, RefreshCw, Power, 
  Phone, Users, MapPin, Clock, FileText, AlertCircle, PhoneOff
} from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="flex-1 p-6 flex flex-col xl:flex-row gap-6 min-h-0">
      {/* Left Column: Dashboard Core */}
      <div className="flex-1 flex flex-col gap-6 min-w-0">
        
        {/* Live Call Management Panel (Stats) */}
        <section>
          <h2 className="text-lg font-semibold mb-3 text-slate-300">Live Call Management</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Stat Card 1 */}
            <div className="bg-panel rounded-xl border border-panel-border p-5 flex flex-col justify-between">
              <span className="text-sm font-medium text-slate-400">ACTIVE CALLS</span>
              <div className="mt-2 flex items-center gap-3">
                <span className="text-3xl font-bold text-white">24</span>
                <div className="flex items-center justify-center w-6 h-6 rounded-full bg-alert-red/20 text-alert-red animate-pulse">
                  <span className="w-2.5 h-2.5 rounded-full bg-alert-red"></span>
                </div>
              </div>
            </div>
            
            {/* Stat Card 2 */}
            <div className="bg-panel rounded-xl border border-panel-border p-5 flex flex-col justify-between">
              <span className="text-sm font-medium text-slate-400">TOTAL PARTICIPANTS</span>
              <div className="mt-2 flex items-center gap-3">
                <span className="text-3xl font-bold text-white">48</span>
                <Users className="w-5 h-5 text-accent-cyan-text" />
              </div>
            </div>
            
            {/* Stat Card 3 */}
            <div className="bg-panel rounded-xl border border-panel-border p-5 flex flex-col justify-between">
              <span className="text-sm font-medium text-slate-400">CUSTOMER INFO MATCHED</span>
              <div className="mt-2 flex items-center gap-3">
                <span className="text-3xl font-bold text-accent-cyan-text">92%</span>
              </div>
            </div>
          </div>
        </section>

        {/* Filter Bar */}
        <section className="bg-panel rounded-xl border border-panel-border p-4 flex flex-col md:flex-row gap-4 items-center justify-between shadow-sm">
          <div className="flex-1 flex items-center gap-3 w-full">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search room/customer/phone..." 
                className="w-full bg-slate-900 border border-panel-border text-sm rounded-lg pl-9 pr-4 py-2 text-white placeholder:text-slate-500 focus:outline-none focus:border-accent-cyan transition-colors"
              />
            </div>
            
            <select className="bg-slate-900 border border-panel-border text-sm rounded-lg px-3 py-2 text-white focus:outline-none focus:border-accent-cyan appearance-none min-w-[120px]">
              <option>All Stores</option>
              <option>Downtown Branch</option>
              <option>Mall Kiosk</option>
            </select>

            <select className="bg-slate-900 border border-panel-border text-sm rounded-lg px-3 py-2 text-white focus:outline-none focus:border-accent-cyan appearance-none min-w-[120px]">
              <option>All Statuses</option>
              <option>LIVE</option>
              <option>Ended</option>
            </select>
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <div className="relative">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-9 h-5 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-accent-cyan"></div>
              </div>
              <span className="text-sm font-medium text-slate-300">Auto refresh</span>
            </label>
            <button className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 border border-slate-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
              <RefreshCw className="w-4 h-4" />
              Refresh now
            </button>
          </div>
        </section>

        {/* Live Calls In Action List */}
        <section className="flex-1 min-h-0 flex flex-col">
          <h3 className="text-lg font-semibold mb-3 text-slate-300">Live Calls In Action</h3>
          <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
            
            {/* Call Card Example 1 */}
            <div className="bg-panel border border-panel-border rounded-xl p-4 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between hover:border-slate-600 transition-colors shadow-sm">
              <div className="flex items-center gap-4 w-full md:w-auto">
                <div className="bg-alert-red/10 border border-alert-red/20 text-alert-red px-2 py-1 rounded flex items-center gap-1.5 text-xs font-bold tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-alert-red animate-pulse"></span>
                  LIVE
                </div>
                <div>
                  <h4 className="font-semibold text-white flex items-center gap-2">
                    John Doe
                    <span className="text-xs bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full">VIP</span>
                  </h4>
                  <div className="text-sm text-slate-400 mt-1 flex items-center gap-4">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> Downtown Branch</span>
                    <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> +1 (555) 123-4567</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                <div className="flex items-center gap-4 text-sm text-slate-400">
                  <span className="flex items-center gap-1" title="Created At"><Clock className="w-4 h-4" /> 10:42 AM</span>
                  <span className="flex items-center gap-1" title="Participants"><Users className="w-4 h-4" /> 2</span>
                </div>
                <button className="bg-alert-red/10 hover:bg-alert-red text-alert-red hover:text-white border border-alert-red/50 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                  <PhoneOff className="w-4 h-4" />
                  Hang up
                </button>
              </div>
            </div>

            {/* Call Card Example 2 */}
            <div className="bg-panel border border-panel-border rounded-xl p-4 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between hover:border-slate-600 transition-colors shadow-sm">
              <div className="flex items-center gap-4 w-full md:w-auto">
                <div className="bg-alert-red/10 border border-alert-red/20 text-alert-red px-2 py-1 rounded flex items-center gap-1.5 text-xs font-bold tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-alert-red animate-pulse"></span>
                  LIVE
                </div>
                <div>
                  <h4 className="font-semibold text-white">Sarah Jenkins</h4>
                  <div className="text-sm text-slate-400 mt-1 flex items-center gap-4">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> Mall Kiosk</span>
                    <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> +1 (555) 987-6543</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                <div className="flex items-center gap-4 text-sm text-slate-400">
                  <span className="flex items-center gap-1" title="Created At"><Clock className="w-4 h-4" /> 10:45 AM</span>
                  <span className="flex items-center gap-1" title="Participants"><Users className="w-4 h-4" /> 3</span>
                </div>
                <button className="bg-alert-red/10 hover:bg-alert-red text-alert-red hover:text-white border border-alert-red/50 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                  <PhoneOff className="w-4 h-4" />
                  Hang up
                </button>
              </div>
            </div>

          </div>
        </section>

      </div>

      {/* Right Column: System Control Section */}
      <div className="w-full xl:w-96 flex flex-col gap-6 shrink-0">
        <section className="bg-panel border border-panel-border rounded-xl p-5 flex flex-col h-full shadow-sm">
          <h2 className="text-lg font-semibold mb-4 text-slate-300 flex items-center gap-2">
            <Power className="w-5 h-5 text-accent-cyan-text" />
            System Overview & Logs
          </h2>
          
          <div className="space-y-4 mb-6">
            {/* Dialer System Toggle */}
            <div className="bg-slate-900 border border-panel-border rounded-lg p-3 flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium text-white">Dialer System</h4>
                <p className="text-xs text-slate-400">SIP Trunk / Twilio Connection</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-cyan"></div>
              </label>
            </div>

            {/* LiveKit Agent Toggle */}
            <div className="bg-slate-900 border border-panel-border rounded-lg p-3 flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium text-white">LiveKit Agent</h4>
                <p className="text-xs text-slate-400">WebRTC Realtime AI Brain</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-cyan"></div>
              </label>
            </div>
          </div>

          {/* Error Logs Viewer */}
          <div className="flex-1 flex flex-col min-h-[300px]">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-alert-red" />
                Error Logs
              </h3>
              <div className="flex items-center gap-2 text-xs">
                <FileText className="w-3.5 h-3.5 text-slate-400" />
                <select className="bg-transparent text-slate-300 border-none outline-none cursor-pointer hover:text-white transition-colors">
                  <option className="bg-panel">dialer-errors.log</option>
                  <option className="bg-panel">ai-brain.log</option>
                  <option className="bg-panel">gateway-access.log</option>
                </select>
              </div>
            </div>
            
            <div className="bg-[#050810] rounded-lg border border-slate-700 p-3 font-mono text-xs flex-1 overflow-y-auto">
              <div className="text-slate-500 mb-1">[2026-03-25T16:00:17] <span className="text-accent-cyan-text">INFO</span>  Starting SIP Dialer Service...</div>
              <div className="text-slate-500 mb-1">[2026-03-25T16:00:19] <span className="text-accent-cyan-text">INFO</span>  LiveKit WebRTC Connected.</div>
              <div className="text-slate-500 mb-1">[2026-03-25T16:05:22] <span className="text-alert-red">ERROR</span> <span className="bg-alert-red/20 text-alert-red px-1 rounded">HATA SIP TELEFON CALMADI</span> Context: Room 1042</div>
              <div className="text-slate-500 mb-1">[2026-03-25T16:05:23] <span className="text-orange-400">WARN</span>  Retrying SIP connection (Attempt 1/3)...</div>
              <div className="text-slate-500 mb-1">[2026-03-25T16:05:28] <span className="text-orange-400">WARN</span>  Retrying SIP connection (Attempt 2/3)...</div>
              <div className="text-slate-500 mb-1">[2026-03-25T16:05:35] <span className="text-alert-red">ERROR</span> Connection timed out to Twilio Gateway.</div>
              {/* Scroll indicator for the mock terminal */}
              <div className="mt-4 animate-pulse w-2 h-4 bg-slate-500"></div>
            </div>
          </div>

        </section>
      </div>

      {/* Custom Scrollbar Styles */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #334155;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: #475569;
        }
      `}} />
    </div>
  );
}
