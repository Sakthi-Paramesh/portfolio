import { PERSONAL } from './data';

export const RESUME_FILENAME = 'Sakthi_Paramesh_B_Resume.pdf';

/** Trigger an immediate browser download of the resume PDF. */
export function triggerResumeDownload() {
  const link = document.createElement('a');
  link.href = PERSONAL.resumeUrl;
  link.download = RESUME_FILENAME;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
