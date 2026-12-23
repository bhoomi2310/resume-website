import React from 'react';
import { Download, ExternalLink } from 'lucide-react';
import { profileData } from '../../data/profile';
import resumeThumb from '../../assets/icons/resume.webp';
import { mac } from '../UI/mac';

const Actions = () => (
  <>
    <a href={profileData.resumePdfUrl} target="_blank" rel="noopener noreferrer" className={mac.button}>
      <ExternalLink className="w-3.5 h-3.5" />
      Open
    </a>
    <a href={profileData.resumePdfUrl} download="Bhoomi_Gupta_Resume.pdf" className={mac.primary}>
      <Download className="w-3.5 h-3.5" />
      Download
    </a>
  </>
);

// Preview: thumbnail sidebar and the PDF itself
export const ResumeWindow: React.FC = () => (
  <div className={`h-full flex flex-col ${mac.window}`}>
    <div className={`h-12 flex-shrink-0 px-4 flex items-center justify-between gap-3 ${mac.toolbar}`}>
      <div className="min-w-0 leading-tight">
        <p className="text-[13px] font-semibold truncate">Bhoomi_Gupta_Resume.pdf</p>
        <p className={`text-[11px] ${mac.secondary}`}>Page 1 of 1</p>
      </div>
      <div className="flex gap-2 flex-shrink-0"><Actions /></div>
    </div>

    <div className="flex-1 min-h-0 flex">
      <aside aria-hidden="true" className={`hidden wmd:block w-[132px] flex-shrink-0 p-3 text-center ${mac.sidebar}`}>
        <div className="p-1 rounded-lg bg-[#0A6CFF]/25">
          <img src={resumeThumb} alt="" draggable={false} className="w-full" />
        </div>
        <p className="mt-1.5 text-[12px]">1</p>
      </aside>
      <div className="flex-1 min-w-0 bg-[#D9D9DC] dark:bg-[#161617]">
        <object
          data={`${profileData.resumePdfUrl}#toolbar=0&navpanes=0&view=FitH`}
          type="application/pdf"
          className="w-full h-full"
          aria-label="Bhoomi Gupta resume"
        >
          {/* Shown where the browser can't display PDFs inline, such as most phones */}
          <div className="h-full p-8 flex flex-col items-center justify-center gap-5 text-center">
            <img src={resumeThumb} alt="" className="w-52" />
            <p className={`text-[13px] max-w-[30ch] ${mac.secondary}`}>This browser can’t show the PDF here. Open or download it instead.</p>
            <div className="flex gap-2"><Actions /></div>
          </div>
        </object>
      </div>
    </div>
  </div>
);
