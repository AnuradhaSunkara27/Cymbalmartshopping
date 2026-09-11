import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { EventForm } from './components/EventForm';
import { ShoppingList } from './components/ShoppingList';
import { PartyTimeline } from './components/PartyTimeline';
import { FinalPlan } from './components/FinalPlan';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { Chatbot } from './components/Chatbot';
import { VoiceControl } from './components/VoiceControl';
import { ToastContainer } from './components/ToastContainer';

import { Footer } from './components/Footer';

const MainContent: React.FC = () => {
  const { currentStep } = useApp();

  return (
    <main className="min-h-[calc(100vh-80px)] pb-16 flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
      {currentStep === 'form' && <EventForm />}
      {currentStep === 'list' && <ShoppingList />}
      {currentStep === 'timeline' && <PartyTimeline />}
      {(currentStep === 'checkout' || currentStep === 'success') && <FinalPlan />}
      <OrderSuccessModal />
      <Chatbot />
      <VoiceControl />
      <ToastContainer />
    </main>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
        <Header />
        <MainContent />
        <Footer />
      </div>
    </AppProvider>
  );
};

export default App;
