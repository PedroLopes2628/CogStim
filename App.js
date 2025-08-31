import React from 'react';
import './App.css';
import MemoryGame from './games/MemoryGame';
import WordGame from './games/WordGame';
import MathGame from './games/MathGame';
import LogicGame from './games/LogicGame';
import VisualGame from './games/VisualGame';

function App() {
  return (
    <div className="App">
      <h1>Jeux Cognitifs pour Personnes Âgées</h1>
      <MemoryGame />
      <WordGame />
      <MathGame />
      <LogicGame />
      <VisualGame />
    </div>
  );
}

export default App;