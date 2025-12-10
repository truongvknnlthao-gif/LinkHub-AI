import React, { useState, useRef } from 'react';
import { AppState, LinkItem, ThemeType, UserProfile } from '../types';
import { THEMES } from '../constants';
import { Button } from './ui/Button';
import { generateCreativeBio, suggestLinkTitles } from '../services/geminiService';
import * as Icons from 'lucide-react';

interface EditorProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export const Editor: React.FC<EditorProps> = ({ state, setState }) => {
  const [activeTab, setActiveTab] = useState<'links' | 'appearance' | 'settings'>('links');
  const [isGeneratingBio, setIsGeneratingBio] = useState(false);
  const [isOptimizingLinks, setIsOptimizingLinks] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- Handlers ---

  const updateProfile = (field: keyof UserProfile, value: any) => {
    setState(prev => ({ ...prev, profile: { ...prev.profile, [field]: value } }));
  };

  const updateSocial = (network: string, value: string) => {
    setState(prev => ({
      ...prev,
      profile: {
        ...prev.profile,
        socials: { ...prev.profile.socials, [network]: value }
      }
    }));
  };

  const addLink = () => {
    const newLink: LinkItem = {
      id: Date.now().toString(),
      type: 'LINK',
      title: 'New Link',
      url: 'https://',
      isActive: true,
    };
    setState(prev => ({ ...prev, links: [newLink, ...prev.links] }));
  };

  const addHeader = () => {
    const newHeader: LinkItem = {
      id: Date.now().toString(),
      type: 'HEADER',
      title: 'New Section Header',
      isActive: true,
    };
    setState(prev => ({ ...prev, links: [newHeader, ...prev.links] }));
  };

  const updateLink = (id: string, field: keyof LinkItem, value: any) => {
    setState(prev => ({
      ...prev,
      links: prev.links.map(l => l.id === id ? { ...l, [field]: value } : l)
    }));
  };

  const deleteLink = (id: string) => {
    setState(prev => ({ ...prev, links: prev.links.filter(l => l.id !== id) }));
  };

  const moveLink = (index: number, direction: 'up' | 'down') => {
    setState(prev => {
      const newLinks = [...prev.links];
      if (direction === 'up' && index > 0) {
        [newLinks[index], newLinks[index - 1]] = [newLinks[index - 1], newLinks[index]];
      } else if (direction === 'down' && index < newLinks.length - 1) {
        [newLinks[index], newLinks[index + 1]] = [newLinks[index + 1], newLinks[index]];
      }
      return { ...prev, links: newLinks };
    });
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateProfile('avatarUrl', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleMagicBio = async () => {
    setIsGeneratingBio(true);
    try {
      const vibes = ["Professional", "Fun", "Mysterious", "Minimalist", "Aesthetic"];
      const randomVibe = vibes[Math.floor(Math.random() * vibes.length)];
      const newBio = await generateCreativeBio(state.profile, randomVibe);
      updateProfile('bio', newBio);
    } catch (e) {
      alert("AI is thinking too hard... try again later!");
    } finally {
      setIsGeneratingBio(false);
    }
  };

  const handleMagicLinks = async () => {
    setIsOptimizingLinks(true);
    try {
      const optimizedLinks = await suggestLinkTitles(state.links);
      setState(prev => ({ ...prev, links: optimizedLinks }));
    } catch (e) {
      alert("Couldn't optimize links right now.");
    } finally {
      setIsOptimizingLinks(false);
    }
  };

  const handleCustomBgUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
           setState(prev => ({...prev, customBgImage: reader.result as string, theme: ThemeType.CUSTOM }));
        };
        reader.readAsDataURL(file);
      }
  }

  // --- Render Functions ---

  const renderLinksTab = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Icons.UserCircle className="w-5 h-5 text-indigo-500" />
          Profile
        </h2>
        <div className="flex gap-6 items-start">
          <div className="shrink-0 flex flex-col gap-2">
            <div 
              className="w-24 h-24 rounded-full bg-slate-100 overflow-hidden border border-slate-200 cursor-pointer relative group"
              onClick={() => fileInputRef.current?.click()}
            >
              {state.profile.avatarUrl ? (
                <img src={state.profile.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <div className="flex items-center justify-center h-full text-slate-400"><Icons.Camera /></div>
              )}
              <div className="absolute inset-0 bg-black/40 hidden group-hover:flex items-center justify-center text-white text-xs">Change</div>
            </div>
            <input type="file" ref={fileInputRef} onChange={handleAvatarUpload} className="hidden" accept="image/*" />
            <Button variant="secondary" className="text-xs" onClick={() => updateProfile('avatarUrl', '')}>Remove</Button>
          </div>
          
          <div className="flex-1 space-y-3">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Username</label>
              <input 
                type="text" 
                value={state.profile.username}
                onChange={(e) => updateProfile('username', e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-medium text-slate-500">Bio</label>
                <button 
                  onClick={handleMagicBio} 
                  disabled={isGeneratingBio}
                  className="text-xs text-purple-600 font-medium flex items-center gap-1 hover:bg-purple-50 px-2 py-0.5 rounded transition-colors"
                >
                  {isGeneratingBio ? <Icons.Loader2 className="animate-spin w-3 h-3" /> : <Icons.Sparkles className="w-3 h-3" />}
                  Magic Bio
                </button>
              </div>
              <textarea 
                value={state.profile.bio}
                onChange={(e) => updateProfile('bio', e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg h-20 resize-none focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
           <div className="flex gap-2 w-full sm:w-auto">
             <Button onClick={addLink} className="flex-1">
               <Icons.Plus className="w-4 h-4" /> Add Link
             </Button>
             <Button onClick={addHeader} variant="secondary" className="flex-1">
               <Icons.Type className="w-4 h-4" /> Add Header
             </Button>
           </div>
            
            <Button variant="ghost" onClick={handleMagicLinks} disabled={isOptimizingLinks || state.links.length === 0} className="text-purple-600 hover:text-purple-700">
             {isOptimizingLinks ? <Icons.Loader2 className="animate-spin w-4 h-4 mr-2" /> : <Icons.Wand2 className="w-4 h-4 mr-2" />}
             Optimize Titles
            </Button>
        </div>

        <div className="space-y-3">
          {state.links.map((link, index) => (
            <div key={link.id} className={`bg-white p-4 rounded-xl border shadow-sm group hover:border-indigo-300 transition-colors ${link.type === 'HEADER' ? 'border-l-4 border-l-indigo-500 bg-slate-50' : 'border-slate-200'}`}>
              <div className="flex gap-4 items-start">
                 <div className="flex flex-col gap-1 pt-2 text-slate-400">
                    <button onClick={() => moveLink(index, 'up')} disabled={index === 0} className="hover:text-indigo-600 disabled:opacity-30"><Icons.ChevronUp size={16} /></button>
                    <button onClick={() => moveLink(index, 'down')} disabled={index === state.links.length - 1} className="hover:text-indigo-600 disabled:opacity-30"><Icons.ChevronDown size={16} /></button>
                 </div>
                 <div className="flex-1 space-y-3">
                    <div className="flex gap-2">
                        {link.type === 'HEADER' ? (
                          <input 
                              type="text" 
                              value={link.title}
                              onChange={(e) => updateLink(link.id, 'title', e.target.value)}
                              placeholder="Section Header (e.g. My Socials)"
                              className="font-bold w-full p-2 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-indigo-500 rounded-none transition-all outline-none text-slate-700"
                          />
                        ) : (
                          <input 
                              type="text" 
                              value={link.title}
                              onChange={(e) => updateLink(link.id, 'title', e.target.value)}
                              placeholder="Link Title"
                              className="font-semibold w-full p-2 bg-slate-50 border border-transparent hover:border-slate-300 focus:border-indigo-500 focus:bg-white rounded transition-all outline-none"
                          />
                        )}
                        
                        <div className="flex items-center">
                            <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" checked={link.isActive} onChange={(e) => updateLink(link.id, 'isActive', e.target.checked)} className="sr-only peer" />
                            <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                            </label>
                        </div>
                    </div>
                    
                    {link.type === 'LINK' && (
                      <div className="flex gap-2">
                        <div className="flex-1">
                          <input 
                              type="url" 
                              value={link.url}
                              onChange={(e) => updateLink(link.id, 'url', e.target.value)}
                              placeholder="https://example.com"
                              className="w-full text-sm p-2 text-slate-600 bg-slate-50 border border-transparent hover:border-slate-300 focus:border-indigo-500 focus:bg-white rounded transition-all outline-none"
                          />
                        </div>
                        <div className="w-1/3 min-w-[120px]">
                           <div className="relative">
                              <input 
                                  type="text" 
                                  value={link.thumbnailUrl || ''}
                                  onChange={(e) => updateLink(link.id, 'thumbnailUrl', e.target.value)}
                                  placeholder="Icon URL"
                                  className="w-full text-sm p-2 pl-8 text-slate-600 bg-slate-50 border border-transparent hover:border-slate-300 focus:border-indigo-500 focus:bg-white rounded transition-all outline-none"
                              />
                              <div className="absolute left-2 top-1/2 -translate-y-1/2">
                                {link.thumbnailUrl ? <img src={link.thumbnailUrl} className="w-4 h-4 rounded-full object-cover" alt="" /> : <Icons.Image size={14} className="text-slate-400" />}
                              </div>
                           </div>
                        </div>
                      </div>
                    )}
                 </div>
                 <button onClick={() => deleteLink(link.id)} className="text-slate-400 hover:text-red-500 pt-2 transition-colors">
                    <Icons.Trash2 size={18} />
                 </button>
              </div>
            </div>
          ))}
          
          {state.links.length === 0 && (
             <div className="text-center py-10 bg-white rounded-xl border border-dashed border-slate-300 text-slate-500">
                <Icons.Link className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>No links added. Click "Add Link" to start!</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderAppearanceTab = () => (
    <div className="space-y-8 animate-fade-in">
      <section>
        <h3 className="text-lg font-semibold mb-4">Themes</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {Object.values(THEMES).map((theme) => (
            <button
              key={theme.id}
              onClick={() => setState(prev => ({ ...prev, theme: theme.id }))}
              className={`
                relative h-32 rounded-lg border-2 overflow-hidden text-left p-3 transition-all flex flex-col justify-end
                ${state.theme === theme.id ? 'border-indigo-600 ring-2 ring-indigo-100' : 'border-slate-200 hover:border-indigo-300'}
              `}
            >
              {/* Preview of theme colors */}
              <div className={`absolute inset-0 ${theme.bgClass}`} style={theme.id === ThemeType.CUSTOM && state.customBgImage ? { backgroundImage: `url(${state.customBgImage})`, backgroundSize: 'cover' } : {}}>
                 <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-2">
                    <div className={`w-16 h-4 rounded ${theme.buttonClass} opacity-50`}></div>
                    <div className={`w-12 h-4 rounded ${theme.buttonClass} opacity-50`}></div>
                 </div>
              </div>
              <span className={`relative z-10 text-xs font-bold py-1 px-2 rounded backdrop-blur-md bg-white/80`}>
                {theme.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {state.theme === ThemeType.CUSTOM && (
        <section className="bg-white p-6 rounded-xl border border-slate-200">
            <h3 className="text-sm font-semibold mb-2">Custom Background Image</h3>
            <input type="file" accept="image/*" onChange={handleCustomBgUpload} className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" />
        </section>
      )}

      <section className="bg-white p-6 rounded-xl border border-slate-200">
        <h3 className="text-lg font-semibold mb-4">Social Icons</h3>
        <p className="text-sm text-slate-500 mb-4">Add your social media URLs to display icons on your profile.</p>
        <div className="grid gap-4">
            {['twitter', 'instagram', 'youtube', 'github', 'linkedin', 'email'].map((network) => (
                <div key={network} className="flex items-center gap-3">
                    <div className="w-8 flex justify-center text-slate-400 capitalize">
                       {network === 'email' ? <Icons.Mail size={18} /> : 
                        network === 'twitter' ? <Icons.Twitter size={18} /> :
                        network === 'instagram' ? <Icons.Instagram size={18} /> :
                        network === 'youtube' ? <Icons.Youtube size={18} /> :
                        network === 'github' ? <Icons.Github size={18} /> :
                        <Icons.Linkedin size={18} />
                       }
                    </div>
                    <input 
                        type={network === 'email' ? 'email' : 'url'}
                        placeholder={`${network} URL`}
                        value={(state.profile.socials as any)[network] || ''}
                        onChange={(e) => updateSocial(network, e.target.value)}
                        className="flex-1 p-2 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                </div>
            ))}
        </div>
      </section>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Top Nav */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shrink-0">
         <div className="flex items-center gap-2 font-display text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
            <Icons.Link2 className="text-indigo-600" />
            LinkHub AI
         </div>
         <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
            <button 
                onClick={() => setActiveTab('links')}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'links' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
                Links
            </button>
            <button 
                onClick={() => setActiveTab('appearance')}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'appearance' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
                Appearance
            </button>
         </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-2xl mx-auto">
            {activeTab === 'links' && renderLinksTab()}
            {activeTab === 'appearance' && renderAppearanceTab()}
        </div>
      </div>
    </div>
  );
};
