import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import {
  isSpeechRecognitionSupported,
  SpeechRecognitionService,
  speakText
} from '../services/voiceService';
import {
  Mic,
  MicOff,
  X,
  Sparkles,
  Volume2,
  VolumeX,
  AlertCircle,
  CheckCircle2,
  Terminal,
  Send,
  Zap
} from 'lucide-react';

const SAMPLE_VOICE_COMMANDS = [
  "Create a birthday party for 20 guests",
  "Set the budget to 10000 rupees",
  "Make the theme tropical",
  "Add 10 more plates",
  "Remove the balloons",
  "Make the shopping list cheaper",
  "Show my total",
  "Finalize my shopping list"
];

export const VoiceControl: React.FC = () => {
  const { isVoiceModalOpen, setIsVoiceModalOpen, executeVoiceCommand, showToast } = useApp();

  const [status, setStatus] = useState<'ready' | 'listening' | 'processing' | 'completed' | 'error'>('ready');
  const [transcript, setTranscript] = useState<string>('');
  const [feedback, setFeedback] = useState<string>('');
  const [manualInput, setManualInput] = useState<string>('');
  const [isSupported, setIsSupported] = useState<boolean>(true);
  const [isTtsEnabled, setIsTtsEnabled] = useState<boolean>(true);

  const speechServiceRef = useRef<SpeechRecognitionService | null>(null);

  useEffect(() => {
    const supported = isSpeechRecognitionSupported();
    setIsSupported(supported);

    if (supported) {
      speechServiceRef.current = new SpeechRecognitionService(
        (trans) => {
          setTranscript(trans);
        },
        (err) => {
          setStatus('error');
          setFeedback(err);
        },
        (st) => {
          setStatus(st);
          if (st === 'completed') {
            // Process final transcript
            handleProcessVoice(transcript);
          }
        }
      );
    }

    return () => {
      speechServiceRef.current?.stop();
    };
  }, []);

  const startListening = () => {
    setTranscript('');
    setFeedback('');
    setStatus('listening');
    if (speechServiceRef.current) {
      speechServiceRef.current.start();
    } else {
      setStatus('error');
      setFeedback('Speech recognition is not supported in this browser. Use the simulation box below.');
    }
  };

  const stopListening = () => {
    if (speechServiceRef.current) {
      speechServiceRef.current.stop();
    }
    if (transcript) {
      handleProcessVoice(transcript);
    } else {
      setStatus('ready');
    }
  };

  const handleProcessVoice = (text: string) => {
    if (!text.trim()) {
      setStatus('ready');
      return;
    }
    setStatus('processing');
    const resultMsg = executeVoiceCommand(text);
    setFeedback(resultMsg);
    setStatus('completed');
    showToast(resultMsg, 'info');
    speakText(resultMsg, isTtsEnabled);
  };

  const handleManualCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualInput.trim()) return;
    setTranscript(manualInput);
    handleProcessVoice(manualInput.trim());
    setManualInput('');
  };

  const handleSampleClick = (cmd: string) => {
    setTranscript(cmd);
    handleProcessVoice(cmd);
  };

  if (!isVoiceModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 overflow-hidden relative">
        
        {/* Header Action Buttons */}
        <div className="absolute top-5 right-5 flex items-center gap-1.5">
          <button
            onClick={() => setIsTtsEnabled(!isTtsEnabled)}
            className={`p-1.5 rounded-xl transition-colors ${
              isTtsEnabled
                ? 'text-indigo-600 bg-indigo-50 hover:bg-indigo-100'
                : 'text-slate-400 hover:bg-slate-100'
            }`}
            title={isTtsEnabled ? 'Voice Responses Enabled' : 'Voice Responses Muted'}
            aria-label="Toggle Voice Response Speech"
          >
            {isTtsEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>

          <button
            onClick={() => {
              speechServiceRef.current?.stop();
              setIsVoiceModalOpen(false);
            }}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-xl hover:bg-slate-100 transition-colors"
            aria-label="Close voice modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Title */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-extrabold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Hands-Free Voice Assistant
          </div>
          <h3 className="text-xl font-extrabold text-slate-900">
            CymbalMart Voice Control
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Speak natural party planning commands or trigger smart shopping actions.
          </p>
        </div>

        {/* Animated Microphone Area */}
        <div className="flex flex-col items-center justify-center py-6">
          <div className="relative">
            {status === 'listening' && (
              <>
                <div className="absolute -inset-4 rounded-full bg-indigo-500/20 animate-ping" />
                <div className="absolute -inset-8 rounded-full bg-indigo-500/10 animate-pulse" />
              </>
            )}

            <button
              onClick={status === 'listening' ? stopListening : startListening}
              className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center text-white shadow-xl transition-all duration-300 ${
                status === 'listening'
                  ? 'bg-rose-500 hover:bg-rose-600 scale-110 shadow-rose-500/30 ring-4 ring-rose-300'
                  : status === 'processing'
                  ? 'bg-amber-500 animate-spin shadow-amber-500/30'
                  : 'bg-gradient-to-tr from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 hover:scale-105 shadow-indigo-500/30'
              }`}
              title={status === 'listening' ? 'Click to stop listening' : 'Click to start speaking'}
              aria-label="Toggle voice listening"
            >
              {status === 'listening' ? (
                <MicOff className="w-10 h-10 animate-bounce" />
              ) : (
                <Mic className="w-10 h-10" />
              )}
            </button>
          </div>

          {/* Status Label */}
          <div className="mt-4 flex items-center gap-2">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                status === 'listening'
                  ? 'bg-rose-500 animate-pulse'
                  : status === 'processing'
                  ? 'bg-amber-500 animate-ping'
                  : status === 'completed'
                  ? 'bg-emerald-500'
                  : status === 'error'
                  ? 'bg-rose-500'
                  : 'bg-slate-400'
              }`}
            />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
              State: {status.toUpperCase()}
            </span>
          </div>

          {/* Transcript / Feedback Area */}
          <div className="w-full mt-4 min-h-[70px] p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center flex flex-col items-center justify-center">
            {transcript ? (
              <p className="text-xs font-bold text-slate-900 italic">
                "{transcript}"
              </p>
            ) : (
              <p className="text-xs text-slate-400 font-medium">
                {status === 'listening'
                  ? 'Listening to your voice... Speak now.'
                  : 'Click the microphone or choose a command below.'}
              </p>
            )}

            {feedback && (
              <div className="mt-2 text-xs font-semibold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{feedback}</span>
              </div>
            )}
          </div>
        </div>

        {/* Fallback Command Input / Simulation */}
        <form onSubmit={handleManualCommand} className="mt-2">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Terminal className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={manualInput}
                onChange={(e) => setManualInput(e.target.value)}
                placeholder="Type command fallback (e.g. 'Set budget to 15000')..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50 focus:bg-white"
              />
            </div>
            <button
              type="submit"
              disabled={!manualInput.trim()}
              className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl disabled:opacity-40 shadow-xs"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Sample Voice Commands */}
        <div className="mt-4 pt-4 border-t border-slate-100">
          <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
            Try Speaking or Clicking These Commands:
          </div>
          <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto">
            {SAMPLE_VOICE_COMMANDS.map((cmd, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSampleClick(cmd)}
                className="px-2.5 py-1 text-[11px] rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 border border-slate-200 transition-colors text-left"
              >
                "{cmd}"
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
