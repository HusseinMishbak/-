import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './ur/tokens.css';
import './index.css';
import VoicePicker from './ur/VoicePicker';
import { installVoiceGuard } from './ur/voiceGuard';
import { startActivityClock } from './ur/tracker';
import { installTheme } from './ur/themeSwitch';

// بعد نشر نسخة جديدة تختفي ملفات الأجزاء القديمة؛ نعيد تحميل الصفحة مرة واحدة بدل أن تتعطل.
window.addEventListener('vite:preloadError', (event) => {
  const last = Number(sessionStorage.getItem('ur-chunk-reload') || 0);
  if (Date.now() - last < 30000) return;
  sessionStorage.setItem('ur-chunk-reload', String(Date.now()));
  event.preventDefault();
  window.location.reload();
});

installTheme();
installVoiceGuard();
startActivityClock();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <VoicePicker />
  </StrictMode>
);
