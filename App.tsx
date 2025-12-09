import React, { useState } from 'react';
import { PublicLayout } from './components/PublicPages';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('home');

  // Background Image Style
  const backgroundStyle = {
    backgroundImage: 'url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
  };

  return (
    <div className="relative min-h-screen overflow-hidden font-sans">
      {/* Background with Overlay */}
      <div className="fixed inset-0 -z-10" style={backgroundStyle}>
        <div className="absolute inset-0 bg-darker/90 backdrop-blur-[2px]"></div>
      </div>

      <PublicLayout 
        view={currentView} 
        onChangeView={setCurrentView} 
      />
    </div>
  );
};

export default App;