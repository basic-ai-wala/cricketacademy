import React from 'react';

const messages = [
  { id: 1, parentName: "Anjali Sharma", studentName: "Rahul", preview: "Hi Coach, will Rahul be playing in the next match?", time: "10:30 AM", unread: true },
  { id: 2, parentName: "Vikram Singh", studentName: "Aryan", preview: "Thanks for the detailed performance report.", time: "Yesterday", unread: false },
  { id: 3, parentName: "Priya Desai", studentName: "Karan", preview: "He is down with a fever and won't attend practice.", time: "Mon", unread: false },
];

export default function CoachCommunicationPage() {
  return (
    <div className="min-h-screen bg-surface-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto h-[calc(100vh-4rem)] bg-white rounded-3xl shadow-lg border border-surface-200 overflow-hidden flex flex-col md:flex-row">
        
        {/* Sidebar (Contacts) */}
        <div className="w-full md:w-1/3 border-r border-surface-200 flex flex-col h-full bg-surface-50/50">
          <div className="p-6 border-b border-surface-200 bg-white">
            <h2 className="text-2xl font-bold text-surface-900">Messages</h2>
            <div className="mt-4 relative">
              <input 
                type="text" 
                placeholder="Search parents or students..." 
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-surface-300 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm"
              />
              <svg className="w-5 h-5 text-surface-400 absolute left-3 top-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`p-4 border-b border-surface-100 cursor-pointer hover:bg-white transition-colors ${msg.unread ? 'bg-brand-50/50' : ''}`}
              >
                <div className="flex justify-between items-start mb-1">
                  <h3 className={`font-bold ${msg.unread ? 'text-surface-900' : 'text-surface-800'}`}>
                    {msg.parentName}
                  </h3>
                  <span className={`text-xs ${msg.unread ? 'text-brand-600 font-bold' : 'text-surface-500'}`}>
                    {msg.time}
                  </span>
                </div>
                <p className="text-xs text-surface-500 mb-2">Parent of: <span className="font-medium text-surface-700">{msg.studentName}</span></p>
                <p className={`text-sm truncate ${msg.unread ? 'text-surface-800 font-medium' : 'text-surface-600'}`}>
                  {msg.preview}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col h-full bg-white">
          {/* Chat Header */}
          <div className="p-6 border-b border-surface-200 flex justify-between items-center bg-white">
            <div>
              <h2 className="text-xl font-bold text-surface-900">Anjali Sharma</h2>
              <p className="text-sm text-surface-500 mt-1">Parent of Rahul (U-16 Batch)</p>
            </div>
            <button className="p-2 text-surface-400 hover:text-brand-600 rounded-full hover:bg-brand-50 transition-colors">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-surface-50/30">
            {/* Received Message */}
            <div className="flex justify-start">
              <div className="bg-white border border-surface-200 rounded-2xl rounded-tl-sm p-4 max-w-md shadow-sm">
                <p className="text-surface-800 text-sm">
                  Hi Coach, will Rahul be playing in the next match against the state team? We need to plan our weekend accordingly.
                </p>
                <span className="text-[10px] text-surface-400 mt-2 block text-right">10:30 AM</span>
              </div>
            </div>
            
            {/* Sent Message Placeholder */}
            <div className="flex justify-end">
              <div className="bg-brand-600 text-white rounded-2xl rounded-tr-sm p-4 max-w-md shadow-md">
                <p className="text-sm">
                  Hi Anjali, yes, Rahul is in the playing XI. The match starts at 9:00 AM on Saturday. Please ensure he is at the ground by 8:00 AM.
                </p>
                <span className="text-[10px] text-brand-200 mt-2 block text-right">10:45 AM</span>
              </div>
            </div>
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-surface-200">
            <div className="flex items-center gap-3 bg-surface-100 p-2 rounded-2xl border border-surface-200 focus-within:ring-2 focus-within:ring-brand-500 focus-within:border-transparent transition-all">
              <button className="p-2 text-surface-500 hover:text-brand-600 transition-colors">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                </svg>
              </button>
              <input 
                type="text" 
                placeholder="Type your message..." 
                className="flex-1 bg-transparent border-none focus:outline-none text-surface-900 placeholder-surface-500 text-sm"
              />
              <button className="bg-brand-500 hover:bg-brand-600 text-white p-2.5 rounded-xl transition-colors shadow-sm">
                <svg className="w-5 h-5 transform rotate-90" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
