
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
  const [prevWinners, setPrevWinners] = useState([]); // array of {side: 'A'|'B', name, time}
  const [gamesA, setGamesA] = useState(0);
  const [gamesB, setGamesB] = useState(0);

  // persist previous winners to localStorage so history survives reloads
  useEffect(() => {
    try {
      const raw = localStorage.getItem('prevWinners');
      if (raw) setPrevWinners(JSON.parse(raw));
    } catch (e) {
      // ignore parse errors
    }
  }, []);

  // load saved settings (team names, colors, target)
  useEffect(() => {
    try {
      const raw = localStorage.getItem('settings');
      if (raw) {
        const s = JSON.parse(raw);
        if (s.teamAName) setTeamAName(s.teamAName);
        if (s.teamBName) setTeamBName(s.teamBName);
        if (s.colorA) setColorA(s.colorA);
        if (s.colorB) setColorB(s.colorB);
        if (s.targetScore) setTargetScore(s.targetScore);
      }
    } catch (e) {}
  }, []);

  // load games won counters from localStorage
  useEffect(() => {
    try {
      const a = localStorage.getItem('gamesA');
      const b = localStorage.getItem('gamesB');
      if (a) setGamesA(Number(a));
      if (b) setGamesB(Number(b));
    } catch (e) {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('prevWinners', JSON.stringify(prevWinners));
    } catch (e) {}
  }, [prevWinners]);

  // persist core settings whenever they change
  useEffect(() => {
    try {
      const s = { teamAName, teamBName, colorA, colorB, targetScore };
      localStorage.setItem('settings', JSON.stringify(s));
    } catch (e) {}
  }, [teamAName, teamBName, colorA, colorB, targetScore]);

  // persist games counters
  useEffect(() => {
    try { localStorage.setItem('gamesA', String(gamesA)); } catch (e) {}
  }, [gamesA]);
  useEffect(() => {
    try { localStorage.setItem('gamesB', String(gamesB)); } catch (e) {}
  }, [gamesB]);

  const colors = ["#1E90FF","#FF6347","#2ECC71","#9B59B6","#F1C40F","#E67E22","#34495E"];

  const tapAudio = () => {
    if (navigator.vibrate) navigator.vibrate(40);
    const audio = new Audio(process.env.PUBLIC_URL + '/tap.mp3');
    audio.play().catch(() => {});
  };

  const checkWin = (a, b) => {
    if ((a >= targetScore || b >= targetScore) && Math.abs(a - b) >= 2) {
      const w = a > b ? 'A' : 'B';
      new Audio(process.env.PUBLIC_URL + '/crowd-cheering.mp3').play().catch(()=>{});
      setWinner(w);
      setGameOver(true);
      // record previous winner (most recent first), keep up to 5
      const name = w === 'A' ? teamAName : teamBName;
      setPrevWinners(prev => {
        const next = [{ side: w, name, time: Date.now() }, ...prev];
        return next.slice(0, 5);
      });
        // increment cumulative games won
        if (w === 'A') setGamesA(s => s + 1);
        else setGamesB(s => s + 1);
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

  const resetAll = () => {
    // clear scores and history
    setScoreA(0);
    setScoreB(0);
    setGameOver(false);
    setWinner(null);
    setPrevWinners([]);
    setGamesA(0);
    setGamesB(0);
    try { localStorage.removeItem('prevWinners'); localStorage.removeItem('gamesA'); localStorage.removeItem('gamesB'); } catch (e) {}
  };

  useEffect(() => {
    if (!winner) return;

    // Start continuous confetti until `winner` is cleared (on reset).
    const colors = ['#ff0a54','#ff6b6b','#ffd166','#06d6a0','#118ab2','#5e60ce'];

    // initial burst
    confetti({ particleCount: 40, spread: 120, origin: { x: 0.5, y: 0.2 }, colors });

    // repeat bursts every 600ms
    const interval = setInterval(() => {
      // multiple smaller bursts from random positions
      confetti({ particleCount: 12, startVelocity: 40, spread: 70, origin: { x: Math.random(), y: Math.random() * 0.35 }, colors });
      confetti({ particleCount: 8, startVelocity: 30, spread: 100, origin: { x: Math.random(), y: Math.random() * 0.35 }, colors });
    }, 600);

    return () => clearInterval(interval);
  }, [winner]);

  return (
    <div className="app">
      <button
        className="settings-btn"
        onClick={() => setModalOpen(true)}
        aria-label="Open settings"
        title="Settings"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M12 15.5A3.5 3.5 0 1 0 12 8.5a3.5 3.5 0 0 0 0 7z" fill="currentColor" />
          <path fillRule="evenodd" clipRule="evenodd" d="M19.433 12.98a7.5 7.5 0 0 0 0-1.96l2.036-1.58a.5.5 0 0 0 .12-.64l-1.928-3.34a.5.5 0 0 0-.6-.22l-2.4.96a7.44 7.44 0 0 0-1.7-.98l-.36-2.52A.5.5 0 0 0 13.8 1h-3.6a.5.5 0 0 0-.495.42l-.36 2.52c-.59.24-1.14.56-1.66.94l-2.4-.96a.5.5 0 0 0-.6.22L1.41 8.8a.5.5 0 0 0 .12.64l2.036 1.58a7.5 7.5 0 0 0 0 1.96L1.54 14.56a.5.5 0 0 0-.12.64l1.928 3.34c.15.27.45.39.72.29l2.4-.96c.52.38 1.07.7 1.66.94l.36 2.52c.05.28.28.48.54.48h3.6c.26 0 .49-.2.54-.48l.36-2.52c.59-.24 1.14-.56 1.7-.98l2.4.96c.27.11.57-.02.72-.29l1.928-3.34a.5.5 0 0 0-.12-.64l-2.036-1.58zM12 16.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z" fill="currentColor" />
        </svg>
      </button>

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
          <button className="winner-reset" onClick={reset}>Next</button>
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
              <button className="reset" onClick={reset}>Reset Current Game</button>
                <button className="reset" onClick={() => {
                  if (window.confirm('Reset ALL matches and clear history? This cannot be undone.')) {
                    resetAll();
                  }
                }}>Reset All Games</button>
              <button className="close" onClick={() => setModalOpen(false)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {prevWinners.length > 0 && (
        <div className="prev-winners-banner">
          {prevWinners.map(p => (
            <div
              key={p.time}
              className="prev-winner"
              style={{ background: p.side === 'A' ? colorA : colorB }}
              title={`${p.name} won`}
            >
              <div className="dot" />
              <div className="prev-name">{p.name}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
