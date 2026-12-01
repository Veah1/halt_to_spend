// =========================================================================
// ROOTED — FULL CLEAN SCRIPT.LOG.JS WITH LIVE GEMINI AI CHAT
// =========================================================================

const SUPABASE_URL = 'https://fcnnymmrfhfxyowidqzq.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_4rgB27hDgMt5Ezg_huJiyg_79oJ6Lu7';

const supabaseClient = window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
  : null;

// Global state for user profile
const state = {
  userProfile: { type: '3B', porosity: 'Medium' }
};

// AI fetch handler talking to your Supabase Edge Function
async function fetchAiResponse(prompt, userProfile) {
  const response = await fetch(`${SUPABASE_URL}/functions/v1/ai-chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      'apikey': SUPABASE_PUBLISHABLE_KEY
    },
    body: JSON.stringify({ prompt, userProfile })
  });

  if (!response.ok) {
    throw new Error('Network response was not ok');
  }

  const data = await response.json();
  return data.reply;
}

// Wire up the live chat interface when DOM loads
window.addEventListener('DOMContentLoaded', () => {
  const chatInput = document.querySelector('input[placeholder*="Ask any question"]') || document.getElementById('chatInput');
  const askButton = document.querySelector('#askBtn') || Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Ask') || b.querySelector('svg'));

  if (chatInput && askButton) {
    // Clone button to strip any conflicting legacy listeners
    const newAskButton = askButton.cloneNode(true);
    askButton.parentNode.replaceChild(newAskButton, askButton);

    const handleSend = async () => {
      const promptText = chatInput.value.trim();
      if (!promptText) return;

      const userProfile = state.userProfile;
      const chatContainer = document.querySelector('.space-y-4, .overflow-y-auto') || chatInput.closest('div');

      // Append user bubble
      const userBubble = document.createElement('div');
      userBubble.className = 'flex justify-end mb-3';
      userBubble.innerHTML = `<div class="bg-amber-900 text-white px-4 py-2 rounded-2xl max-w-xs text-sm">${promptText}</div>`;
      if (chatContainer) chatContainer.appendChild(userBubble);
      chatInput.value = '';

      // Append thinking bubble
      const aiBubble = document.createElement('div');
      aiBubble.className = 'flex justify-start mb-3';
      aiBubble.innerHTML = `<div class="bg-stone-100 text-stone-800 px-4 py-2 rounded-2xl max-w-xs text-sm">Thinking...</div>`;
      if (chatContainer) chatContainer.appendChild(aiBubble);
      if (chatContainer) chatContainer.scrollTop = chatContainer.scrollHeight;

      try {
        const reply = await fetchAiResponse(promptText, userProfile);
        aiBubble.querySelector('div').textContent = reply;
      } catch (err) {
        console.error("AI Error:", err);
        aiBubble.querySelector('div').textContent = "Sorry, I couldn't reach Rooted AI right now. Please try again!";
      }
      if (chatContainer) chatContainer.scrollTop = chatContainer.scrollHeight;
    };

    newAskButton.addEventListener('click', (e) => {
      e.preventDefault();
      handleSend();
    });

    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleSend();
      }
    });
  }
});
