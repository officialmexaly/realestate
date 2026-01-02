import React from 'react';
import { Search, Edit, Star, MoreVertical } from 'lucide-react';
const messages = [{
  id: 1,
  sender: 'Sarah Chen',
  subject: 'Question about lease renewal',
  preview: 'Hi, I was wondering when I can expect the renewal...',
  time: '10:30 AM',
  unread: true
}, {
  id: 2,
  sender: 'Mike Ross',
  subject: 'Maintenance Request Follow-up',
  preview: 'Thanks for fixing the AC so quickly! Just wanted to...',
  time: 'Yesterday',
  unread: false
}, {
  id: 3,
  sender: 'John Doe',
  subject: 'Parking Spot Inquiry',
  preview: 'Is there any availability for an extra parking spot...',
  time: 'Yesterday',
  unread: false
}, {
  id: 4,
  sender: 'Jane Smith',
  subject: 'Noise Complaint',
  preview: 'I wanted to report loud music coming from unit 204...',
  time: 'May 12',
  unread: true
}, {
  id: 5,
  sender: 'Bob Wilson',
  subject: 'Rent Payment Confirmation',
  preview: 'Just sent the payment for June. Let me know if...',
  time: 'May 10',
  unread: false
}];
export function Messages() {
  return <div className="h-[calc(100vh-3.5rem)] flex bg-slate-950">
      {/* Sidebar List */}
      <div className="w-96 border-r border-slate-800 flex flex-col">
        <div className="p-4 border-b border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-slate-100">Inbox</h2>
            <button className="p-2 text-slate-400 hover:text-white bg-slate-800 rounded-lg transition-colors">
              <Edit size={18} />
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input type="text" placeholder="Search messages..." className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {messages.map(msg => <div key={msg.id} className={`p-4 border-b border-slate-800 hover:bg-slate-900 cursor-pointer transition-colors ${msg.unread ? 'bg-slate-900/50' : ''}`}>
              <div className="flex justify-between items-start mb-1">
                <span className={`font-medium ${msg.unread ? 'text-white' : 'text-slate-300'}`}>
                  {msg.sender}
                </span>
                <span className="text-xs text-slate-500">{msg.time}</span>
              </div>
              <div className={`text-sm mb-1 ${msg.unread ? 'text-slate-200 font-medium' : 'text-slate-400'}`}>
                {msg.subject}
              </div>
              <div className="text-xs text-slate-500 truncate">
                {msg.preview}
              </div>
            </div>)}
        </div>
      </div>

      {/* Message Content */}
      <div className="flex-1 flex flex-col bg-slate-900/30">
        <div className="flex-1 flex items-center justify-center text-slate-500">
          Select a message to read
        </div>
      </div>
    </div>;
}