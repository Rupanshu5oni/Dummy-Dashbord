import React, { useEffect, useState } from 'react';
import axios from 'axios';

const TROPHIES = [
  { icon: '🥇', color: '#ffd700' },
  { icon: '🥈', color: '#b7b7b7' },
  { icon: '🥉', color: '#cd7f32' }
];

function Leaderboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/leaderboard')
      .then(res => setData(res.data))
      .catch(err => console.error('Error fetching leaderboard:', err));
  }, []);

  return (
    <div className="leaderboard-bg">
      <div className="leaderboard-card animate-pop">
        <h2 className="leaderboard-title">Leaderboard</h2>
        <ol className="leaderboard-list">
          {data.length === 0 ? (
            <li className="leaderboard-loading">Loading...</li>
          ) : (
            data.map((entry, idx) => (
              <li
                key={idx}
                className={`leaderboard-row ${idx < 3 ? 'highlight' : ''}`}
                style={{ borderLeftColor: TROPHIES[idx]?.color || '#c6d8ee' }}
              >
                <span className="trophy">
                  {TROPHIES[idx]?.icon || ''}
                </span>
                <span className="lb-name">{entry.name}</span>
                <span className="lb-amount">₹{entry.amountRaised}</span>
              </li>
            ))
          )}
        </ol>
      </div>
    </div>
  );
}

export default Leaderboard;
