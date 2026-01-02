import React from 'react';
import { Megaphone, Calendar, Users } from 'lucide-react';
const announcements = [{
  id: 1,
  title: 'Pool Maintenance Schedule',
  content: 'The pool will be closed for maintenance on June 15th from 9AM to 5PM.',
  audience: 'All Residents',
  date: 'May 20, 2023',
  author: 'Alex Morgan'
}, {
  id: 2,
  title: 'New Recycling Policy',
  content: 'Please review the updated recycling guidelines posted in the lobby.',
  audience: 'Sunset Heights',
  date: 'May 15, 2023',
  author: 'Alex Morgan'
}, {
  id: 3,
  title: 'Fire Alarm Testing',
  content: 'Routine fire alarm testing will occur on May 10th at 10AM.',
  audience: 'The Meridian',
  date: 'May 05, 2023',
  author: 'John Doe'
}];
export function Announcements() {
  return <div className="p-8 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-100 tracking-tight mb-2">
            Announcements
          </h1>
          <p className="text-slate-500">
            Broadcast updates to tenants and staff.
          </p>
        </div>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20">
          New Announcement
        </button>
      </div>

      <div className="space-y-4">
        {announcements.map(item => <div key={item.id} className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-colors">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400">
                  <Megaphone size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-slate-200">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-4 text-xs text-slate-500 mt-1">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} /> {item.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={12} /> {item.audience}
                    </span>
                  </div>
                </div>
              </div>
              <span className="text-xs font-medium text-slate-500 bg-slate-800 px-2 py-1 rounded">
                Posted by {item.author}
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed ml-13 pl-13">
              {item.content}
            </p>
          </div>)}
      </div>
    </div>;
}