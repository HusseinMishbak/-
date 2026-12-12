import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './ur/tokens.css';
import './index.css';
import VoicePicker from './ur/VoicePicker';
import { installVoiceGuard } from './ur/voiceGuard';
import { startActivityClock } from './ur/tracker';
import { installTheme } from './ur/themeSwitch';

installTheme();
installVoiceGuard();
startActivityClock();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <VoicePicker />
  </StrictMode>
);
