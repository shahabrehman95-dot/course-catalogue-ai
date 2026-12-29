import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AiConnect } from '@tensorpass/aiconnect';
import { AiConnectProvider } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';
import { App } from './App.tsx';
import './styles.css';

// One client for the whole page. The site key is optional and public; without it there are no free answers and no
// TensorPass sign-in, and the SDK logs a warning.
const client = new AiConnect({ siteKey: import.meta.env.VITE_TENSORPASS_SITE_KEY || undefined });

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AiConnectProvider client={client} locale="en">
      <App />
    </AiConnectProvider>
  </StrictMode>,
);
