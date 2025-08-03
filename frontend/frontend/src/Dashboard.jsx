import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Dashboard() {
  const [intern, setIntern] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/intern')
      .then(res => setIntern(res.data))
      .catch(err => console.error('Error fetching intern data:', err));
  }, []);

  return (
    <div className="dashboard-bg">
      <div className="dashboard-card animate-pop">
        <header className="dashboard-header">
          <h2>Intern Dashboard</h2>
          <div className="dashboard-avatar">
            {/* Optional circle avatar - can use initial or avatar image */}
            <span>👩🏻‍💼</span>
          </div>
        </header>
        {!intern ? (
          <div className="dashboard-loading">Loading...</div>
        ) : (
          <>
            <div className="dashboard-info">
              <div>
                <span className="dashboard-label">Name:</span>
                <span className="dashboard-value">{intern.name}</span>
              </div>
              <div>
                <span className="dashboard-label">Referral Code:</span>
                <span className="dashboard-value code">{intern.referralCode}</span>
              </div>
              <div>
                <span className="dashboard-label">Total Donations Raised:</span>
                <span className="dashboard-value amount">₹{intern.amountRaised}</span>
              </div>
            </div>
            <div className="dashboard-section">
              <h4>Rewards & Unlockables</h4>
              <ul className="dashboard-rewards">
                <li>🎁 Free Internship T-Shirt</li>
                <li>🥇 Certificate of Achievement</li>
                <li>🏅 Early Access to Summer Program</li>
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
