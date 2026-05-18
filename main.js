// Configuration
const WHATSAPP_NUMBER = '917709445144'; // Replace with your actual WhatsApp number with country code

// Mock Data
const games = [
  {
    id: 'bgmi',
    name: 'BGMI',
    players: '1.2M+',
    description: 'Battlegrounds Mobile India - The ultimate battle royale.',
    image: '/images/bgmi.png',
    tournaments: [
      { id: 1, name: 'Pro League S1', fee: '₹600', prize: '₹5000', time: '8:00 PM', date: '21 April', mode: 'Squad', map: 'Erangel', slots: 25, totalSlots: 100, hot: true },
      { id: 2, name: 'Daily Scrims', fee: '₹100', prize: '₹1500', time: '6:00 PM', date: '20 April', mode: 'Duo', map: 'Sanhok', slots: 80, totalSlots: 100, hot: false }
    ]
  },
  {
    id: 'freefire',
    name: 'Free Fire',
    players: '950K+',
    description: 'Fast-paced survival shooter. Be the last one standing.',
    image: '/images/freefire.png',
    tournaments: [
      { id: 3, name: 'Clash Squad Cup', fee: '₹300', prize: '₹2500', time: '5:00 PM', date: '21 April', mode: '4v4', map: 'Bermuda', slots: 10, totalSlots: 16, hot: true }
    ]
  }
];

const winners = [
  { name: 'Rahul', game: 'BGMI', amount: '₹2000', rank: '🥇' },
  { name: 'Aman', game: 'Free Fire', amount: '₹1000', rank: '🥈' },
  { name: 'Siddharth', game: 'BGMI', amount: '₹500', rank: '🥉' },
  { name: 'Vikram', game: 'BGMI', amount: '₹300', rank: '4th' }
];

// Router State
let currentPath = window.location.pathname;

const HomePage = () => {
  const allTournaments = games.flatMap(g => g.tournaments.map(t => ({ ...t, gameName: g.name })));
  const liveTournaments = allTournaments.filter(t => t.hot).slice(0, 3);

  return `
    <!-- 1. HERO SECTION -->
    <section class="hero fade-in" style="background-image: url('/images/hero2.png');">
      <div class="container">
        <div class="hero-content">
          <h1 style="font-size: 5rem; line-height: 1.1; margin-bottom: 25px;">Play. Compete.<br><span style="color: var(--champagne);">Win Real Cash.</span></h1>
          <p style="font-size: 1.4rem; color: var(--text-secondary); margin-bottom: 40px; font-weight: 500;">
            Join tournaments, showcase your skills, and earn rewards instantly.
          </p>
          <div style="display: flex; gap: 20px;">
            <button class="btn-primary" onclick="navigate('/games')">
                Join Match
            </button>
            <button class="btn-secondary" onclick="navigate('/games')">
                Browse Games
            </button>
          </div>
        </div>
      </div>
    </section>

    <div class="container">
      <!-- 2. FEATURED GAMES SECTION -->
      <div class="section-title">
        <p>Live Action</p>
        <h2>Featured Games</h2>
      </div>
      
      <div class="games-grid">
        ${games.map(game => `
          <div class="game-card fade-in" onclick="navigate('/game/${game.id}')">
            <img src="${game.image}" alt="${game.name}" class="game-image">
            <div class="game-overlay">
              <div style="display: flex; justify-content: space-between; align-items: center; width: 100%; margin-bottom: 10px;">
                <h3>${game.name}</h3>
                <span style="color: var(--champagne); font-weight: 600; font-size: 0.8rem; background: rgba(0,0,0,0.5); padding: 5px 10px; border-radius: 4px;">
                    <i data-lucide="zap" style="width: 14px; vertical-align: middle;"></i> ${game.players} Active
                </span>
              </div>
              <button class="btn-primary" style="width: fit-content; padding: 10px 20px;">Play Now</button>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- 3. LIVE TOURNAMENTS SECTION -->
      <div class="section-title">
        <p>Limited Slots</p>
        <h2>🏆 Live Tournaments</h2>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 30px; margin-bottom: 80px;">
        ${liveTournaments.map(t => `
          <div class="glass-panel fade-in" style="padding: 30px; position: relative; border: 1px solid var(--glass-border);">
            <span class="badge-hot" style="position: absolute; top: 20px; right: 20px;"><i data-lucide="flame"></i> Filling Fast 🔥</span>
            
            <div style="margin-bottom: 25px;">
                <h4 style="margin: 0; font-size: 1.5rem; color: var(--champagne);">${t.gameName}</h4>
                <p style="margin: 0; color: var(--text-secondary); font-size: 1rem;">${t.name}</p>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 25px;">
                <div class="glass-panel" style="padding: 15px; background: rgba(255,255,255,0.03);">
                    <p style="font-size: 0.75rem; color: var(--text-secondary); text-transform: uppercase;">Entry Fee</p>
                    <h3 style="margin: 0; font-size: 1.4rem;">${t.fee}</h3>
                </div>
                <div class="glass-panel" style="padding: 15px; background: rgba(255,255,255,0.03);">
                    <p style="font-size: 0.75rem; color: var(--text-secondary); text-transform: uppercase;">Prize Pool</p>
                    <h3 style="margin: 0; font-size: 1.4rem; color: var(--success);">${t.prize}</h3>
                </div>
            </div>

            <div style="display: flex; flex-direction: column; gap: 15px; margin-bottom: 25px;">
                <div style="display: flex; justify-content: space-between; font-size: 0.95rem;">
                    <span><i data-lucide="clock" style="width: 14px; vertical-align: middle;"></i> Match Time: <b>${t.time}</b></span>
                    <span><i data-lucide="users" style="width: 14px; vertical-align: middle;"></i> Slots: <b>${t.slots}/${t.totalSlots}</b></span>
                </div>
                <div class="progress-container">
                    <div class="progress-bar" style="width: ${(t.slots / t.totalSlots) * 100}%"></div>
                </div>
                <div class="countdown" style="text-align: center; font-size: 1.2rem;">
                  <i data-lucide="timer" style="width: 18px; vertical-align: middle;"></i> ⏳ 01:22:45
                </div>
            </div>

            <button class="btn-primary" style="width: 100%; justify-content: center; font-size: 1.1rem;" 
              onclick="window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent('Hi, I want to join the ' + '${t.name}' + ' tournament in ' + '${t.gameName}' + '.'))">
              Join Now
            </button>
          </div>
        `).join('')}
      </div>

      <!-- 4. WINNERS SECTION -->
      <div style="max-width: 800px; margin: 0 auto 100px;">
        <div class="section-title">
            <p>Trust & Glory</p>
            <h2>💰 Recent Winners</h2>
        </div>
        <div style="display: flex; flex-direction: column; gap: 15px;">
            ${winners.map(w => `
                <div class="winner-card fade-in" style="background: rgba(247, 231, 206, 0.05); border: 1px solid rgba(247, 231, 206, 0.1);">
                    <div style="display: flex; align-items: center; gap: 20px;">
                        <span style="font-size: 2rem;">${w.rank}</span>
                        <div>
                            <h4 style="margin: 0; font-size: 1.2rem;">${w.name}</h4>
                            <p style="margin: 0; font-size: 0.9rem; color: var(--text-secondary);">Game: ${w.game}</p>
                        </div>
                    </div>
                    <div style="text-align: right;">
                        <p style="margin: 0; font-size: 0.8rem; color: var(--text-secondary);">Amount Won</p>
                        <h3 style="margin: 0; color: var(--champagne); font-size: 1.5rem;">${w.amount}</h3>
                    </div>
                </div>
            `).join('')}
        </div>
      </div>
    </div>
  `;
};

const GamePage = (gameId) => {
  const game = games.find(g => g.id === gameId);
  if (!game) return `<h1>Game Not Found</h1>`;

  return `
    <div class="container" style="padding: 60px 0;">
      <div style="display: flex; align-items: center; gap: 20px; margin-bottom: 40px;">
        <button class="btn-secondary" onclick="navigate('/')" style="padding: 8px 16px;">
          <i data-lucide="arrow-left" style="width: 18px;"></i> Back
        </button>
        <h1 style="margin: 0;">${game.name} Tournaments</h1>
      </div>

      <div style="display: grid; gap: 20px;">
        ${game.tournaments.map(t => `
          <div class="glass-panel" style="padding: 30px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 20px;">
            <div style="display: flex; gap: 30px; align-items: center;">
              <div style="background: var(--forest-lighter); padding: 15px; border-radius: 8px; text-align: center; min-width: 100px;">
                <p style="font-size: 0.8rem; text-transform: uppercase; color: var(--champagne);">Prize Pool</p>
                <h2 style="margin: 0; font-size: 1.5rem;">${t.prize}</h2>
              </div>
              <div>
                <h3 style="margin-bottom: 5px;">${t.name}</h3>
                <div style="display: flex; gap: 20px; color: var(--text-secondary); font-size: 0.9rem;">
                  <span><i data-lucide="calendar" style="width: 14px; vertical-align: middle;"></i> ${t.date} | ${t.time}</span>
                  <span><i data-lucide="map" style="width: 14px; vertical-align: middle;"></i> ${t.map}</span>
                </div>
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 30px;">
              <div>
                <p style="font-size: 0.8rem; color: var(--text-secondary);">Entry Fee</p>
                <h4 style="color: var(--champagne); font-size: 1.2rem;">${t.fee}</h4>
              </div>
              <button class="btn-primary" 
                onclick="window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent('Hi, I want to join the ' + '${t.name}' + ' tournament.'))">
                Join Now
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
};

const RegistrationPage = (tournamentId) => {
  return `
    <div class="container" style="max-width: 600px; padding: 100px 0;">
      <div class="glass-panel" style="padding: 40px; border: 1px solid var(--champagne-muted);">
        <h2 style="margin-bottom: 30px; text-align: center;">Join Tournament</h2>
        <form id="reg-form" onsubmit="handleRegistration(event)">
          <div style="margin-bottom: 20px;">
            <label style="display: block; margin-bottom: 10px; color: var(--text-secondary);">In-Game Name</label>
            <input type="text" required style="width: 100%; background: var(--forest-lighter); border: 1px solid var(--glass-border); padding: 12px; border-radius: 4px; color: white;">
          </div>
          <div style="margin-bottom: 20px;">
            <label style="display: block; margin-bottom: 10px; color: var(--text-secondary);">Game ID</label>
            <input type="text" required style="width: 100%; background: var(--forest-lighter); border: 1px solid var(--glass-border); padding: 12px; border-radius: 4px; color: white;">
          </div>
          <button type="submit" class="btn-primary" style="width: 100%; justify-content: center; font-size: 1.2rem;">Complete Registration</button>
        </form>
      </div>
    </div>
  `;
};

const DashboardPage = () => {
  return `
      <div class="container" style="padding: 60px 0;">
        <h1 style="margin-bottom: 40px;">Player Profile</h1>
        <div style="display: grid; grid-template-columns: 1fr 3fr; gap: 30px;">
            <div class="glass-panel" style="padding: 30px; border: 1px solid var(--glass-border);">
                <div style="text-align: center; margin-bottom: 30px;">
                    <div style="width: 80px; height: 80px; background: var(--gold-gradient); border-radius: 50%; margin: 0 auto 15px; display: flex; align-items: center; justify-content: center;">
                        <i data-lucide="user" style="color: var(--deep-forest); width: 40px; height: 40px;"></i>
                    </div>
                    <h3>Gamer_Pro</h3>
                    <p style="color: var(--text-secondary);">Rank: Elite</p>
                </div>
                <div style="display: flex; flex-direction: column; gap: 15px;">
                    <div style="display: flex; justify-content: space-between; padding-bottom: 10px; border-bottom: 1px solid var(--glass-border);">
                        <span>Matches</span>
                        <span style="color: var(--champagne);">42</span>
                    </div>
                    <div style="display: flex; justify-content: space-between;">
                        <span>Earnings</span>
                        <span style="color: var(--success);">₹8,400</span>
                    </div>
                </div>
            </div>
            
            <div>
                <h2 style="margin-bottom: 20px;">Recent History</h2>
                <div class="glass-panel" style="padding: 20px; text-align: center; color: var(--text-secondary); opacity: 0.7;">
                    <p>No recent activity found.</p>
                </div>
            </div>
        </div>
      </div>
    `;
};

// Router Logic
window.navigate = (path) => {
  window.history.pushState({}, '', path);
  render();
};

window.handleRegistration = (e) => {
  e.preventDefault();
  alert('Match Registered! Room ID and Password will be sent via SMS/WhatsApp.');
  navigate('/dashboard');
};

const render = () => {
  const path = window.location.pathname;
  const routerView = document.getElementById('router-view');

  if (path === '/') {
    routerView.innerHTML = HomePage();
  } else if (path === '/games') {
    routerView.innerHTML = `
        <div class="container" style="padding: 80px 0;">
            <div class="section-title">
                <p>Action Ready</p>
                <h2>Choose Your Field</h2>
            </div>
            <div class="games-grid">
                ${games.map(game => `
                <div class="game-card fade-in" onclick="navigate('/game/${game.id}')">
                    <img src="${game.image}" alt="${game.name}" class="game-image">
                    <div class="game-overlay">
                    <h3>${game.name}</h3>
                    <button class="btn-primary" style="width: fit-content;">View Matches</button>
                    </div>
                </div>
                `).join('')}
            </div>
        </div>
    `;
  } else if (path.startsWith('/game/')) {
    const gameId = path.split('/')[2];
    routerView.innerHTML = GamePage(gameId);
  } else if (path.startsWith('/register/')) {
    const tId = path.split('/')[2];
    routerView.innerHTML = RegistrationPage(tId);
  } else if (path === '/dashboard') {
    routerView.innerHTML = DashboardPage();
  } else {
    routerView.innerHTML = `<h1>404 - Not Found</h1>`;
  }

  // Re-initialize icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  window.scrollTo(0, 0);
};

// Intercept clicks on links
document.body.addEventListener('click', e => {
  if (e.target.matches('[data-link]')) {
    e.preventDefault();
    navigate(e.target.getAttribute('href'));
  }
});

// Handle browser back/forward
window.addEventListener('popstate', render);

// Initial render
render();
