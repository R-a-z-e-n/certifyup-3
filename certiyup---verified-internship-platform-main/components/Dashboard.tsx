
import React, { useState } from 'react';
import { Logo } from './Logo';
import { MOCK_INTERNSHIPS } from '../constants';
import { UserProfile, Application, Assignment, Internship } from '../types';

interface DashboardProps {
  onLogout: () => void;
  onBackToHome: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  profile: UserProfile;
  apps: Application[];
  tasks: Assignment[];
  onApply: (internship: Internship) => void;
  onSubmitTask: (taskId: string) => void;
  onUpdateProfile: (profile: UserProfile) => void;
}

type DashboardTab = 'home' | 'applications' | 'view-resume' | 'edit-resume' | 'assignments' | 'settings';

export const StudentDashboard: React.FC<DashboardProps> = ({ 
  onLogout, onBackToHome, isDarkMode, toggleDarkMode, profile, apps, tasks, onApply, onSubmitTask, onUpdateProfile 
}) => {
  const [activeTab, setActiveTab] = useState<DashboardTab>('home');
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedAppDetail, setSelectedAppDetail] = useState<Application | null>(null);
  const [submittingAssignment, setSubmittingAssignment] = useState<Assignment | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'reviewed': return 'bg-sky-100 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400';
      case 'interviewing': return 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400';
      case 'hired': return 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400';
      case 'submitted': return 'bg-emerald-50 text-emerald-500';
      default: return 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400';
    }
  };

  const renderHome = () => (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm">
        <div>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">Dashboard Home 👋</h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium">Explore curated internships and track matches.</p>
        </div>
        <div className="flex items-center gap-6">
           <div className="text-right">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">User Rating</span>
              <span className="text-sm font-black text-emerald-600">{profile.rating} / 5.0 ⭐</span>
           </div>
           <button onClick={() => setShowNotifications(!showNotifications)} className="w-14 h-14 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-2xl relative">
              🔔
              <span className="absolute top-3 right-3 w-3 h-3 bg-red-500 border-2 border-white dark:border-slate-900 rounded-full animate-pulse"></span>
            </button>
        </div>
      </header>

      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_INTERNSHIPS.map(i => (
          <div key={i.id} className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 hover:border-[#00a859] hover:shadow-2xl transition-all group flex flex-col">
            <div className="flex justify-between mb-6">
              <div className="w-14 h-14 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center font-black text-2xl text-[#00a859]">{i.company[0]}</div>
              <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${i.verified ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}>
                {i.verified ? 'Verified' : 'Member'}
              </span>
            </div>
            <h4 className="text-xl font-black text-slate-900 dark:text-white mb-1">{i.title}</h4>
            <p className="text-sm font-bold text-slate-500 mb-6">{i.company}</p>
            <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-50 dark:border-slate-800">
               <span className="text-xs font-black text-slate-400">{i.stipend}</span>
               <button 
                onClick={() => onApply(i)}
                className="px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-[#00a859] hover:text-white transition-all active:scale-95"
               >
                 {apps.some(a => a.internshipId === i.id) ? 'Applied ✓' : 'Apply Now'}
               </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );

  const renderApplications = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">My Applications</h2>
      <div className="space-y-4">
        {apps.map(app => (
          <div key={app.id} className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between group hover:border-sky-500 transition-all gap-6">
            <div className="flex gap-6 items-center">
              <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-3xl">🏢</div>
              <div>
                <h4 className="text-xl font-black text-slate-900 dark:text-white">{app.internshipTitle}</h4>
                <p className="text-sm font-bold text-slate-400">{app.companyName} • Applied on {app.appliedDate}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest ${getStatusColor(app.status)}`}>
                {app.status}
              </span>
              <button 
                onClick={() => setSelectedAppDetail(app)}
                className="px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl font-black text-[10px] uppercase hover:bg-sky-500 hover:text-white transition-all"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAssignments = () => (
    <div className="space-y-8 animate-in fade-in">
       <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">Assignments Hub</h2>
       {tasks.map(ass => (
         <div key={ass.id} className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:border-amber-500 transition-all">
            <div className="flex justify-between items-start mb-6">
               <div>
                  <h4 className="text-2xl font-black text-slate-900 dark:text-white">{ass.title}</h4>
                  <p className="text-sm font-bold text-slate-400">Company: {ass.senderName}</p>
               </div>
               <span className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase ${getStatusColor(ass.status)}`}>
                 {ass.status}
               </span>
            </div>
            <p className="text-slate-600 dark:text-slate-400 font-medium mb-8 leading-relaxed italic">"{ass.description}"</p>
            <div className="flex items-center justify-between pt-8 border-t border-slate-50 dark:border-slate-800">
               <span className="text-[10px] font-black text-red-400 uppercase tracking-widest">Deadline: {ass.dueDate}</span>
               {ass.status !== 'submitted' && (
                 <button 
                  onClick={() => setSubmittingAssignment(ass)}
                  className="px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all"
                 >
                   Submit Task
                 </button>
               )}
            </div>
         </div>
       ))}
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      {selectedAppDetail && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6 bg-slate-900/80 backdrop-blur-md">
           <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[3rem] p-12 border border-slate-100 shadow-2xl relative">
              <button onClick={() => setSelectedAppDetail(null)} className="absolute top-8 right-8 text-2xl text-slate-400">✕</button>
              <h3 className="text-3xl font-black mb-6">{selectedAppDetail.internshipTitle}</h3>
              <div className="space-y-6">
                <section>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Company</label>
                  <p className="font-bold text-slate-800 dark:text-slate-200">{selectedAppDetail.companyName}</p>
                </section>
                <section>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Current Status</label>
                  <span className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest ${getStatusColor(selectedAppDetail.status)}`}>
                    {selectedAppDetail.status}
                  </span>
                </section>
                <p className="text-sm font-medium text-slate-500">Your application is currently active. The recruitment team at {selectedAppDetail.companyName} will contact you if your profile meets their requirements.</p>
              </div>
              <button onClick={() => setSelectedAppDetail(null)} className="w-full mt-10 py-4 bg-slate-900 text-white rounded-2xl font-black uppercase text-xs">Close</button>
           </div>
        </div>
      )}

      {submittingAssignment && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6 bg-slate-900/80 backdrop-blur-md">
           <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[3rem] p-12 border border-slate-100 shadow-2xl">
              <h3 className="text-2xl font-black mb-8">Submit Assignment</h3>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Submission Response</label>
                  <textarea rows={4} className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none font-bold" placeholder="Paste your link or response..." />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <button onClick={() => setSubmittingAssignment(null)} className="py-4 bg-slate-50 text-slate-400 rounded-2xl font-black uppercase text-[10px]">Cancel</button>
                  <button onClick={() => { onSubmitTask(submittingAssignment.id); setSubmittingAssignment(null); }} className="py-4 bg-[#00a859] text-white rounded-2xl font-black uppercase text-[10px]">Confirm Submission</button>
                </div>
              </div>
           </div>
        </div>
      )}

      <aside className="w-24 md:w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col py-8 px-4">
        <div className="mb-12 flex flex-col items-center cursor-pointer" onClick={onBackToHome}>
          <Logo className="md:flex hidden" />
          <div className="w-12 h-12 bg-[#00a859] rounded-2xl md:hidden flex items-center justify-center text-2xl shadow-lg text-white mb-2">🎓</div>
          <button onClick={onBackToHome} className="mt-4 px-6 py-2 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all hidden md:block border border-emerald-100 dark:border-emerald-900">
            Back to Home
          </button>
        </div>
        
        <nav className="flex-grow space-y-3">
          {[
            { id: 'home', label: 'Home Feed', icon: '🏠' },
            { id: 'applications', label: 'My Applications', icon: '💼' },
            { id: 'view-resume', label: 'My Resume', icon: '👤' },
            { id: 'edit-resume', label: 'Edit Resume', icon: '✏️' },
            { id: 'assignments', label: 'Assignments', icon: '📝' },
            { id: 'settings', label: 'Settings', icon: '⚙️' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as DashboardTab)}
              className={`w-full flex items-center justify-center md:justify-start gap-4 p-5 rounded-[1.8rem] font-black transition-all ${
                activeTab === tab.id 
                  ? "bg-[#00a859] text-white shadow-xl shadow-emerald-900/20 scale-[1.02]" 
                  : "text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800"
              }`}
            >
              <span className="text-2xl">{tab.icon}</span>
              <span className="hidden md:block text-[10px] uppercase tracking-widest">{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto space-y-4 pt-10 border-t border-slate-50 dark:border-slate-800">
           <button onClick={onLogout} className="w-full p-5 rounded-2xl font-black text-slate-400 hover:text-red-600 flex items-center justify-center md:justify-start gap-4 group transition-colors">
              <span className="text-2xl group-hover:rotate-12 transition-transform">🚪</span>
              <span className="hidden md:block text-[10px] uppercase tracking-widest">Logout</span>
           </button>
        </div>
      </aside>

      <main className="flex-grow overflow-y-auto p-8 md:p-16">
        <div className="max-w-6xl mx-auto">
          {activeTab === 'home' && renderHome()}
          {activeTab === 'applications' && renderApplications()}
          {activeTab === 'assignments' && renderAssignments()}
          {activeTab === 'view-resume' && (
             <div className="animate-in fade-in duration-500">
               <h2 className="text-4xl font-black mb-10 tracking-tighter">Professional Resume</h2>
               <div className="bg-white dark:bg-slate-900 p-12 rounded-[3.5rem] border border-slate-100 dark:border-slate-800 shadow-xl">
                  <div className="flex items-center gap-8 mb-12">
                     <div className="w-32 h-32 bg-emerald-500 rounded-[2.5rem] flex items-center justify-center text-5xl text-white shadow-2xl">👤</div>
                     <div>
                       <h3 className="text-3xl font-black text-slate-900 dark:text-white">{profile.firstName} {profile.lastNameInitial}</h3>
                       <p className="text-emerald-600 font-bold uppercase tracking-widest text-xs">{profile.education.institution}</p>
                       <div className="mt-4 flex flex-wrap gap-2">
                          {profile.skills.map(s => <span key={s} className="px-3 py-1 bg-slate-50 dark:bg-slate-800 rounded-lg text-[10px] font-black uppercase text-slate-400">{s}</span>)}
                       </div>
                     </div>
                  </div>
                  <div className="prose dark:prose-invert max-w-none">
                    <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest mb-4">Bio</h4>
                    <p className="text-lg font-medium leading-relaxed italic text-slate-700 dark:text-slate-300">"{profile.bio}"</p>
                  </div>
               </div>
             </div>
          )}
          {activeTab === 'edit-resume' && (
            <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 p-12 rounded-[3.5rem] border border-slate-100 dark:border-slate-800 shadow-xl">
               <h3 className="text-3xl font-black mb-10 text-slate-900 dark:text-white">Profile Customization</h3>
               <div className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">First Name</label>
                        <input className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none font-bold" defaultValue={profile.firstName} />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">University</label>
                        <input className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none font-bold" defaultValue={profile.education.institution} />
                     </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Professional Statement</label>
                     <textarea rows={4} className="w-full p-6 rounded-[2rem] bg-slate-50 dark:bg-slate-800 border-none font-bold" defaultValue={profile.bio} />
                  </div>
                  <button onClick={() => onUpdateProfile(profile)} className="w-full py-5 bg-[#00a859] text-white rounded-2xl font-black uppercase shadow-xl transition-all">Save Profile Changes</button>
               </div>
            </div>
          )}
          {activeTab === 'settings' && (
            <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 p-12 rounded-[3.5rem] border border-slate-100 dark:border-slate-800 shadow-xl">
               <h3 className="text-3xl font-black mb-8 text-slate-900 dark:text-white">System Settings</h3>
               <button onClick={toggleDarkMode} className="w-full flex items-center justify-between p-8 bg-slate-50 dark:bg-slate-800 rounded-[2rem] hover:bg-slate-100 dark:hover:bg-slate-700 transition-all">
                  <div className="text-left">
                    <p className="font-black text-slate-900 dark:text-white text-lg">Visual Preference</p>
                    <p className="text-sm text-slate-400 font-medium">Toggle between Light and Dark interface themes.</p>
                  </div>
                  <span className="text-5xl">{isDarkMode ? '🌞' : '🌙'}</span>
               </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
