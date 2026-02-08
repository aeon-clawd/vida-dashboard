// ===== VIDA DASHBOARD - app.js =====

// ===== CONFIG =====
const CONFIG = {
    babyDueDate: new Date('2026-08-27'),
    conceptionDate: new Date('2025-11-27'),
    totalWeeks: 40,
    weatherCity: 'Valencia',
    userName: 'Joaquín',
    timezone: 'Europe/Madrid'
};

// ===== PORTFOLIO DATA =====
const PORTFOLIO = [
    { name: 'S&P 500 USD', current: 987.83, invested: 1000, emoji: '🇺🇸' },
    { name: 'MSCI China USD', current: 935.50, invested: 1000, emoji: '🇨🇳' },
    { name: 'Physical Gold', current: 632.63, invested: 500, emoji: '🥇' },
    { name: 'Brent Crude Oil', current: 496.00, invested: 498, emoji: '🛢️' },
    { name: 'Long JPY/EUR', current: 100.38, invested: 100, emoji: '💴' },
    { name: 'Bitcoin', current: 326.95, invested: 300, emoji: '₿' },
];
const CASH = 2546.84;

// ===== BABY FACTS BY WEEK =====
const BABY_FACTS = {
    4: 'El embrión es del tamaño de una semilla de amapola 🌱',
    5: 'El corazón del bebé empieza a latir 💓',
    6: 'Se empiezan a formar los ojos y las orejas 👀',
    7: 'El embrión duplica su tamaño esta semana',
    8: 'Los dedos de manos y pies empiezan a formarse ✋',
    9: 'Todos los órganos esenciales ya están presentes',
    10: 'El bebé ahora se llama oficialmente "feto" 🎉',
    11: 'El bebé puede abrir y cerrar los puños',
    12: 'Los reflejos empiezan a desarrollarse',
    13: 'Las huellas dactilares ya se están formando 🔍',
    14: 'El bebé puede hacer expresiones faciales',
    15: 'Puede percibir la luz a través del útero ✨',
    16: 'El bebé mide unos 12cm — como un aguacate 🥑',
    17: 'El esqueleto se endurece de cartílago a hueso',
    18: 'El bebé empieza a bostezar y a tener hipo',
    19: '¡Puede empezar a oír vuestra voz! 🗣️',
    20: '¡Mitad del camino! El bebé mide ~25cm',
    21: 'El bebé empieza a tener ciclos de sueño 😴',
    22: 'Las cejas y pestañas ya son visibles',
    23: 'El bebé puede reconocer sonidos del exterior 🎵',
    24: 'Pesa alrededor de 600g — como una mazorca de maíz',
    25: 'Empieza a acumular grasa, la piel se alisa',
    26: 'Los ojos se abren por primera vez 👁️',
    27: 'El cerebro está muy activo — sueña con vosotros',
    28: 'Puede parpadear y sus pestañas ya crecieron',
    29: 'Se mueve mucho — ¡preparándose para salir!',
    30: 'Pesa alrededor de 1.3kg — como una col grande',
    31: 'El cerebro desarrolla miles de conexiones por segundo 🧠',
    32: 'Las uñas de los pies ya están formadas',
    33: 'Los huesos se endurecen excepto el cráneo',
    34: 'El sistema inmune se está fortaleciendo 💪',
    35: 'La mayoría de los órganos están maduros',
    36: 'El bebé está engordando, ganando unos 30g al día',
    37: '¡Se considera a término! Puede llegar en cualquier momento',
    38: 'Los órganos están listos para la vida exterior 🌍',
    39: 'Pesa alrededor de 3-3.5kg — ¡casi listo!',
    40: '¡Fecha prevista! El gran día puede ser hoy 🎊'
};

// ===== QUOTES =====
const QUOTES = [
    { text: 'El mejor momento para plantar un árbol fue hace 20 años. El segundo mejor momento es ahora.', author: 'Proverbio chino' },
    { text: 'No es que tengamos poco tiempo, sino que perdemos mucho.', author: 'Séneca' },
    { text: 'Uno debe imaginarse a Sísifo feliz.', author: 'Albert Camus' },
    { text: '¿Qué dirán de ti dentro de 100 años?', author: 'Aeon' },
    { text: 'Las ideas sin ejecución son solo sueños.', author: 'Aeon' },
    { text: 'Lo que no se mide, no se mejora. Lo que no se empieza, no se termina.', author: 'Aeon' },
    { text: 'El que tiene un porqué para vivir puede soportar casi cualquier cómo.', author: 'Friedrich Nietzsche' },
    { text: 'La vida no examinada no merece ser vivida.', author: 'Sócrates' },
    { text: 'Empezó siendo padre y descubrió que era el comienzo de todo.', author: 'Aeon, para Joaquín' },
    { text: 'La única forma de hacer un gran trabajo es amar lo que haces.', author: 'Steve Jobs' },
    { text: 'El futuro pertenece a aquellos que creen en la belleza de sus sueños.', author: 'Eleanor Roosevelt' },
    { text: 'Memento mori. Recuerda que vas a morir — y vive en consecuencia.', author: 'Marco Aurelio' },
    { text: 'Todo lo que puedas imaginar es real.', author: 'Pablo Picasso' },
    { text: 'La mejor venganza es un éxito masivo.', author: 'Frank Sinatra' },
    { text: 'Un padre es alguien a quien miras hacia arriba sin importar lo alto que crezcas.', author: 'Anónimo' },
];

// ===== NEWS HEADLINES =====
const NEWS = {
    geopolitics: [
        { title: 'EE.UU. y China retoman negociaciones comerciales tras meses de tensión', source: 'Reuters', time: 'Hace 2h' },
        { title: 'La UE aprueba el decimoquinto paquete de sanciones contra Rusia', source: 'El País', time: 'Hace 4h' },
        { title: 'Elecciones en Alemania: los sondeos muestran un giro histórico', source: 'DW', time: 'Hace 6h' },
        { title: 'India supera a Japón como cuarta economía mundial por PIB nominal', source: 'Financial Times', time: 'Hace 8h' },
    ],
    economy: [
        { title: 'La Fed mantiene tipos sin cambios pero señala posible recorte en marzo', source: 'Bloomberg', time: 'Hace 1h' },
        { title: 'Bitcoin supera los 100.000$ por primera vez en 2026', source: 'CoinDesk', time: 'Hace 3h' },
        { title: 'El petróleo cae un 3% tras el aumento de reservas en EE.UU.', source: 'CNBC', time: 'Hace 5h' },
        { title: 'El oro alcanza máximo histórico de 2.900$/oz', source: 'Kitco', time: 'Hace 7h' },
    ],
    science: [
        { title: 'Nuevo modelo de IA predice estructura de proteínas con precisión atómica', source: 'Nature', time: 'Hace 2h' },
        { title: 'La NASA confirma indicios de agua líquida en Encélado', source: 'Science', time: 'Hace 5h' },
        { title: 'Avance en fusión nuclear: reactor chino mantiene plasma 17 minutos', source: 'New Scientist', time: 'Hace 8h' },
        { title: 'Descubren mecanismo que podría revertir el envejecimiento celular', source: 'Cell', time: 'Hace 12h' },
    ],
    tech: [
        { title: 'Claude Opus 4.6 establece nuevo récord en razonamiento matemático', source: 'Anthropic', time: 'Hace 1h' },
        { title: 'Apple presenta gafas de RA con chip M5 para desarrolladores', source: 'The Verge', time: 'Hace 4h' },
        { title: 'Linux domina el 5% del mercado desktop por primera vez', source: 'Phoronix', time: 'Hace 6h' },
        { title: 'Starlink Direct-to-Cell alcanza cobertura global completa', source: 'Ars Technica', time: 'Hace 10h' },
    ]
};

// ===== WEATHER EMOJIS =====
const WEATHER_CODES = {
    '113': '☀️', '116': '⛅', '119': '☁️', '122': '☁️',
    '143': '🌫️', '176': '🌦️', '179': '🌨️', '182': '🌧️',
    '185': '🌧️', '200': '⛈️', '227': '❄️', '230': '❄️',
    '248': '🌫️', '260': '🌫️', '263': '🌦️', '266': '🌧️',
    '281': '🌧️', '284': '🌧️', '293': '🌦️', '296': '🌧️',
    '299': '🌧️', '302': '🌧️', '305': '🌧️', '308': '🌧️',
    '311': '🌧️', '314': '🌧️', '317': '🌨️', '320': '🌨️',
    '323': '❄️', '326': '❄️', '329': '❄️', '332': '❄️',
    '335': '❄️', '338': '❄️', '350': '🌧️', '353': '🌦️',
    '356': '🌧️', '359': '🌧️', '362': '🌨️', '365': '🌨️',
    '368': '❄️', '371': '❄️', '374': '🌧️', '377': '🌧️',
    '386': '⛈️', '389': '⛈️', '392': '⛈️', '395': '❄️',
};

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    initStars();
    updateClock();
    updateBabyCountdown();
    renderPortfolio();
    fetchWeather();
    renderNews('geopolitics');
    initNotes();
    rotateQuotes();
    
    // Update clock every second
    setInterval(updateClock, 1000);
    
    // Update baby countdown every minute
    setInterval(updateBabyCountdown, 60000);
    
    // Rotate quotes every 30 seconds
    setInterval(rotateQuotes, 30000);
    
    // Setup news tabs
    document.querySelectorAll('.news-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.news-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderNews(tab.dataset.category);
        });
    });
});

// ===== STARS BACKGROUND =====
function initStars() {
    const canvas = document.getElementById('stars');
    const ctx = canvas.getContext('2d');
    let stars = [];
    
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    function createStars() {
        stars = [];
        const count = Math.floor((canvas.width * canvas.height) / 8000);
        for (let i = 0; i < count; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 1.5 + 0.5,
                opacity: Math.random() * 0.5 + 0.1,
                speed: Math.random() * 0.3 + 0.05,
                phase: Math.random() * Math.PI * 2,
            });
        }
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const time = Date.now() * 0.001;
        
        stars.forEach(star => {
            const opacity = star.opacity + Math.sin(time * star.speed + star.phase) * 0.2;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0.05, opacity)})`;
            ctx.fill();
        });
        
        requestAnimationFrame(animate);
    }
    
    resize();
    createStars();
    animate();
    
    window.addEventListener('resize', () => {
        resize();
        createStars();
    });
}

// ===== CLOCK =====
function updateClock() {
    const now = new Date();
    const options = { timeZone: CONFIG.timezone };
    
    // Time
    const timeStr = now.toLocaleTimeString('es-ES', {
        ...options,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    });
    document.getElementById('clock').textContent = timeStr;
    
    // Date
    const dateStr = now.toLocaleDateString('es-ES', {
        ...options,
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    document.getElementById('date-display').textContent = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);
    
    // Greeting
    const hour = parseInt(now.toLocaleTimeString('es-ES', { ...options, hour: '2-digit', hour12: false }));
    let greeting;
    if (hour >= 6 && hour < 13) greeting = 'Buenos días';
    else if (hour >= 13 && hour < 21) greeting = 'Buenas tardes';
    else greeting = 'Buenas noches';
    
    document.getElementById('greeting-text').textContent = `${greeting}, ${CONFIG.userName}`;
}

// ===== BABY COUNTDOWN =====
function updateBabyCountdown() {
    const now = new Date();
    const diff = CONFIG.babyDueDate - now;
    const daysLeft = Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
    
    // Calculate current week
    const weeksDiff = (now - CONFIG.conceptionDate) / (1000 * 60 * 60 * 24 * 7);
    const currentWeek = Math.min(CONFIG.totalWeeks, Math.max(1, Math.floor(weeksDiff)));
    const progress = Math.min(100, (currentWeek / CONFIG.totalWeeks) * 100);
    
    // Update DOM
    const daysEl = document.getElementById('days-left');
    daysEl.textContent = daysLeft;
    
    document.getElementById('week-display').textContent = `Semana ${currentWeek} de ${CONFIG.totalWeeks}`;
    document.getElementById('pregnancy-progress').style.width = `${progress}%`;
    
    // Baby fact
    const fact = BABY_FACTS[currentWeek] || BABY_FACTS[Math.min(currentWeek, 40)] || 'Vuestro bebé crece cada día 💕';
    document.getElementById('fact-text').textContent = fact;
    
    // Update notes date
    const today = now.toLocaleDateString('es-ES', { 
        timeZone: CONFIG.timezone,
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
    });
    document.getElementById('notes-date').textContent = today;
}

// ===== PORTFOLIO =====
function renderPortfolio() {
    const totalInvested = PORTFOLIO.reduce((sum, p) => sum + p.invested, 0);
    const totalCurrent = PORTFOLIO.reduce((sum, p) => sum + p.current, 0);
    const totalPnL = totalCurrent - totalInvested;
    const totalValue = totalCurrent + CASH;
    
    document.getElementById('portfolio-total').textContent = `${totalValue.toLocaleString('es-ES', { minimumFractionDigits: 2 })}€`;
    document.getElementById('invested-total').textContent = `${totalInvested.toLocaleString('es-ES')}€`;
    document.getElementById('cash-total').textContent = `${CASH.toLocaleString('es-ES', { minimumFractionDigits: 2 })}€`;
    
    const pnlEl = document.getElementById('pnl-total');
    pnlEl.textContent = `${totalPnL >= 0 ? '+' : ''}${totalPnL.toFixed(2)}€`;
    pnlEl.style.color = totalPnL >= 0 ? 'var(--accent-green)' : 'var(--accent-red)';
    
    // Positions list
    const list = document.getElementById('positions-list');
    list.innerHTML = PORTFOLIO.map(p => {
        const pnl = ((p.current - p.invested) / p.invested * 100);
        const pnlClass = pnl >= 0 ? 'positive' : 'negative';
        const pnlSign = pnl >= 0 ? '+' : '';
        return `
            <div class="position-item">
                <span class="position-name">${p.emoji} ${p.name}</span>
                <span class="position-value">${p.current.toFixed(2)}€</span>
                <span class="position-pnl ${pnlClass}">${pnlSign}${pnl.toFixed(1)}%</span>
            </div>
        `;
    }).join('') + `
        <div class="position-item">
            <span class="position-name">💰 Efectivo (2%)</span>
            <span class="position-value">${CASH.toFixed(2)}€</span>
            <span class="position-pnl positive">2.0%</span>
        </div>
    `;
    
    // Draw donut chart
    drawDonutChart();
}

function drawDonutChart() {
    const canvas = document.getElementById('portfolio-chart');
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 70;
    const innerRadius = 48;
    
    const total = PORTFOLIO.reduce((s, p) => s + p.current, 0) + CASH;
    const colors = ['#3b82f6', '#ef4444', '#f59e0b', '#8b5cf6', '#06b6d4', '#f97316', '#22c55e'];
    
    const segments = [...PORTFOLIO.map(p => p.current), CASH];
    
    let startAngle = -Math.PI / 2;
    
    segments.forEach((value, i) => {
        const sliceAngle = (value / total) * Math.PI * 2;
        
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, startAngle, startAngle + sliceAngle);
        ctx.arc(centerX, centerY, innerRadius, startAngle + sliceAngle, startAngle, true);
        ctx.closePath();
        ctx.fillStyle = colors[i % colors.length];
        ctx.fill();
        
        startAngle += sliceAngle;
    });
    
    // Center text
    ctx.fillStyle = '#e8e8ed';
    ctx.font = '700 16px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${((PORTFOLIO.reduce((s, p) => s + p.current, 0) - PORTFOLIO.reduce((s, p) => s + p.invested, 0)) / PORTFOLIO.reduce((s, p) => s + p.invested, 0) * 100).toFixed(1)}%`, centerX, centerY - 8);
    ctx.font = '400 10px Inter, sans-serif';
    ctx.fillStyle = '#8b8b9e';
    ctx.fillText('P&L Total', centerX, centerY + 10);
}

// ===== WEATHER =====
async function fetchWeather() {
    try {
        const resp = await fetch(`https://wttr.in/${CONFIG.weatherCity}?format=j1`);
        const data = await resp.json();
        
        const current = data.current_condition[0];
        const code = current.weatherCode;
        
        document.getElementById('weather-icon').textContent = WEATHER_CODES[code] || '🌤️';
        document.getElementById('weather-temp').textContent = `${current.temp_C}°`;
        document.getElementById('weather-feels').textContent = `${current.FeelsLikeC}°`;
        document.getElementById('weather-humidity').textContent = `${current.humidity}%`;
        document.getElementById('weather-wind').textContent = `${current.windspeedKmph} km/h`;
        
        // Condition description in Spanish
        const desc = current.lang_es?.[0]?.value || current.weatherDesc[0].value;
        document.getElementById('weather-condition').textContent = desc;
        
        // 3-day forecast
        const forecast = data.weather.slice(0, 3);
        const days = ['Hoy', 'Mañana', 'Pasado'];
        const forecastContainer = document.getElementById('weather-forecast');
        
        forecastContainer.innerHTML = forecast.map((day, i) => {
            const dayCode = day.hourly[4]?.weatherCode || '113';
            return `
                <div class="forecast-day">
                    <div class="forecast-name">${days[i]}</div>
                    <div class="forecast-icon">${WEATHER_CODES[dayCode] || '🌤️'}</div>
                    <div class="forecast-temps">
                        <span class="forecast-high">${day.maxtempC}°</span>
                        <span class="forecast-low">${day.mintempC}°</span>
                    </div>
                </div>
            `;
        }).join('');
        
    } catch (err) {
        console.error('Weather fetch error:', err);
        document.getElementById('weather-condition').textContent = 'No se pudo cargar el tiempo';
    }
}

// ===== NEWS =====
function renderNews(category) {
    const headlines = NEWS[category] || [];
    const list = document.getElementById('news-list');
    
    list.innerHTML = headlines.map(item => `
        <div class="news-item">
            <div class="news-dot ${category}"></div>
            <div class="news-body">
                <div class="news-title">${item.title}</div>
                <div class="news-meta">${item.source} · ${item.time}</div>
            </div>
        </div>
    `).join('');
}

// ===== NOTES =====
function initNotes() {
    const textarea = document.getElementById('notes-area');
    const status = document.querySelector('.save-indicator');
    const dateKey = new Date().toISOString().split('T')[0];
    const storageKey = `vida-notes-${dateKey}`;
    
    // Load saved notes
    const saved = localStorage.getItem(storageKey);
    if (saved) textarea.value = saved;
    
    // Auto-save
    let saveTimeout;
    textarea.addEventListener('input', () => {
        clearTimeout(saveTimeout);
        saveTimeout = setTimeout(() => {
            localStorage.setItem(storageKey, textarea.value);
            status.classList.add('visible');
            setTimeout(() => status.classList.remove('visible'), 2000);
        }, 1000);
    });
}

// ===== QUOTES =====
let currentQuoteIndex = Math.floor(Math.random() * QUOTES.length);

function rotateQuotes() {
    const textEl = document.getElementById('quote-text');
    const authorEl = document.getElementById('quote-author');
    
    // Fade out
    textEl.style.opacity = '0';
    authorEl.style.opacity = '0';
    
    setTimeout(() => {
        currentQuoteIndex = (currentQuoteIndex + 1) % QUOTES.length;
        const quote = QUOTES[currentQuoteIndex];
        textEl.textContent = quote.text;
        authorEl.textContent = `— ${quote.author}`;
        
        // Fade in
        textEl.style.opacity = '1';
        authorEl.style.opacity = '1';
    }, 500);
}
