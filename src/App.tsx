import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Screen, UserIdentity } from './types';
import Entrance from './components/Entrance';
import Registration from './components/Registration';
import Selection from './components/Selection';
import Dashboard from './components/Dashboard';
import Ending from './components/Ending';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.ENTRANCE);
  const [userIdentity, setUserIdentity] = useState<UserIdentity | null>(null);
  const [selectedHabitat, setSelectedHabitat] = useState<string | null>(null);

  const navigate = (screen: Screen) => setCurrentScreen(screen);

  return (
    <main className="w-full h-full relative overflow-hidden bg-pure-white">
      <div className="topographic-bg-light" />
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5, ease: [0.3, 0, 0.2, 1] }}
          className="w-full h-full relative z-10"
        >
          {currentScreen === Screen.ENTRANCE && (
            <Entrance onEnter={() => navigate(Screen.REGISTRATION)} />
          )}
          {currentScreen === Screen.REGISTRATION && (
            <Registration 
              onComplete={(identity) => {
                setUserIdentity(identity);
                navigate(Screen.SELECTION);
              }} 
            />
          )}
          {currentScreen === Screen.SELECTION && (
            <Selection 
              onSelect={(habitat) => {
                setSelectedHabitat(habitat);
                navigate(Screen.DASHBOARD);
              }} 
            />
          )}
          {currentScreen === Screen.DASHBOARD && (
            <Dashboard 
              identity={userIdentity} 
              habitat={selectedHabitat}
              onEnd={() => navigate(Screen.ENDING)} 
            />
          )}
          {currentScreen === Screen.ENDING && (
            <Ending onRestart={() => navigate(Screen.ENTRANCE)} />
          )}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
