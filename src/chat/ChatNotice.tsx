// Says in plain words what the chat needs right now, from AI Connect's connection state.

import type { ConnectionState } from '@tensorpass/aiconnect';
import { ConnectButton, useAiConnect } from '@tensorpass/aiconnect-react';

const NEEDS = 'connect an AI account through the AI Wallet extension or app, or sign in with OpenRouter';

function noticeText(state: ConnectionState): string {
  switch (state.status) {
    case 'checking':
      return 'Checking for an AI connection…';
    case 'noWallet':
      if (state.signInFailure) {
        return state.signInFailure.reason === 'declined'
          ? 'The sign-in was cancelled. You can try again.'
          : 'The sign-in did not finish. Please try again.';
      }
      if (state.free?.session) {
        return `You can try the chat now with a few free answers. After that, ${NEEDS}.`;
      }
      return `To use the chat, ${NEEDS}. The catalogue works without it.`;
    case 'disconnected':
      return 'To use the chat, connect your AI account. You approve this site in AI Wallet.';
    case 'connecting':
      return 'Waiting for you to approve this site in AI Wallet…';
    case 'signingIn':
      return 'Finish signing in in the window that opened.';
    case 'connected':
      return `The chat is ready. Answers come from your ${state.providerName} account.`;
    case 'error':
      if (state.reason === 'declined') {
        return 'You declined the connection. The catalogue still works, and you can try again.';
      }
      if (state.reason === 'closed') {
        return 'The approval window was closed before you answered. You can try again.';
      }
      return 'The connection to your AI was interrupted or failed. Please try again.';
  }
}

export function ChatNotice() {
  const { state } = useAiConnect();
  return (
    <aside className="notice" aria-label="AI chat status">
      <p role="status">{noticeText(state)}</p>
      {/* ConnectButton opens AI Connect's connect window and renders nothing once connected. */}
      {state.status === 'noWallet' || state.status === 'disconnected' || state.status === 'error'
        ? <ConnectButton />
        : null}
    </aside>
  );
}
