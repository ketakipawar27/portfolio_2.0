
import React, { useState } from 'react';

interface AdminDashboardProps {
  content: any;
  onUpdate: (newContent: any) => void;
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ content, onUpdate, onClose }) => {
  const [activeTab, setActiveTab] = useState('projects');
  const [localContent, setLocalContent] = useState(content);

  const handleSave = () => {
    onUpdate(localContent);
    alert('Content updated successfully!');
  };

  const updateField = (section: string, value: any) => {
    setLocalContent({ ...localContent, [section]: value });
  };

  const TabButton = ({ id, label }: { id: string, label: string }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
        activeTab === id ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="fixed inset-0 z-[1000] bg-slate-900 text-slate-200 flex flex-col font-sans">
      <header className="h-16 border-b border-slate-800 flex items-center justify-between px-8 shrink-0 bg-slate-900/50 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <span className="text-xl font-bold tracking-tight text-white">Command <span className="text-slate-500 font-normal">Center</span></span>
          <div className="h-4 w-px bg-slate-700" />
          <nav className="flex gap-2">
            <TabButton id="projects" label="Projects" />
            <TabButton id="experience" label="Experience" />
            <TabButton id="resume" label="Resumes" />
            <TabButton id="skills" label="Skills" />
          </nav>
        </div>
        <div className="flex gap-4">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-white">Exit View</button>
          <button onClick={handleSave} className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-md text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all">Save Changes</button>
        </div>
      </header>

      <main className="flex-grow overflow-y-auto p-8 max-w-5xl mx-auto w-full">
        {activeTab === 'projects' && (
          <div className="space-y-8">
            <div className="flex justify-between items-end">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">Projects</h2>
                <p className="text-slate-400 text-sm">Manage your showcased engineering projects.</p>
              </div>
            </div>
            {localContent.projects.map((project: any, idx: number) => (
              <div key={idx} className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Title</label>
                    <input
                      type="text"
                      value={project.title}
                      onChange={(e) => {
                        const newProjects = [...localContent.projects];
                        newProjects[idx].title = e.target.value;
                        updateField('projects', newProjects);
                      }}
                      className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Category</label>
                    <input
                      type="text"
                      value={project.category}
                      onChange={(e) => {
                        const newProjects = [...localContent.projects];
                        newProjects[idx].category = e.target.value;
                        updateField('projects', newProjects);
                      }}
                      className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Description</label>
                  <textarea
                    rows={3}
                    value={project.description}
                    onChange={(e) => {
                      const newProjects = [...localContent.projects];
                      newProjects[idx].description = e.target.value;
                      updateField('projects', newProjects);
                    }}
                    className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'experience' && (
           <div className="space-y-8">
             <h2 className="text-2xl font-bold text-white">Experience</h2>
             {localContent.experience.map((exp: any, idx: number) => (
               <div key={idx} className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 space-y-4">
                 <div className="grid grid-cols-2 gap-4">
                   <div>
                     <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Role</label>
                     <input
                       type="text"
                       value={exp.role}
                       onChange={(e) => {
                         const newExp = [...localContent.experience];
                         newExp[idx].role = e.target.value;
                         updateField('experience', newExp);
                       }}
                       className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                     />
                   </div>
                   <div>
                     <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Company</label>
                     <input
                       type="text"
                       value={exp.company}
                       onChange={(e) => {
                         const newExp = [...localContent.experience];
                         newExp[idx].company = e.target.value;
                         updateField('experience', newExp);
                       }}
                       className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                     />
                   </div>
                 </div>
               </div>
             ))}
           </div>
        )}

        {activeTab === 'resume' && (
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-white">Resumes</h2>
            {localContent.resumes.map((resume: any, idx: number) => (
              <div key={idx} className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Label</label>
                  <input
                    type="text"
                    value={resume.title}
                    onChange={(e) => {
                      const newResumes = [...localContent.resumes];
                      newResumes[idx].title = e.target.value;
                      updateField('resumes', newResumes);
                    }}
                    className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Link</label>
                  <input
                    type="text"
                    value={resume.link}
                    onChange={(e) => {
                      const newResumes = [...localContent.resumes];
                      newResumes[idx].link = e.target.value;
                      updateField('resumes', newResumes);
                    }}
                    className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-white">Skills</h2>
            {localContent.skills.map((group: any, idx: number) => (
              <div key={idx} className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 space-y-4">
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">{group.category}</label>
                <textarea
                  rows={2}
                  value={group.skills.join(', ')}
                  onChange={(e) => {
                    const newSkills = [...localContent.skills];
                    newSkills[idx].skills = e.target.value.split(',').map(s => s.trim());
                    updateField('skills', newSkills);
                  }}
                  className="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="Comma separated values"
                />
              </div>
            ))}
          </div>
        )}
      </main>

      <footer className="h-12 border-t border-slate-800 px-8 flex items-center justify-between text-[10px] text-slate-500 uppercase tracking-widest bg-slate-900/50">
        <span>Command Center v1.1</span>
        <span>Changes persisted to localStorage</span>
      </footer>
    </div>
  );
};
