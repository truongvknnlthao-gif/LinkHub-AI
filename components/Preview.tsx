import React, { useState } from 'react';
import { AppState, ThemeType } from '../types';
import { THEMES } from '../constants';
import * as Icons from 'lucide-react';

interface PreviewProps {
  state: AppState;
}

export const Preview: React.FC<PreviewProps> = ({ state }) => {
  const themeConfig = THEMES[state.theme];
  const [activeModal, setActiveModal] = useState<'share' | 'subscribe' | null>(null);
  
  // Handle custom background image if set
  const customStyle = state.theme === ThemeType.CUSTOM && state.customBgImage 
    ? { backgroundImage: `url(${state.customBgImage})` } 
    : {};

  const SocialIcon = ({ type, url }: { type: string, url?: string }) => {
    if (!url) return null;
    let IconComponent = Icons.Link;
    if (type === 'twitter') IconComponent = Icons.Twitter;
    if (type === 'instagram') IconComponent = Icons.Instagram;
    if (type === 'youtube') IconComponent = Icons.Youtube;
    if (type === 'github') IconComponent = Icons.Github;
    if (type === 'linkedin') IconComponent = Icons.Linkedin;
    if (type === 'email') IconComponent = Icons.Mail;

    return (
      <a 
        href={url} 
        target="_blank" 
        rel="noreferrer"
        className={`p-2 transition-transform hover:scale-110 opacity-80 hover:opacity-100 ${themeConfig.textClass}`}
      >
        <IconComponent size={24} />
      </a>
    );
  };

  const ShareModal = () => (
    <div className="absolute inset-0 z-50 bg-black/60 flex items-end sm:items-center justify-center animate-fade-in backdrop-blur-sm">
      <div className="bg-white w-full max-h-[90%] rounded-t-3xl sm:rounded-3xl p-6 flex flex-col gap-6 shadow-2xl animate-slide-up">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-xl text-slate-900">Share LinkHub</h3>
          <button 
            onClick={() => setActiveModal(null)}
            className="p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"
          >
            <Icons.X size={20} className="text-slate-600" />
          </button>
        </div>

        {/* Profile Card Preview */}
        <div className="bg-[#2d2825] p-6 rounded-2xl flex flex-col items-center text-center gap-3 relative overflow-hidden group cursor-pointer hover:scale-[1.02] transition-transform">
           <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/20">
              <img src={state.profile.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
           </div>
           <div className="text-white">
             <div className="font-bold text-lg">@{state.profile.username.replace('@', '')}</div>
             <div className="text-xs opacity-60 flex items-center justify-center gap-1">
               <Icons.Link2 size={12} /> linkhub.ai/{state.profile.username.replace('@', '')}
             </div>
           </div>
        </div>

        {/* Share Options */}
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide justify-between px-2">
           <ShareItem icon={<Icons.Copy size={24} />} label="Copy" color="bg-gray-200 text-slate-800" />
           <ShareItem icon={<Icons.Twitter size={24} />} label="X" color="bg-black text-white" />
           <ShareItem icon={<Icons.Facebook size={24} />} label="Facebook" color="bg-[#1877F2] text-white" />
           <ShareItem icon={<Icons.MessageCircle size={24} />} label="WhatsApp" color="bg-[#25D366] text-white" />
           <ShareItem icon={<Icons.Linkedin size={24} />} label="LinkedIn" color="bg-[#0A66C2] text-white" />
        </div>

        {/* Footer CTA */}
        <div className="bg-slate-50 rounded-xl p-4 flex flex-col gap-3">
          <div className="text-sm font-semibold text-slate-800">Join {state.profile.username} on LinkHub</div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Get your own free LinkHub. Join millions of creators using LinkHub for their link in bio.
          </p>
          <div className="flex gap-3 mt-1">
             <button className="flex-1 bg-slate-900 text-white text-sm font-bold py-2.5 rounded-full hover:bg-black transition-colors">
               Sign up free
             </button>
             <button className="flex-1 bg-white border border-slate-300 text-slate-700 text-sm font-bold py-2.5 rounded-full hover:bg-slate-50 transition-colors">
               Find out more
             </button>
          </div>
        </div>
      </div>
    </div>
  );

  const ShareItem = ({ icon, label, color }: { icon: React.ReactNode, label: string, color: string }) => (
    <div className="flex flex-col items-center gap-2 shrink-0 w-16 cursor-pointer group">
      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${color} shadow-sm group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <span className="text-[10px] font-medium text-slate-600">{label}</span>
    </div>
  );

  const SubscribeModal = () => (
    <div className="absolute inset-0 z-50 bg-black/40 flex items-center justify-center animate-fade-in">
       <div className="w-full h-full bg-[#d9f023] sm:rounded-[3rem] p-6 flex flex-col relative overflow-hidden">
          {/* Close Button */}
          <button 
            onClick={() => setActiveModal(null)}
            className="absolute top-6 right-6 p-2 hover:bg-black/10 rounded-full transition-colors z-20"
          >
            <Icons.X size={24} className="text-slate-900" />
          </button>

          {/* Content */}
          <div className="flex-1 flex flex-col justify-center max-w-[320px] mx-auto z-10">
             <div className="mb-6">
               <Icons.Sparkle size={48} className="text-slate-900 fill-current" />
             </div>
             
             <h2 className="text-4xl font-black text-slate-900 leading-[1.1] mb-4 tracking-tight">
               Join the only link in bio trusted by 70M+ creators.
             </h2>
             
             <p className="text-slate-800 font-medium mb-8 leading-relaxed">
               One link to share everything you create, curate and sell across IG, TikTok and more.
             </p>

             <div className="bg-white p-2 rounded-lg shadow-lg flex items-center gap-2 mb-4">
                <span className="text-slate-400 font-medium pl-2 select-none">linkhub.ai/</span>
                <input 
                  type="text" 
                  placeholder="yourname" 
                  className="flex-1 outline-none text-slate-900 font-semibold placeholder:font-normal bg-transparent"
                />
             </div>

             <button className="w-full bg-slate-900 text-white font-bold py-3.5 rounded-full hover:bg-black transition-transform hover:scale-[1.02] active:scale-[0.98] shadow-xl">
               Claim your LinkHub
             </button>

             <div className="mt-8 space-y-2">
                <a href="#" className="block text-sm font-semibold underline decoration-2 underline-offset-2 hover:opacity-70">Explore more LinkHubs</a>
                <a href="#" className="block text-sm font-semibold underline decoration-2 underline-offset-2 hover:opacity-70">Learn more about LinkHub</a>
             </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -right-20 bottom-0 w-64 h-96 opacity-50 sm:opacity-100 pointer-events-none">
             {/* Abstract representation of the phone image in screenshot */}
             <div className="w-full h-full bg-orange-400 rounded-tl-3xl rotate-[-12deg] translate-y-20 shadow-2xl border-4 border-black/5"></div>
          </div>
       </div>
    </div>
  );

  return (
    <div className="h-full w-full flex items-center justify-center p-4 lg:p-8 bg-slate-200">
      <div className="relative w-full max-w-[375px] h-[750px] border-[8px] border-slate-800 rounded-[3rem] shadow-2xl overflow-hidden bg-white shrink-0 selection:bg-indigo-500/30">
        
        {/* Modals */}
        {activeModal === 'share' && <ShareModal />}
        {activeModal === 'subscribe' && <SubscribeModal />}

        {/* Phone Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-xl z-50"></div>

        {/* Screen Content */}
        <div 
          className={`w-full h-full overflow-y-auto px-4 py-12 ${themeConfig.bgClass} ${themeConfig.fontFamily} scrollbar-hide`}
          style={customStyle}
        >
          {/* Top Bar Actions */}
          <div className="flex justify-between items-center mb-4 px-2 relative z-10">
             <button 
               onClick={() => setActiveModal('subscribe')}
               className={`p-2 rounded-full bg-white/50 hover:bg-white/80 transition-colors backdrop-blur-sm shadow-sm ${themeConfig.textClass}`}
             >
                <Icons.Sparkle size={18} fill="currentColor" />
             </button>
             <button 
               onClick={() => setActiveModal('share')}
               className={`p-2 rounded-full bg-white/50 hover:bg-white/80 transition-colors backdrop-blur-sm shadow-sm ${themeConfig.textClass}`}
             >
                <Icons.Share size={18} />
             </button>
          </div>

          {/* Profile Section */}
          <div className="flex flex-col items-center text-center space-y-3 mb-8 relative z-10 animate-fade-in">
            <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white shadow-md">
               {state.profile.avatarUrl ? (
                 <img src={state.profile.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
               ) : (
                 <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
                   <Icons.User size={32} />
                 </div>
               )}
            </div>
            
            <div className={`${themeConfig.textClass} px-4`}>
              <h1 className="text-lg font-bold tracking-tight flex items-center justify-center gap-1">
                {state.profile.username}
                <span className="text-blue-500"><Icons.BadgeCheck size={16} fill="currentColor" className="text-white bg-blue-500 rounded-full" /></span>
              </h1>
              <p className="mt-2 text-xs font-medium leading-relaxed opacity-90 whitespace-pre-wrap max-w-[280px] mx-auto">
                {state.profile.bio}
              </p>
            </div>

            <div className="flex gap-3 justify-center flex-wrap pt-2">
              {Object.entries(state.profile.socials).map(([key, url]) => {
                  if(!url) return null;
                  return <SocialIcon key={key} type={key} url={url} />;
              })}
            </div>
          </div>

          {/* Links Section */}
          <div className="space-y-3 relative z-10 pb-24">
            {state.links.filter(l => l.isActive).map((link, idx) => {
              if (link.type === 'HEADER') {
                return (
                  <div 
                    key={link.id} 
                    className={`text-center py-4 text-xs font-bold uppercase tracking-wider opacity-80 ${themeConfig.textClass} animate-fade-in`}
                  >
                    {link.title}
                  </div>
                );
              }

              return (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`
                    group relative flex items-center w-full px-1 min-h-[56px] cursor-pointer
                    ${themeConfig.buttonClass}
                    ${themeConfig.buttonTextClass}
                    animate-slide-up
                  `}
                  style={{ animationDelay: `${idx * 50}ms` }}
                >
                  <div className="absolute left-1.5 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center shrink-0">
                     {link.thumbnailUrl ? (
                       <img src={link.thumbnailUrl} alt="" className="w-full h-full object-contain rounded-md" />
                     ) : null}
                  </div>

                  <div className="flex-1 text-center px-12 line-clamp-2 leading-tight">
                    {link.title}
                  </div>

                  <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-30 group-hover:opacity-60">
                    <Icons.MoreHorizontal size={16} />
                  </div>
                </a>
              );
            })}
            
            {state.links.length === 0 && (
              <div className={`text-center py-8 opacity-60 text-sm ${themeConfig.textClass}`}>
                Add links to see them here.
              </div>
            )}
          </div>

          {/* Footer Branding (Linktree style) */}
          <div className="absolute bottom-6 left-0 right-0 flex justify-center z-20">
             <button 
               onClick={() => setActiveModal('subscribe')}
               className="bg-white/90 backdrop-blur shadow-sm border border-slate-100 px-5 py-2.5 rounded-full flex items-center gap-2 cursor-pointer hover:bg-white transition-all hover:scale-105 active:scale-95"
             >
                <span className="text-xs font-bold text-slate-800">
                    Join {state.profile.username.replace('@', '')} on LinkHub
                </span>
             </button>
          </div>

        </div>
      </div>
    </div>
  );
};
