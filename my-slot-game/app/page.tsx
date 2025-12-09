'use client';

import { useState } from 'react';

export default function SlotMachine() {
  // --- STATE ---
  const [slots, setSlots] = useState(['❓', '❓', '❓']);
  const [result, setResult] = useState('Ready to Spin?');
  const [isSpinning, setIsSpinning] = useState(false);

  // --- CONFIG (BALANCED DIFFICULTY) ---
  // Exactly 4 symbols.
  // This is harder than 3, but easier than 6.
  const symbols = ['🍒', '💎', '7️⃣', '🔔'];

  // --- GAME LOGIC ---
  const handleSpin = () => {
    if (isSpinning) return;

    setResult('Spinning...');
    setIsSpinning(true);

    let spins = 0;

    // --- ANIMATION LOOP ---
    const intervalId = setInterval(() => {
      setSlots([
        symbols[Math.floor(Math.random() * symbols.length)],
        symbols[Math.floor(Math.random() * symbols.length)],
        symbols[Math.floor(Math.random() * symbols.length)],
      ]);

      spins++;

      // Stop after 20 flickers (2 seconds)
      if (spins >= 20) {
        clearInterval(intervalId);
        determineWinner();
      }
    }, 100);
  };

  const determineWinner = () => {
    const s1 = symbols[Math.floor(Math.random() * symbols.length)];
    const s2 = symbols[Math.floor(Math.random() * symbols.length)];
    const s3 = symbols[Math.floor(Math.random() * symbols.length)];

    setSlots([s1, s2, s3]);
    setIsSpinning(false);

    // WIN CONDITION
    if (s1 === s2 && s2 === s3) {
      setResult('🎉 JACKPOT! TOKEN REWARD UNLOCKED! 🎉');
      triggerWinSignal();
    } else {
      setResult('No match. Spin again!');
    }
  };

  const triggerWinSignal = async () => {
    console.log('Win signal sent to blockchain API...');
    // Member 4's backend code goes here
  };

  // --- RENDER ---
  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#1a1a2e',
        color: 'white',
        fontFamily: 'Arial, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <h1
        style={{
          textShadow: '0 0 20px #e94560',
          fontSize: '3.5rem',
          marginBottom: '40px',
          letterSpacing: '2px',
        }}
      >
        🎰 Crypto Slots
      </h1>

      <div
        style={{
          display: 'flex',
          gap: '15px',
          padding: '30px',
          backgroundColor: '#16213e',
          borderRadius: '20px',
          border: '4px solid #0f3460',
          boxShadow: '0 0 30px rgba(233, 69, 96, 0.4)',
        }}
      >
        {slots.map((symbol, i) => (
          <div
            key={i}
            style={{
              width: '100px',
              height: '100px',
              backgroundColor: '#eee',
              borderRadius: '15px',
              fontSize: '60px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'inset 0 0 15px rgba(0,0,0,0.3)',
              border: '2px solid #0f3460',
            }}
          >
            {symbol}
          </div>
        ))}
      </div>

      <div style={{ marginTop: '50px', textAlign: 'center' }}>
        <button
          onClick={handleSpin}
          disabled={isSpinning}
          style={{
            fontSize: '28px',
            padding: '20px 80px',
            backgroundColor: isSpinning ? '#535c68' : '#e94560',
            border: 'none',
            borderRadius: '50px',
            cursor: isSpinning ? 'not-allowed' : 'pointer',
            fontWeight: 'bold',
            color: 'white',
            transition: 'all 0.2s ease',
            boxShadow: isSpinning ? 'none' : '0 8px 0 #c42742',
            transform: isSpinning ? 'translateY(4px)' : 'translateY(0)',
          }}
          onMouseDown={(e) =>
            !isSpinning && (e.currentTarget.style.transform = 'translateY(4px)')
          }
          onMouseUp={(e) =>
            !isSpinning && (e.currentTarget.style.transform = 'translateY(0)')
          }
        >
          {isSpinning ? 'SPINNING...' : 'SPIN TO WIN'}
        </button>
      </div>

      <h2
        style={{
          marginTop: '40px',
          color: result.includes('JACKPOT') ? '#2ed573' : '#a0a0a0',
          fontSize: '1.5rem',
          minHeight: '40px',
          textTransform: 'uppercase',
          letterSpacing: '1px',
        }}
      >
        {result}
      </h2>
    </div>
  );
}
