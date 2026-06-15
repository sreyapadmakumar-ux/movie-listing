// CONFIGURATION ENGINE - Short absolute API Key setup
const API_KEY = '4f06adf6dea1c7ec1e16c82e50577014';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_URL = 'https://image.tmdb.org/t/p/w500';

// Core Layout DOM Containers
const trendingGrid = document.getElementById('trending-grid');
const continueGrid = document.getElementById('continue-grid');
const topRatedGrid = document.getElementById('top-rated-grid');
const bookmarkSidebarGrid = document.getElementById('bookmark-sidebar-grid');
const searchGrid = document.getElementById('search-grid');
const searchSection = document.getElementById('search-section');

// Dynamic Text Hook Nodes
const trendingTitleNode = document.getElementById('trending-title-node');
const lowerGridTitle = document.getElementById('lower-grid-title');

// Initialization Boot Cycle
document.addEventListener('DOMContentLoaded', () => {
    triggerDefaultDataDashboard();
    setupSystemSearchEngine();
    setupDynamicGenreFilters();
    setupInteractiveNavigationButtons();
    setupModalAuthenticationLogic();
});

// Safe HTTP Fetch Pipeline Engine
async function fetchAPI(endpoint) {
    try {
        const glue = endpoint.includes('?') ? '&' : '?';
        const res = await fetch(`${BASE_URL}${endpoint}${glue}api_key=${API_KEY}`);
        if(!res.ok) return null;
        return await res.json();
    } catch (e) {
        console.error("Transmission Interruption Fault:", e);
        return null;
    }
}

// Primary Data Multi-threading Processor Loader
async function triggerDefaultDataDashboard() {
    // Fetch and paint multi-tier grids concurrently with Indian Regional parameters
    const trending = await fetchAPI('/trending/movie/week?region=IN');
    if(trending && trending.results) {
        trendingGrid.innerHTML = '';
        trending.results.slice(0, 2).forEach(m => {
            trendingGrid.appendChild(buildMovieCard(m, 'trending'));
        });
    }

    const activeView = await fetchAPI('/movie/now_playing?region=IN');
    if(activeView && activeView.results) {
        continueGrid.innerHTML = '';
        activeView.results.slice(5, 8).forEach((m, i) => {
            const steps = [82, 44, 15];
            const card = document.createElement('div');
            card.className = 'movie-card-glow relative h-36 rounded-xl overflow-hidden bg-cover bg-center cursor-pointer';
            card.style.backgroundImage = `linear-gradient(180deg, rgba(0,0,0,0) 40%, #13121a 100%), url('${IMAGE_URL}${m.backdrop_path || m.poster_path}')`;
            card.innerHTML = `
                <div class="absolute inset-0 flex items-center justify-center text-white text-lg"><div class="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-[#ff2134] transition"><i class="fa-solid fa-play ml-0.5"></i></div></div>
                <div class="absolute bottom-3 left-3 right-3">
                    <h4 class="text-xs font-semibold truncate">${m.title}</h4>
                    <div class="w-full h-1 bg-white/20 rounded-full mt-2"><div class="h-full bg-[#ff2134] rounded-full" style="width: ${steps[i]}%"></div></div>
                </div>`;
            continueGrid.appendChild(card);
        });
    }

    const top = await fetchAPI('/movie/top_rated?region=IN');
    if(top && top.results) {
        topRatedGrid.innerHTML = '';
        top.results.slice(0, 4).forEach(m => {
            topRatedGrid.appendChild(buildMovieCard(m, 'standard'));
        });
    }

    const popular = await fetchAPI('/movie/upcoming?region=IN');
    if(popular && popular.results) {
        bookmarkSidebarGrid.innerHTML = '';
        popular.results.slice(0, 2).forEach(m => {
            const card = document.createElement('div');
            card.className = 'movie-card-glow relative h-24 rounded-xl overflow-hidden bg-cover bg-center p-3 flex flex-col justify-end cursor-pointer';
            card.style.backgroundImage = `linear-gradient(180deg, rgba(0,0,0,0.1) 20%, rgba(0,0,0,0.85) 100%), url('${IMAGE_URL}${m.backdrop_path || m.poster_path}')`;
            card.innerHTML = `<div class="absolute top-2 left-2 bg-black/60 text-[10px] text-yellow-500 font-bold px-1.5 py-0.5 rounded">⭐ ${m.vote_average.toFixed(1)}</div><h4 class="text-xs font-semibold truncate">${m.title}</h4>`;
            bookmarkSidebarGrid.appendChild(card);
        });
    }
}

// Card Element Blueprint Compiler Injection
function buildMovieCard(movie, type) {
    const path = movie.poster_path || movie.backdrop_path;
    const el = document.createElement('div');
    
    if(type === 'trending') {
        el.className = 'movie-card-glow relative h-60 rounded-xl overflow-hidden bg-cover bg-center p-5 flex flex-col justify-end cursor-pointer';
        el.style.backgroundImage = `linear-gradient(180deg, rgba(0,0,0,0) 30%, #13121a 100%), url('${IMAGE_URL}${path}')`;
        el.innerHTML = `
            <div class="text-xs text-gray-400 mb-1">${movie.release_date ? movie.release_date.substring(0,4) : '2026'} • ⭐ ${movie.vote_average.toFixed(1)}</div>
            <h3 class="text-lg font-bold truncate mb-3">${movie.title || movie.name}</h3>
            <div class="flex gap-3"><button class="bg-[#ff2134] text-white px-4 py-1.5 rounded-full text-xs font-bold hover:bg-red-600 transition">Watch Now</button><button class="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-xs hover:bg-white/40"><i class="fa-solid fa-plus"></i></button></div>`;
    } else {
        el.className = 'movie-card-glow relative h-44 rounded-xl overflow-hidden bg-cover bg-center p-3 flex flex-col justify-end cursor-pointer';
        el.style.backgroundImage = `linear-gradient(180deg, rgba(0,0,0,0) 50%, #13121a 100%), url('${IMAGE_URL}${path}')`;
        el.innerHTML = `<div class="absolute top-2 left-2 bg-black/60 text-[10px] text-yellow-500 font-bold px-1.5 py-0.5 rounded">⭐ ${m = movie.vote_average ? movie.vote_average.toFixed(1) : '8.0'}</div><h4 class="text-xs font-semibold truncate">${movie.title || movie.name}</h4>`;
    }
    return el;
}

// Comprehensive Malayalam & Indian Regional Search Engine Controller
function setupSystemSearchEngine() {
    let clearTimer;
    const input = document.getElementById('main-search-input');
    
    input.addEventListener('input', (e) => {
        clearTimeout(clearTimer);
        const query = e.target.value.trim();
        
        if(query.length === 0) {
            searchSection.classList.add('hidden');
            return;
        }

        clearTimer = setTimeout(async () => {
            // Injecting regional parameters ensuring Malayalam/Indian queries match perfectly
            const data = await fetchAPI(`/search/movie?query=${encodeURIComponent(query)}&include_adult=false&region=IN`);
            if(!data || !data.results || data.results.length === 0) return;

            searchSection.classList.remove('hidden');
            searchGrid.innerHTML = '';

            data.results.slice(0, 8).forEach(m => {
                if(!m.poster_path && !m.backdrop_path) return;
                searchGrid.appendChild(buildMovieCard(m, 'standard'));
            });
        }, 300);
    });

    document.getElementById('clear-search-btn').addEventListener('click', () => {
        input.value = '';
        searchSection.classList.add('hidden');
    });
}

// Core Genre Mutation Filter System
function setupDynamicGenreFilters() {
    const chips = document.querySelectorAll('.genre-tag');
    chips.forEach(c => {
        c.addEventListener('click', async () => {
            chips.forEach(chip => { chip.className = "genre-tag bg-[#13121a] text-gray-400 text-xs px-3 py-2 rounded-full hover:text-white cursor-pointer"; });
            c.className = "genre-tag bg-[#ff2134] text-white text-xs px-3 py-2 rounded-full cursor-pointer";
            
            const id = c.getAttribute('data-genre');
            const data = await fetchAPI(`/discover/movie?with_genres=${id}&region=IN`);
            if(!data || !data.results) return;

            lowerGridTitle.innerHTML = `Genre: ${c.innerText} Matches`;
            topRatedGrid.innerHTML = '';
            data.results.slice(0, 4).forEach(m => {
                topRatedGrid.appendChild(buildMovieCard(m, 'standard'));
            });
        });
    });
}

// Interactive Menu and Provider Button Controller Router
function setupInteractiveNavigationButtons() {
    // Left Channel Stream Provider switching triggers
    document.querySelectorAll('.dock-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.dock-btn').forEach(b => b.className = "dock-btn text-gray-500 text-xl cursor-pointer p-2 rounded-lg hover:text-white");
            btn.className = "dock-btn text-white text-xl cursor-pointer p-2 rounded-lg bg-red-600/20";
            const s = btn.getAttribute('data-stream');
            trendingTitleNode.innerText = `Trending Channel: ${s.toUpperCase()}`;
            
            if(s === 'netflix') triggerDefaultDataDashboard();
            else fetchMoviesFeedMock('/movie/popular', '/movie/upcoming');
        });
    });

    // Sidebar Views Tab Switches logic
    document.querySelectorAll('.sidebar-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.sidebar-btn').forEach(b => b.className = "sidebar-btn flex items-center gap-3 cursor-pointer hover:text-white");
            btn.className = "sidebar-btn text-white font-semibold flex items-center gap-3 cursor-pointer";
            const v = btn.getAttribute('data-view');
            
            if(v === 'top_rated') fetchMoviesFeedMock('/movie/top_rated', '/movie/upcoming');
            else if(v === 'discovery') fetchMoviesFeedMock('/movie/upcoming', '/movie/now_playing');
            else triggerDefaultDataDashboard();
        });
    });

    // Content Category Sub-Tabs Toggles
    document.querySelectorAll('.sub-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.sub-link').forEach(l => l.className = "sub-link hover:text-white");
            link.className = "sub-link text-white border-b-2 border-white pb-1";
            const t = link.getAttribute('data-type');
            
            if(t === 'tv' || t === 'anime') {
                trendingTitleNode.innerText = "Popular TV Series Streams";
                lowerGridTitle.innerText = "Top Rated Shows";
                fetchMoviesFeedMock('/tv/popular', '/tv/top_rated');
            } else {
                trendingTitleNode.innerText = "Trending Movies";
                lowerGridTitle.innerText = "Top Rated Matches";
                triggerDefaultDataDashboard();
            }
        });
    });
}

// Helper query workflow router for structural menu items
async function fetchMoviesFeedMock(trend, low) {
    const t = await fetchAPI(`${trend}?region=IN`);
    if(t && t.results) { trendingGrid.innerHTML = ''; t.results.slice(0,2).forEach(m => trendingGrid.appendChild(buildMovieCard(m, 'trending'))); }
    const l = await fetchAPI(`${low}?region=IN`);
    if(l && l.results) { topRatedGrid.innerHTML = ''; l.results.slice(0,4).forEach(m => topRatedGrid.appendChild(buildMovieCard(m, 'standard'))); }
}

// User Profile Authorization Interface Modal Manager
function setupModalAuthenticationLogic() {
    const overlay = document.getElementById('login-modal-overlay');
    const btn = document.getElementById('header-login-btn');
    const form = document.getElementById('system-login-form');

    const logoutAction = () => {
        document.getElementById('avatar-initial-node').innerText = "?";
        document.getElementById('avatar-initial-node').style.backgroundColor = "var(--accent-red)";
        document.getElementById('profile-name-node').innerText = "Guest User";
        document.getElementById('profile-email-node').innerText = "Please log in";
        btn.innerText = "Login";
    };

    btn.addEventListener('click', () => {
        if(btn.innerText === 'Login') overlay.classList.remove('hidden-modal');
        else logoutAction();
    });

    document.getElementById('sidebar-logout-trigger').addEventListener('click', logoutAction);
    document.getElementById('close-modal-icon').addEventListener('click', () => overlay.classList.add('hidden-modal'));

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const rawMail = document.getElementById('auth-email-input').value.trim();
        const parsedUser = rawMail.split('@')[0];
        
        const hexCodes = ['#2ecc71', '#3498db', '#9b59b6', '#e67e22', '#f1c40f'];
        const selectedColor = hexCodes[Math.floor(Math.random() * hexCodes.length)];

        document.getElementById('avatar-initial-node').innerText = parsedUser.charAt(0);
        document.getElementById('avatar-initial-node').style.backgroundColor = selectedColor;
        document.getElementById('profile-name-node').innerText = parsedUser;
        document.getElementById('profile-email-node').innerText = rawMail;
        
        btn.innerText = "Logout";
        form.reset();
        overlay.classList.add('hidden-modal');
    });
}