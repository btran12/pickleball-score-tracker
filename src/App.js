
import React, { useState, useEffect } from 'react';
import './App.css';
import confetti from 'canvas-confetti';

export default function App() {
  const [teamAName, setTeamAName] = useState("Team A");
  const [teamBName, setTeamBName] = useState("Team B");
  const [scoreA, setScoreA] = useState(0);
  const [scoreB, setScoreB] = useState(0);

  const [colorA, setColorA] = useState("#1E90FF");
  const [colorB, setColorB] = useState("#FF6347");

  const [modalOpen, setModalOpen] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState(null); // 'A' or 'B'
  const [targetScore, setTargetScore] = useState(11);

  const colors = ["#1E90FF","#FF6347","#2ECC71","#9B59B6","#F1C40F","#E67E22","#34495E"];

  const tapAudio = () => {
    if (navigator.vibrate) navigator.vibrate(40);
    const audio = new Audio(process.env.PUBLIC_URL + '/tap.mp3');
    audio.play().catch(() => {});
  };

  const checkWin = (a, b) => {
    if ((a >= targetScore || b >= targetScore) && Math.abs(a - b) >= 2) {
      const w = a > b ? 'A' : 'B';
      setWinner(w);
      setGameOver(true);
    }
  };

  const incrementA = () => {
    if (gameOver) return;
    const next = scoreA + 1;
    setScoreA(next);
    tapAudio();
    checkWin(next, scoreB);
  };

  const incrementB = () => {
    if (gameOver) return;
    const next = scoreB + 1;
    setScoreB(next);
    tapAudio();
    checkWin(scoreA, next);
  };

  const reset = () => {
    setScoreA(0);
    setScoreB(0);
    setGameOver(false);
    setWinner(null);
  };

  useEffect(() => {
    if (!winner) return;

    // confetti burst for ~2.5s
    const duration = 2500;
    const end = Date.now() + duration;
    const colors = ['#ff0a54','#ff6b6b','#ffd166','#06d6a0','#118ab2','#5e60ce'];

    (function frame() {
      confetti({
        particleCount: 8,
        startVelocity: 45,
        spread: 70,
        ticks: 60,
        origin: { x: Math.random(), y: Math.random() * 0.3 },
        colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();

  }, [winner]);

  return (
    <div className="app">
      <div className="settings-btn" onClick={() => setModalOpen(true)}>⚙️</div>

      <div className={"team" + (gameOver && winner === 'A' ? ' winner' : gameOver ? ' loser' : '')} style={{ background: colorA }} onClick={incrementA}>
        <div className="team-name" >{teamAName}</div>
        <div className="score">{scoreA}</div>
        <button className="minus" onClick={(e) => { e.stopPropagation(); setScoreA(Math.max(0, scoreA - 1)); }}>-</button>
      </div>

      <div className={"team" + (gameOver && winner === 'B' ? ' winner' : gameOver ? ' loser' : '')} style={{ background: colorB }} onClick={incrementB}>
        <div className="team-name" >{teamBName}</div>
        <div className="score">{scoreB}</div>
        <button className="minus" onClick={(e) => { e.stopPropagation(); setScoreB(Math.max(0, scoreB - 1)); }}>-</button>
      </div>

      {gameOver && (
        <div className="winner-banner">
          <div className="winner-text">{winner === 'A' ? teamAName : teamBName} wins</div>
          <button className="winner-reset" onClick={reset}>Reset</button>
        </div>
      )}

      {modalOpen && (
        <div className="modal">
          <div className="modal-content">
            <h2>Settings</h2>

            <h3>Team Names</h3>
            <div style={{display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 12}}>
              <input className="team-name" value={teamAName} onChange={(e) => setTeamAName(e.target.value)} />
              <input className="team-name" value={teamBName} onChange={(e) => setTeamBName(e.target.value)} />
            </div>
            
            <h3>Match Target</h3>
            <div style={{marginBottom: 12}}>
              <select className="target-select" value={targetScore} onChange={(e) => setTargetScore(Number(e.target.value))}>
                <option value={11}>11 (default)</option>
                <option value={15}>15</option>
                <option value={21}>21</option>
              </select>
            </div>
            
            <h3>Team Colors</h3>
            <div className="swatches">
              {colors.map(c => (
                <div 
                  key={c} 
                  className="swatch" 
                  style={{ background: c }} 
                  onClick={() => setColorA(c)}
                />
              ))}
            </div>
            <div className="swatches">
              {colors.map(c => (
                <div 
                  key={c+"b"} 
                  className="swatch" 
                  style={{ background: c }} 
                  onClick={() => setColorB(c)}
                />
              ))}
            </div>

            <div className="controls">
              <button className="reset" onClick={reset}>Reset Match</button>
              <button className="close" onClick={() => setModalOpen(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
