import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ChecklistItem } from '../types';
import {
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  Sparkles,
  ShoppingBag,
  Store,
  Music,
  Utensils,
  PartyPopper,
  ShieldCheck,
  Printer
} from 'lucide-react';

export const PartyTimeline: React.FC = () => {
  const { eventDetails, shoppingList } = useApp();

  // Generate dynamic checklist items tailored to event
  const getInitialTasks = (): ChecklistItem[] => {
    const isKids = eventDetails.eventType === "Children's Birthday Party" || eventDetails.eventType === 'Birthday';
    const isCorporate = eventDetails.eventType === 'Corporate Team Building Event';
    const isWedding = eventDetails.eventType === 'Wedding Reception';

    return [
      // Phase 1: 1-2 Weeks Before
      {
        id: 't-1',
        phase: '1-2 Weeks Before',
        task: `Finalize guest list (${eventDetails.guestCount} attendees) and send digital/print invitations`,
        completed: true
      },
      {
        id: 't-2',
        phase: '1-2 Weeks Before',
        task: `Confirm ${eventDetails.theme} theme colors and layout for venue`,
        completed: true
      },
      {
        id: 't-3',
        phase: '1-2 Weeks Before',
        task: `Review CymbalMart party plan and reserve shopping cart items (${shoppingList.length} items)`,
        completed: true
      },

      // Phase 2: 2-3 Days Before
      {
        id: 't-4',
        phase: '2-3 Days Before',
        task: 'CymbalMart store pickup / doorstep delivery arrival confirmation',
        completed: false
      },
      {
        id: 't-5',
        phase: '2-3 Days Before',
        task: isKids
          ? 'Assemble superhero favor treat bags & test games obstacle kit'
          : isCorporate
          ? 'Print attendee name cards & insert into clip lanyards'
          : 'Confirm seating chart arrangements & assemble keepsake favor pouches',
        completed: false
      },
      {
        id: 't-6',
        phase: '2-3 Days Before',
        task: 'Test Bluetooth sound system & prepare event playlist / microphone',
        completed: false
      },

      // Phase 3: Day Before
      {
        id: 't-7',
        phase: 'Day Before',
        task: 'Chill sparkling coolers, fruit juices, and spring water bottles in cold storage',
        completed: false
      },
      {
        id: 't-8',
        phase: 'Day Before',
        task: 'Assemble DIY balloon arch garland & hang backdrop banners',
        completed: false
      },
      {
        id: 't-9',
        phase: 'Day Before',
        task: 'Inspect tableware, dinner plates, cups, and napkins staging area',
        completed: false
      },

      // Phase 4: Day of Event
      {
        id: 't-10',
        phase: 'Day of Event',
        task: 'Set up buffet table, tablecloths, snack platters, and beverage station',
        completed: false
      },
      {
        id: 't-11',
        phase: 'Day of Event',
        task: isWedding || isCorporate
          ? 'Turn on ambient bistro string lights and place LED tealights on dining tables'
          : 'Place party blowers, novelty glasses, and photo booth props',
        completed: false
      },
      {
        id: 't-12',
        phase: 'Day of Event',
        task: 'Setup hygiene hand sanitizer stations & heavy-duty cleanup trash bins',
        completed: false
      },
      {
        id: 't-13',
        phase: 'Day of Event',
        task: `Welcome guests to your ${eventDetails.eventType} celebration! 🎉`,
        completed: false
      }
    ];
  };

  const [tasks, setTasks] = useState<ChecklistItem[]>(getInitialTasks);

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const progressPercent = Math.round((completedCount / tasks.length) * 100);

  const phases: ChecklistItem['phase'][] = [
    '1-2 Weeks Before',
    '2-3 Days Before',
    'Day Before',
    'Day of Event'
  ];

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cymbal-50 text-cymbal-700 text-xs font-bold uppercase tracking-wider mb-2">
            <Clock className="w-3.5 h-3.5 text-cymbal-600" />
            Interactive Host Timeline
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Event Preparation Countdown Checklist
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Auto-generated preparation steps tailored for your {eventDetails.eventType} on <strong>{eventDetails.date}</strong>
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all print:hidden"
        >
          <Printer className="w-4 h-4 text-slate-500" />
          <span>Print Checklist</span>
        </button>
      </div>

      {/* Progress Bar */}
      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
        <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-2">
          <span>Party Host Readiness: {completedCount} of {tasks.length} tasks completed</span>
          <span className="text-cymbal-700">{progressPercent}% Ready</span>
        </div>
        <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden p-0.5">
          <div
            className="h-full bg-gradient-to-r from-cymbal-500 via-indigo-500 to-emerald-500 rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Phases Grid */}
      <div className="space-y-6">
        {phases.map((phase) => {
          const phaseTasks = tasks.filter((t) => t.phase === phase);
          if (phaseTasks.length === 0) return null;

          return (
            <div key={phase} className="space-y-2.5">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cymbal-600" />
                <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wide">
                  {phase}
                </h3>
              </div>

              <div className="space-y-2">
                {phaseTasks.map((t) => (
                  <div
                    key={t.id}
                    onClick={() => toggleTask(t.id)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      t.completed
                        ? 'bg-emerald-50/50 border-emerald-200 text-slate-500'
                        : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {t.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-300 flex-shrink-0" />
                      )}
                      <span className={`text-xs font-semibold ${t.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                        {t.task}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
