import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { EventType } from '../types';
import {
  Sparkles,
  Calendar,
  Users,
  IndianRupee,
  Palette,
  PartyPopper,
  CheckCircle,
  AlertCircle,
  Briefcase,
  Heart,
  Baby,
  GraduationCap,
  Home,
  Sliders,
  HelpCircle
} from 'lucide-react';

const EVENT_TYPES: { type: EventType; icon: any; label: string; desc: string }[] = [
  { type: "Children's Birthday Party", icon: PartyPopper, label: "Kids Birthday", desc: 'Fun themes, games, favors & snacks' },
  { type: "Corporate Team Building Event", icon: Briefcase, label: 'Corporate Event', desc: 'Professional snacks, presentation & activities' },
  { type: "Wedding Reception", icon: Heart, label: 'Wedding Reception', desc: 'Outdoor & indoor banquet, seating & elegant dining' },
  { type: "Birthday", icon: Sparkles, label: 'Birthday Party', desc: 'Decorations, cake supplies & entertainment' },
  { type: "Baby Shower", icon: Baby, label: 'Baby Shower', desc: 'Pastel themes, light refreshments & favors' },
  { type: "Anniversary", icon: Heart, label: 'Anniversary', desc: 'Romantic dinnerware, wine tumblers & lighting' },
  { type: "Graduation Party", icon: GraduationCap, label: 'Graduation', desc: 'Celebration banners, poppers & buffet' },
  { type: "Housewarming", icon: Home, label: 'Housewarming', desc: 'Finger foods, cozy lighting & tableware' },
  { type: "Custom Event", icon: Sliders, label: 'Custom Event', desc: 'Tailored specifically to your requirements' }
];

const PRESETS = [
  {
    name: "Scenario A: Kids Superhero Birthday",
    eventType: "Children's Birthday Party" as EventType,
    theme: 'Superhero',
    guestCount: 15,
    budget: 5000,
    specialRequests: 'Include superhero games, party favors, and snacks'
  },
  {
    name: "Scenario B: Corporate Team Building",
    eventType: "Corporate Team Building Event" as EventType,
    theme: 'Professional',
    guestCount: 50,
    budget: 25000,
    specialRequests: 'Include name badges, whiteboard presentation kit, coffee & tea breaks'
  },
  {
    name: "Scenario C: Outdoor Wedding Reception",
    eventType: "Wedding Reception" as EventType,
    theme: 'Garden / Outdoor',
    guestCount: 100,
    budget: 100000,
    specialRequests: 'Outdoor marquee canopy tents, garden seating, romantic bistro lighting & rain backup'
  }
];

const SUGGESTED_THEMES = [
  'Superhero',
  'Professional',
  'Garden / Outdoor',
  'Tropical Luau',
  'Retro 90s',
  'Pastel Elegance',
  'Rustic Chic',
  'Bollywood Glam'
];

const SPECIAL_REQUEST_PILLS = [
  'Outdoor garden setup',
  'Rain backup protection',
  'Eco-friendly / biodegradable tableware',
  'Photo booth props & accessories',
  'Sound & microphone system',
  'Vegetarian finger snacks'
];

export const EventForm: React.FC = () => {
  const { eventDetails, updateEventField, setEventDetails, generatePlan } = useApp();

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const validate = (): boolean => {
    const errs: Record<string, string> = {};

    if (!eventDetails.eventType) {
      errs.eventType = 'Please choose an event type';
    }
    if (!eventDetails.theme.trim()) {
      errs.theme = 'Please enter a theme or aesthetic';
    }
    if (!eventDetails.guestCount || eventDetails.guestCount < 1) {
      errs.guestCount = 'Guest count must be at least 1 person';
    }
    if (!eventDetails.budget || eventDetails.budget < 500) {
      errs.budget = 'Budget must be at least ₹500';
    }
    if (!eventDetails.date) {
      errs.date = 'Please pick a valid event date';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsGenerating(true);
    setTimeout(() => {
      generatePlan(eventDetails);
      setIsGenerating(false);
    }, 600);
  };

  const applyPreset = (preset: typeof PRESETS[0]) => {
    const updated = {
      ...eventDetails,
      eventType: preset.eventType,
      theme: preset.theme,
      guestCount: preset.guestCount,
      budget: preset.budget,
      specialRequests: preset.specialRequests
    };
    setEventDetails(updated);
    setErrors({});
  };

  const toggleSpecialRequestPill = (pill: string) => {
    const current = eventDetails.specialRequests;
    if (current.includes(pill)) {
      const next = current
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s !== pill)
        .join(', ');
      updateEventField('specialRequests', next);
    } else {
      const next = current ? `${current}, ${pill}` : pill;
      updateEventField('specialRequests', next);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6">
      
      {/* Hero Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cymbal-50 text-cymbal-700 border border-cymbal-200/60 text-xs font-bold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5 text-cymbal-600" />
          AI-Powered Party & Event Shopping
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Plan Your Event in Seconds
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
          Tell us about your celebration. CymbalMart AI will calculate quantities, recommend curated supplies, and keep your budget in check.
        </p>
      </div>

      {/* Quick Scenario Preset Chips */}
      <div className="bg-slate-100/80 p-4 rounded-2xl border border-slate-200 mb-8">
        <div className="flex items-center gap-2 mb-2.5">
          <Sparkles className="w-4 h-4 text-cymbal-600" />
          <span className="text-xs font-bold uppercase text-slate-700 tracking-wide">
            Quick Test Scenarios (1-Click Fill)
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {PRESETS.map((preset, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => applyPreset(preset)}
              className="text-left p-3 rounded-xl bg-white border border-slate-200 hover:border-cymbal-500 hover:shadow-sm transition-all group"
            >
              <div className="text-xs font-bold text-slate-900 group-hover:text-cymbal-600 transition-colors">
                {preset.name}
              </div>
              <div className="text-[11px] text-slate-500 mt-1 flex items-center justify-between">
                <span>{preset.guestCount} guests</span>
                <span className="font-semibold text-slate-700">₹{preset.budget.toLocaleString('en-IN')}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Planning Form Card */}
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
        
        {/* 1. Event Type Selection */}
        <div>
          <label className="block text-sm font-bold text-slate-800 mb-2">
            1. Select Event Type <span className="text-rose-500">*</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {EVENT_TYPES.map(({ type, icon: Icon, label, desc }) => {
              const isSelected = eventDetails.eventType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    updateEventField('eventType', type);
                    if (errors.eventType) setErrors((prev) => ({ ...prev, eventType: '' }));
                  }}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    isSelected
                      ? 'border-cymbal-600 bg-cymbal-50/60 ring-2 ring-cymbal-500/20 shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Icon className={`w-5 h-5 ${isSelected ? 'text-cymbal-600' : 'text-slate-400'}`} />
                    {isSelected && <CheckCircle className="w-4 h-4 text-cymbal-600" />}
                  </div>
                  <div className={`mt-2 text-xs font-bold ${isSelected ? 'text-cymbal-900' : 'text-slate-800'}`}>
                    {label}
                  </div>
                  <div className="text-[10px] text-slate-500 leading-tight mt-0.5 line-clamp-1">
                    {desc}
                  </div>
                </button>
              );
            })}
          </div>
          {errors.eventType && <p className="text-xs text-rose-500 mt-1.5">{errors.eventType}</p>}
        </div>

        {/* 2. Theme & Aesthetic */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="themeInput" className="text-sm font-bold text-slate-800">
              2. Theme or Style <span className="text-rose-500">*</span>
            </label>
            <span className="text-xs text-slate-400">e.g. Superhero, Garden, Professional</span>
          </div>
          <div className="relative">
            <Palette className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              id="themeInput"
              type="text"
              value={eventDetails.theme}
              onChange={(e) => {
                updateEventField('theme', e.target.value);
                if (errors.theme) setErrors((prev) => ({ ...prev, theme: '' }));
              }}
              placeholder="e.g. Superhero, Tropical Luau, Minimalist Professional, Garden Romantic"
              className={`w-full pl-11 pr-4 py-3 rounded-xl border text-sm font-medium bg-slate-50 focus:bg-white transition-all focus:outline-none focus:ring-2 ${
                errors.theme ? 'border-rose-400 focus:ring-rose-400' : 'border-slate-200 focus:ring-cymbal-500 focus:border-cymbal-500'
              }`}
            />
          </div>
          {errors.theme && <p className="text-xs text-rose-500 mt-1.5">{errors.theme}</p>}

          {/* Theme suggestion pills */}
          <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
            <span className="text-[11px] text-slate-400 font-medium">Quick Suggestions:</span>
            {SUGGESTED_THEMES.map((theme) => (
              <button
                key={theme}
                type="button"
                onClick={() => updateEventField('theme', theme)}
                className={`px-2.5 py-1 text-xs rounded-full border transition-all ${
                  eventDetails.theme.toLowerCase() === theme.toLowerCase()
                    ? 'bg-cymbal-100 text-cymbal-800 border-cymbal-300 font-semibold'
                    : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                }`}
              >
                {theme}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Number of Guests & Budget Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          
          {/* Guest Count */}
          <div>
            <label htmlFor="guestsInput" className="block text-sm font-bold text-slate-800 mb-2">
              3. Number of Guests <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <Users className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                id="guestsInput"
                type="number"
                min="1"
                max="1000"
                value={eventDetails.guestCount || ''}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  updateEventField('guestCount', isNaN(val) ? 0 : val);
                  if (errors.guestCount) setErrors((prev) => ({ ...prev, guestCount: '' }));
                }}
                className={`w-full pl-11 pr-20 py-3 rounded-xl border text-sm font-bold bg-slate-50 focus:bg-white transition-all focus:outline-none focus:ring-2 ${
                  errors.guestCount ? 'border-rose-400 focus:ring-rose-400' : 'border-slate-200 focus:ring-cymbal-500'
                }`}
              />
              <div className="absolute right-2 top-2 flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => updateEventField('guestCount', Math.max(1, eventDetails.guestCount - 5))}
                  className="w-7 h-7 flex items-center justify-center rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 text-sm font-bold"
                >
                  -5
                </button>
                <button
                  type="button"
                  onClick={() => updateEventField('guestCount', eventDetails.guestCount + 5)}
                  className="w-7 h-7 flex items-center justify-center rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 text-sm font-bold"
                >
                  +5
                </button>
              </div>
            </div>
            {errors.guestCount && <p className="text-xs text-rose-500 mt-1.5">{errors.guestCount}</p>}
          </div>

          {/* Budget */}
          <div>
            <label htmlFor="budgetInput" className="block text-sm font-bold text-slate-800 mb-2">
              4. Target Budget (₹ INR) <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <span className="font-bold text-slate-500 absolute left-4 top-3.5">₹</span>
              <input
                id="budgetInput"
                type="number"
                min="500"
                step="500"
                value={eventDetails.budget || ''}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  updateEventField('budget', isNaN(val) ? 0 : val);
                  if (errors.budget) setErrors((prev) => ({ ...prev, budget: '' }));
                }}
                className={`w-full pl-9 pr-4 py-3 rounded-xl border text-sm font-bold bg-slate-50 focus:bg-white transition-all focus:outline-none focus:ring-2 ${
                  errors.budget ? 'border-rose-400 focus:ring-rose-400' : 'border-slate-200 focus:ring-cymbal-500'
                }`}
              />
            </div>
            {errors.budget && <p className="text-xs text-rose-500 mt-1.5">{errors.budget}</p>}
            
            {/* Quick Budget presets */}
            <div className="flex items-center gap-1.5 mt-2">
              {[5000, 10000, 25000, 50000, 100000].map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => updateEventField('budget', b)}
                  className={`px-2 py-0.5 text-[11px] rounded-lg border transition-all ${
                    eventDetails.budget === b
                      ? 'bg-cymbal-600 text-white border-cymbal-600 font-bold'
                      : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                  }`}
                >
                  ₹{b >= 100000 ? `${b / 100000}L` : `${b / 1000}k`}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* 4. Event Date */}
        <div>
          <label htmlFor="dateInput" className="block text-sm font-bold text-slate-800 mb-2">
            5. Event Date <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <Calendar className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              id="dateInput"
              type="date"
              value={eventDetails.date}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => {
                updateEventField('date', e.target.value);
                if (errors.date) setErrors((prev) => ({ ...prev, date: '' }));
              }}
              className={`w-full pl-11 pr-4 py-3 rounded-xl border text-sm font-medium bg-slate-50 focus:bg-white transition-all focus:outline-none focus:ring-2 ${
                errors.date ? 'border-rose-400 focus:ring-rose-400' : 'border-slate-200 focus:ring-cymbal-500'
              }`}
            />
          </div>
          {errors.date && <p className="text-xs text-rose-500 mt-1.5">{errors.date}</p>}
        </div>

        {/* 6. Special Requests / Constraints */}
        <div>
          <label htmlFor="specialRequestsInput" className="block text-sm font-bold text-slate-800 mb-2">
            6. Special Requests & Constraints
          </label>
          <textarea
            id="specialRequestsInput"
            rows={2}
            value={eventDetails.specialRequests}
            onChange={(e) => updateEventField('specialRequests', e.target.value)}
            placeholder="e.g. Need outdoor marquee tent, rain backup supplies, photo props, gluten-free/vegetarian snacks..."
            className="w-full p-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-cymbal-500 transition-all resize-none"
          />

          {/* Quick Helper Chips */}
          <div className="flex flex-wrap items-center gap-1.5 mt-2">
            <span className="text-[11px] text-slate-400 font-medium">Quick Tags:</span>
            {SPECIAL_REQUEST_PILLS.map((pill) => {
              const isIncluded = eventDetails.specialRequests.includes(pill);
              return (
                <button
                  key={pill}
                  type="button"
                  onClick={() => toggleSpecialRequestPill(pill)}
                  className={`px-2.5 py-1 text-xs rounded-full border transition-all ${
                    isIncluded
                      ? 'bg-cymbal-600 text-white border-cymbal-600 font-semibold shadow-xs'
                      : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                  }`}
                >
                  {isIncluded ? '✓ ' : '+ '}
                  {pill}
                </button>
              );
            })}
          </div>
        </div>

        {/* 7. Dietary & Allergy Preferences */}
        <div>
          <label className="block text-sm font-bold text-slate-800 mb-2">
            7. Dietary & Allergy Requirements
          </label>
          <div className="flex flex-wrap items-center gap-2">
            {['100% Vegetarian', 'Vegan Options', 'Gluten-Free', 'Nut-Free Safe', 'Kid-Friendly Mild', 'Halal Compliant'].map((pref) => {
              const isSelected = (eventDetails.dietaryPreferences || []).includes(pref);
              return (
                <button
                  key={pref}
                  type="button"
                  onClick={() => {
                    const current = eventDetails.dietaryPreferences || [];
                    const next = isSelected ? current.filter((p) => p !== pref) : [...current, pref];
                    updateEventField('dietaryPreferences', next);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                    isSelected
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  {isSelected ? '✓ ' : '+ '}
                  {pref}
                </button>
              );
            })}
          </div>
        </div>

        {/* Submit / Generate Plan Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isGenerating}
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-cymbal-600 via-cymbal-500 to-indigo-600 text-white font-extrabold text-base shadow-lg shadow-cymbal-500/30 hover:from-cymbal-700 hover:to-indigo-700 active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 group disabled:opacity-75 cursor-pointer"
          >
            <Sparkles className={`w-5 h-5 ${isGenerating ? 'animate-spin' : 'group-hover:rotate-12 transition-transform'}`} />
            <span>{isGenerating ? 'Curating AI Shopping Plan...' : 'Generate Shopping Plan'}</span>
          </button>
          <p className="text-center text-xs text-slate-400 mt-2 font-medium">
            Smart quantity ratios calculated based on {eventDetails.guestCount || 15} guests & ₹{(eventDetails.budget || 5000).toLocaleString('en-IN')} budget
          </p>
        </div>

      </form>

    </div>
  );
};
