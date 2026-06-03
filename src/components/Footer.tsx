import React from "react";
import { HelpCircle, Mail, PhoneCall, Shield, Globe } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-gray-350 pt-16 pb-12 mt-auto border-t border-slate-800 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Info Column */}
        <div className="space-y-4">
          <div className="flex items-center space-x-1.5">
            <span className="text-xl font-black text-[#fe8402] tracking-tighter">
              EVANGADI<span className="text-white">NETWORKS</span>
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
            Evangadi Networks is dedicated to enabling aspiring developers to succeed through comprehensive education, dedicated support, and community engagement. Our programming Q&A platform allows remote collaboration for all active students.
          </p>
          <div className="flex items-center space-x-4 pt-2">
            <a
              href="https://www.evangadi.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-slate-800 hover:bg-[#fe8402] text-slate-400 hover:text-white transition duration-150"
              title="Official Site"
            >
              <Globe size={14} />
            </a>
          </div>
        </div>

        {/* Useful Links Column */}
        <div>
          <h4 className="text-[#fe8402] text-xs font-bold uppercase tracking-widest mb-4">
            Useful Links
          </h4>
          <ul className="space-y-3 text-xs">
            <li>
              <a
                href=""
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white hover:underline transition flex items-center space-x-2 text-slate-400"
              >
                <HelpCircle size={13} className="text-[#fe8402]" />
                <span>How it works</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.evangadi.com/terms/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white hover:underline transition flex items-center space-x-2 text-slate-400"
              >
                <Shield size={13} className="text-[#fe8402]" />
                <span>Terms of Service</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.evangadi.com/privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white hover:underline transition flex items-center space-x-2 text-slate-400"
              >
                <Shield size={13} className="text-[#fe8402]" />
                <span>Privacy Policy</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Contact info Column */}
        <div>
          <h4 className="text-[#fe8402] text-xs font-bold uppercase tracking-widest mb-4">
            Contact Info
          </h4>
          <ul className="space-y-4 text-xs">
            <li className="flex items-start space-x-3">
              <Mail size={15} className="text-[#fe8402] mt-0.5 shrink-0" />
              <div>
                <p className="text-slate-400 font-mono text-[10px] font-bold uppercase tracking-wider">Student Support Email</p>
                <a href="mailto:support@evangadi.com" className="text-white hover:underline uppercase text-[10px] tracking-wider font-bold">
                  support@evangadi.com
                </a>
              </div>
            </li>
            <li className="flex items-start space-x-3">
              <PhoneCall size={15} className="text-[#fe8402] mt-0.5 shrink-0" />
              <div>
                <p className="text-slate-400 font-mono text-[10px] font-bold uppercase tracking-wider">Class Assistance Line</p>
                <p className="text-white font-mono font-bold">+1-800-EVANGADI</p>
              </div>
            </li>
          </ul>
        </div>

      </div> 

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-850 text-center">
        <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">
          &copy; 2026 EVANGADI NETWORKS PLATFORM • ALL RIGHTS RESERVED
        </p>
      </div>
    </footer>
  );
};
