export type VoiceIntentType =
  | 'CREATE_EVENT'
  | 'SET_BUDGET'
  | 'SET_GUESTS'
  | 'SET_THEME'
  | 'SET_EVENT_TYPE'
  | 'ADD_ITEM'
  | 'REMOVE_ITEM'
  | 'INCREASE_QTY'
  | 'DECREASE_QTY'
  | 'OPTIMIZE_BUDGET'
  | 'SHOW_TOTAL'
  | 'FINALIZE'
  | 'RESET'
  | 'UNKNOWN';

export interface ParsedVoiceCommand {
  type: VoiceIntentType;
  rawText: string;
  payload?: {
    eventType?: string;
    guests?: number;
    budget?: number;
    theme?: string;
    itemName?: string;
    quantity?: number;
  };
  feedbackMessage: string;
}

// Check Web Speech API support
export const isSpeechRecognitionSupported = (): boolean => {
  return typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);
};

export const parseVoiceCommand = (text: string): ParsedVoiceCommand => {
  const clean = text.toLowerCase().trim();

  // 1. Optimize budget / Make cheaper
  if (
    clean.includes('cheaper') ||
    clean.includes('optimize') ||
    clean.includes('reduce cost') ||
    clean.includes('cut cost') ||
    clean.includes('save money')
  ) {
    return {
      type: 'OPTIMIZE_BUDGET',
      rawText: text,
      feedbackMessage: 'Optimizing your shopping list for the best budget efficiency.'
    };
  }

  // 2. Finalize / Checkout
  if (clean.includes('finalize') || clean.includes('checkout') || clean.includes('finish') || clean.includes('ready to order')) {
    return {
      type: 'FINALIZE',
      rawText: text,
      feedbackMessage: 'Opening your final shopping plan for review.'
    };
  }

  // 3. Show Total / Budget
  if (clean.includes('show total') || clean.includes('what is the total') || clean.includes('how much') || clean.includes('my total')) {
    return {
      type: 'SHOW_TOTAL',
      rawText: text,
      feedbackMessage: 'Showing your current shopping total and budget summary.'
    };
  }

  // 4. Set Budget: "Set budget to 10000", "Set the budget to 10000 rupees", "budget 5000"
  const budgetMatch = clean.match(/(?:set\s+(?:the\s+)?budget\s+to|budget\s+is|budget)\s+(?:₹|rs\.?|rupees)?\s*(\d[\d,]*)/i);
  if (budgetMatch) {
    const amount = parseInt(budgetMatch[1].replace(/,/g, ''), 10);
    if (!isNaN(amount) && amount > 0) {
      return {
        type: 'SET_BUDGET',
        rawText: text,
        payload: { budget: amount },
        feedbackMessage: `Budget updated to ₹${amount.toLocaleString('en-IN')}.`
      };
    }
  }

  // 5. Add / Increase quantity of specific item: "Add 10 more plates", "Add 5 cups", "Add plates"
  const addQtyMatch = clean.match(/add\s+(\d+)\s*(?:more\s+)?([a-z\s]+)/i);
  if (addQtyMatch) {
    const qty = parseInt(addQtyMatch[1], 10);
    const itemTarget = addQtyMatch[2].trim();
    return {
      type: 'INCREASE_QTY',
      rawText: text,
      payload: { quantity: qty, itemName: itemTarget },
      feedbackMessage: `Adding ${qty} ${itemTarget} to your list.`
    };
  }

  // 6. Add item general: "Add balloons", "Add cake sparklers"
  if (clean.startsWith('add ') || clean.startsWith('include ')) {
    const itemTarget = clean.replace(/^(add|include)\s+/i, '').trim();
    return {
      type: 'ADD_ITEM',
      rawText: text,
      payload: { itemName: itemTarget, quantity: 1 },
      feedbackMessage: `Looking for "${itemTarget}" to add to your plan.`
    };
  }

  // 7. Remove item: "Remove the balloons", "Delete cups", "Remove plates"
  if (clean.startsWith('remove ') || clean.startsWith('delete ') || clean.includes('remove the ') || clean.includes('delete the ')) {
    const itemTarget = clean.replace(/^(remove\s+(?:the\s+)?|delete\s+(?:the\s+)?)/i, '').trim();
    return {
      type: 'REMOVE_ITEM',
      rawText: text,
      payload: { itemName: itemTarget },
      feedbackMessage: `Removing "${itemTarget}" from your shopping list.`
    };
  }

  // 8. Create event / Set guests: "Create a birthday party for 20 guests", "Plan corporate event for 50 guests"
  const eventGuestsMatch = clean.match(/(?:create|plan|set up)\s+(?:a\s+)?([a-z\s]+)\s+(?:for|with)\s+(\d+)\s+guests?/i);
  if (eventGuestsMatch) {
    const eventName = eventGuestsMatch[1].trim();
    const guests = parseInt(eventGuestsMatch[2], 10);
    return {
      type: 'CREATE_EVENT',
      rawText: text,
      payload: { eventType: eventName, guests },
      feedbackMessage: `Setting up ${eventName} for ${guests} guests.`
    };
  }

  // 9. Set Guests: "Set guests to 30", "25 guests", "Number of guests 50"
  const guestsOnlyMatch = clean.match(/(?:guests?\s+to|guests?\s+count|guests?|for)\s+(\d+)\s*(?:guests?|people|attendees)?/i);
  if (guestsOnlyMatch) {
    const count = parseInt(guestsOnlyMatch[1], 10);
    if (!isNaN(count) && count > 0) {
      return {
        type: 'SET_GUESTS',
        rawText: text,
        payload: { guests: count },
        feedbackMessage: `Guest count updated to ${count}.`
      };
    }
  }

  // 10. Set Theme: "Make the theme tropical", "Change theme to superhero", "Set theme to garden"
  const themeMatch = clean.match(/(?:theme\s+(?:to|is)|make\s+the\s+theme)\s+([a-z\s]+)/i);
  if (themeMatch) {
    const themeName = themeMatch[1].replace(/\bparty\b|\bevent\b/g, '').trim();
    return {
      type: 'SET_THEME',
      rawText: text,
      payload: { theme: themeName },
      feedbackMessage: `Theme updated to "${themeName}".`
    };
  }

  // 11. Reset / Start Over
  if (clean.includes('start over') || clean.includes('reset') || clean.includes('new party') || clean.includes('new event')) {
    return {
      type: 'RESET',
      rawText: text,
      feedbackMessage: 'Resetting event plan.'
    };
  }

  return {
    type: 'UNKNOWN',
    rawText: text,
    feedbackMessage: `I heard: "${text}". Try commands like "Add 10 plates", "Set budget to 15000", or "Make it cheaper".`
  };
};

export class SpeechRecognitionService {
  private recognition: any = null;
  private isListening = false;

  constructor(
    private onResult: (transcript: string) => void,
    private onError: (error: string) => void,
    private onStatusChange: (status: 'ready' | 'listening' | 'processing' | 'completed' | 'error') => void
  ) {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = true;
        this.recognition.lang = 'en-US';

        this.recognition.onstart = () => {
          this.isListening = true;
          this.onStatusChange('listening');
        };

        this.recognition.onresult = (event: any) => {
          let transcript = '';
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            transcript += event.results[i][0].transcript;
          }
          this.onResult(transcript);
        };

        this.recognition.onerror = (event: any) => {
          this.isListening = false;
          this.onStatusChange('error');
          this.onError(event.error || 'Speech recognition encountered an error.');
        };

        this.recognition.onend = () => {
          if (this.isListening) {
            this.isListening = false;
            this.onStatusChange('completed');
          }
        };
      }
    }
  }

  public start() {
    if (!this.recognition) {
      this.onError('Speech Recognition is not supported on this browser. Please use the command bar.');
      this.onStatusChange('error');
      return;
    }
    try {
      this.recognition.start();
    } catch (e: any) {
      console.warn('Recognition start exception:', e);
    }
  }

  public stop() {
    if (this.recognition && this.isListening) {
      this.recognition.stop();
      this.isListening = false;
      this.onStatusChange('ready');
    }
  }
}

export const speakText = (text: string, enabled: boolean = true) => {
  if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const cleanText = text.replace(/[•\n]/g, ' ').replace(/[₹]/g, ' rupees ').slice(0, 200);
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.05;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  } catch (e) {
    console.warn('TTS error:', e);
  }
};

