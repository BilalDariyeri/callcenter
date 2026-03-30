import React from 'react';
import { 
  Search, Filter, Calendar, ShoppingBag, 
  TrendingUp, Download, Eye, Tag
} from 'lucide-react';

const customers = [
  { id: 101, name: 'Alice Smith', segment: 'VIP', lastAppt: '2026-03-24', lifetimeValue: '$1,200', status: 'Active' },
  { id: 102, name: 'Bob Johnson', segment: 'Regular', lastAppt: '2026-03-15', lifetimeValue: '$450', status: 'Inactive' },
  { id: 103, name: 'Charlie Davis', segment: 'New', lastAppt: '2026-03-25', lifetimeValue: '$150', status: 'Active' },
  { id: 104, name: 'Diana King', segment: 'VIP', lastAppt: '2026-02-10', lifetimeValue: '$2,400', status: 'Active' },
  { id: 105, name: 'Edward Norton', segment: 'Churn Risk', lastAppt: '2025-11-05', lifetimeValue: '$800', status: 'Inactive' },
];

export default function CRMPage() {
  return (
    <div className="flex-1 p-6 flex flex-col gap-6 min-h-0 overflow-y-auto custom-scrollbar">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shrink-0">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">CRM & Upsell Management</h2>
          <p className="text-sm text-slate-400">View customer profiles and manage automated upsell campaigns</p>
        </div>
        <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-panel-border">
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>

      <div className="flex flex-col xl:flex-row gap-6">
        
        {/* Main Table Area */}
        <div className="flex-1 bg-panel border flex-shrink border-panel-border rounded-xl flex flex-col min-w-0 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-panel-border flex flex-col sm:flex-row gap-4 justify-between bg-slate-800/50">
            <div className="relative max-w-md flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search customers by name, ID, or phone..." 
                className="w-full bg-slate-900 border border-panel-border text-sm rounded-lg pl-9 pr-4 py-2 text-white placeholder:text-slate-500 focus:outline-none focus:border-accent-cyan transition-colors"
              />
            </div>
            <button className="flex items-center gap-2 bg-slate-900 border border-panel-border hover:bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap">
              <Filter className="w-4 h-4" /> Filter Segments
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-900/80 text-xs uppercase text-slate-400 border-b border-panel-border">
                <tr>
                  <th className="px-6 py-4 font-medium">Customer Info</th>
                  <th className="px-6 py-4 font-medium">Segment</th>
                  <th className="px-6 py-4 font-medium">Last Appointment</th>
                  <th className="px-6 py-4 font-medium">Lifetime Value</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-panel-border">
                {customers.map((customer) => (
                  <tr key={customer.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs text-white font-bold shrink-0">
                          {customer.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="font-semibold text-white">{customer.name}</div>
                          <div className="text-xs text-slate-500">ID: #{customer.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 flex items-center gap-1.5 rounded-full text-xs font-medium w-max border ${
                        customer.segment === 'VIP' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 
                        customer.segment === 'Churn Risk' ? 'bg-alert-red/10 text-alert-red border-alert-red/20' : 
                        'bg-slate-700 text-slate-300 border-slate-600'
                      }`}>
                        <Tag className="w-3 h-3" /> {customer.segment}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-mono text-xs">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-slate-500" /> {customer.lastAppt}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="flex items-center gap-1.5 font-mono">
                        <ShoppingBag className="w-3.5 h-3.5 text-slate-500" /> {customer.lifetimeValue}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${customer.status === 'Active' ? 'bg-green-500' : 'bg-slate-500'}`}></span>
                        {customer.status}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-accent-cyan-text hover:text-white transition-colors text-sm font-medium flex items-center justify-end gap-1 w-full">
                        <Eye className="w-4 h-4" /> View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="p-4 border-t border-panel-border bg-slate-800/30 flex items-center justify-between text-xs text-slate-400">
            <span>Showing 1 to 5 of 248 customers</span>
            <div className="flex gap-1">
              <button className="px-2 py-1 rounded bg-slate-800 border border-panel-border hover:bg-slate-700 text-white transition-colors">Prev</button>
              <button className="px-2 py-1 rounded bg-accent-cyan text-slate-900 border border-accent-cyan transition-colors font-medium">1</button>
              <button className="px-2 py-1 rounded bg-slate-800 border border-panel-border hover:bg-slate-700 text-white transition-colors">2</button>
              <button className="px-2 py-1 rounded bg-slate-800 border border-panel-border hover:bg-slate-700 text-white transition-colors">Next</button>
            </div>
          </div>
        </div>

        {/* Right Panel: Upsell Offers */}
        <div className="w-full xl:w-96 flex flex-col gap-6 shrink-0">
          <section className="bg-panel border border-panel-border rounded-xl p-5 flex flex-col shadow-sm">
            <h3 className="text-lg font-semibold mb-4 text-slate-300 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-accent-cyan-text" />
              Upsell Campaigns
            </h3>
            
            <p className="text-sm text-slate-400 mb-6">Trigger automated SMS/WhatsApp offers based on segments.</p>
            
            <div className="space-y-4">
              {/* Campaign 1 */}
              <div className="bg-slate-900 border border-panel-border rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-sm font-bold text-white">VIP Loyalty Discount</h4>
                  <span className="text-xs bg-accent-cyan/10 text-accent-cyan-text px-2 py-0.5 rounded border border-accent-cyan/20">Active</span>
                </div>
                <p className="text-xs text-slate-400 mb-4 line-clamp-2">
                  Offer a 20% discount on the next premium service booking for customers in the VIP segment.
                </p>
                <button className="w-full bg-slate-800 hover:bg-slate-700 border border-panel-border text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors">
                  Edit Campaign
                </button>
              </div>

              {/* Campaign 2 */}
              <div className="bg-slate-900 border border-panel-border rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-sm font-bold text-white">Win-back Offer</h4>
                  <span className="text-xs bg-slate-800 text-slate-400 px-2 py-0.5 rounded border border-slate-700">Draft</span>
                </div>
                <p className="text-xs text-slate-400 mb-4 line-clamp-2">
                  Target &quot;Churn Risk&quot; customers with a free consultation and limited-time offer.
                </p>
                <button className="w-full bg-accent-cyan hover:bg-accent-cyan-hover text-slate-900 px-3 py-2 rounded-lg text-sm font-bold transition-colors">
                  Trigger Campaign Now
                </button>
              </div>
              
              <button className="w-full mt-2 border border-dashed border-panel-border hover:border-slate-500 text-slate-400 hover:text-white bg-slate-900/50 hover:bg-slate-800 px-4 py-3 rounded-lg flex items-center justify-center gap-2 text-sm font-medium transition-colors">
                <TrendingUp className="w-4 h-4" /> Create New Offer
              </button>

            </div>
          </section>
        </div>

      </div>
    </div>
  );
}
