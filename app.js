// Hymns ለእየሱስ - Ethiopian Protestant Hymns App
// Main Application Logic

class HymnsApp {
    constructor() {
        this.songs = [];
        this.favorites = new Set();
        this.currentSong = null;
        this.fontSize = 'medium';
        this.darkMode = false;
        this.language = 'am';
        this.activeFilters = {
            type: [],
            key: [],
            rhythm: []
        };
        
        this.init();
    }

    async init() {
        // Load data from localStorage
        this.loadSettings();
        this.loadFavorites();
        
        // Initialize songs database
        await this.initDatabase();
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Render initial views
        this.renderSongs();
        this.renderSingers();
        this.renderKeys();
        this.renderRhythms();
        
        // Apply saved settings
        this.applySettings();
        
        // Register service worker for offline support
        this.registerServiceWorker();
    }

    async initDatabase() {
        // Sample Ethiopian Protestant songs database
        this.songs = [
            {
                id: 1,
                title: "እግዚአብሔር መልካም ነው",
                titleEn: "God is Good",
                singer: "ዘማሪት ሩት አለሙ",
                singerEn: "Singer Ruth Alemu",
                songType: "Worship",
                key: "C",
                rhythm: "Medium",
                lyrics: `እግዚአብሔር መልካም ነው
ምሕረቱ ለዘለዓለም
በጎ ነው በጎ ነው
ፍቅሩ ዘልዓለም

በእያንዳንዱ ቀን
በእያንዳንዱ ሰዓት
እግዚአብሔር እዚህ ነው
ከእኔ ጋር

ምስጋና ይግባው
ምስጋና ይግባው
ለእግዚአብሔር ምስጋና ይግባው
ለዘለዓለም`
            },
            {
                id: 2,
                title: "ሀሌሉያ ለጌታ",
                titleEn: "Hallelujah to the Lord",
                singer: "የቤተክርስቲያን መዘምራን",
                singerEn: "Church Choir",
                songType: "Praise",
                key: "D",
                rhythm: "Fast",
                lyrics: `ሀሌሉያ ሀሌሉያ
ሀሌሉያ ለጌታ
ሀሌሉያ ሀሌሉያ
ምስጋና ለእግዚአብሔር

እርሱ ታላቅ ነው
እርሱ ኃያል ነው
እርሱ ንጉሥ ነው
ለዘለዓለም

በሰማይ እና በምድር
ሁሉም ይመስገነው
ሁሉም ይስገድለት
ለጌታችን`
            },
            {
                id: 3,
                title: "የእየሱስ ፍቅር",
                titleEn: "Love of Jesus",
                singer: "ዘማሪ ተስፋዬ ገብሩ",
                singerEn: "Singer Tesfaye Gebru",
                songType: "Devotion",
                key: "G",
                rhythm: "Slow",
                lyrics: `የእየሱስ ፍቅር ምን ያህል ጥልቅ ነው
ከባህር ጥልቀት በላይ
ከሰማይ ከፍታ በላይ
ለዘለዓለም የሚኖር

በመስቀሉ ላይ
ለእኔ ሞተ
ደሙን አፈሰሰ
ያድነኝ ዘንድ

ምስጋና ለእየሱስ
ምስጋና ለእየሱስ
ፍቅሩ ዘልዓለም
ምሕረቱ ለዘለዓለም`
            },
            {
                id: 4,
                title: "አመሰግናለሁ",
                titleEn: "I Thank You",
                singer: "ዘማሪት ብርሃን አስፋው",
                singerEn: "Singer Birhan Asfaw",
                songType: "Thanksgiving",
                key: "F",
                rhythm: "Medium",
                lyrics: `አመሰግናለሁ ጌታዬ
በሁሉም ነገር
ለምትሰጠኝ ፍቅር
ለምትሰጠኝ ሰላም

በጠዋት ጊዜ
በምሽት ጊዜ
ሁልጊዜ አመሰግናለሁ
ለምትሰጠኝ ህይወት

ምስጋና ይግባህ
ምስጋና ይግባህ
ለዘለዓለም ጌታዬ
ምስጋና ይግባህ`
            },
            {
                id: 5,
                title: "ጸሎቴን ስማ",
                titleEn: "Hear My Prayer",
                singer: "የቤተክርስቲያን መዘምራን",
                singerEn: "Church Choir",
                songType: "Intercession",
                key: "A",
                rhythm: "Slow",
                lyrics: `ጌታዬ ጸሎቴን ስማ
ልቤን ስማ
ወደ አንተ እጮኻለሁ
ምላሽ ስጠኝ

በችግር ጊዜ
በፈተና ጊዜ
አንተ ተስፋዬ ነህ
አንተ መጠጊያዬ ነህ

እርዳኝ ጌታዬ
እርዳኝ አምላኬ
አንተ ከእኔ ጋር ሁን
ለዘለዓለም`
            },
            {
                id: 6,
                title: "ቅዱስ ቅዱስ ቅዱስ",
                titleEn: "Holy Holy Holy",
                singer: "ዘማሪ ዳንኤል ተስፋዬ",
                singerEn: "Singer Daniel Tesfaye",
                songType: "Worship",
                key: "E",
                rhythm: "3/4",
                lyrics: `ቅዱስ ቅዱስ ቅዱስ
ጌታ አምላክ ሰራዊት
ሰማይና ምድር
በክብርህ ተሞልተዋል

ሆሳና በከፍታ
ሆሳና በከፍታ
የተባረከ ነው
በእግዚአብሔር ስም የሚመጣው

ቅዱስ አንተ ነህ
ቅዱስ አንተ ነህ
ለዘለዓለም ጌታ
ቅዱስ አንተ ነህ`
            },
            {
                id: 7,
                title: "እየሱስ ብርሃን ነው",
                titleEn: "Jesus is the Light",
                singer: "ዘማሪት ሄለን በየነ",
                singerEn: "Singer Helen Beyene",
                songType: "Praise",
                key: "C",
                rhythm: "4/4",
                lyrics: `እየሱስ የዓለም ብርሃን ነው
በጨለማ ውስጥ ያበራል
ተስፋችን ነው
መድኃኒታችን ነው

ወደ እርሱ ና
ብርሃን ታገኛለህ
ወደ እርሱ ና
ህይወት ታገኛለህ

እየሱስ መንገድ ነው
እየሱስ እውነት ነው
እየሱስ ህይወት ነው
ለዘለዓለም`
            },
            {
                id: 8,
                title: "በእግዚአብሔር እተማመናለሁ",
                titleEn: "I Trust in God",
                singer: "ዘማሪ አብርሃም ወልደ",
                singerEn: "Singer Abraham Wolde",
                songType: "Devotion",
                key: "B",
                rhythm: "Slow",
                lyrics: `በእግዚአብሔር እተማመናለሁ
በሁሉም ጊዜ
እርሱ ከእኔ ጋር ነው
በሁሉም ነገር

ፈተና ሲመጣ
ችግር ሲመጣ
እግዚአብሔር እዚህ ነው
እርሱ ይታደገኛል

እተማመናለሁ
እተማመናለሁ
በጌታ እተማመናለሁ
ለዘለዓለም`
            },
            {
                id: 9,
                title: "ምስጋና ለአምላክ",
                titleEn: "Thanks to God",
                singer: "የቤተክርስቲያን መዘምራን",
                singerEn: "Church Choir",
                songType: "Thanksgiving",
                key: "D",
                rhythm: "Medium",
                lyrics: `ምስጋና ለአምላክ
በሁሉም ነገር
ለምሽቱ ለጠዋቱ
ለእያንዳንዱ ቀን

ለምትሰጠን ፍቅር
ለምትሰጠን ምሕረት
ለምትሰጠን ህይወት
ምስጋና ይግባህ

ሀሌሉያ ሀሌሉያ
ምስጋና ለጌታ
ሀሌሉያ ሀሌሉያ
ለዘለዓለም`
            },
            {
                id: 10,
                title: "አድነኝ ጌታዬ",
                titleEn: "Save Me Lord",
                singer: "ዘማሪት ሳራ መንግስቱ",
                singerEn: "Singer Sara Mengistu",
                songType: "Intercession",
                key: "G",
                rhythm: "6/8",
                lyrics: `አድነኝ ጌታዬ
ከኃጢአት አድነኝ
ከክፉ አድነኝ
ከጨለማ አድነኝ

ወደ ብርሃን ውሰደኝ
ወደ እውነት ውሰደኝ
ወደ ህይወት ውሰደኝ
ጌታዬ

አንተ ብቻ ነህ
መድኃኒቴ
አንተ ብቻ ነህ
ተስፋዬ`
            },
            {
                id: 11,
                title: "ክብር ለእግዚአብሔር",
                titleEn: "Glory to God",
                singer: "ዘማሪ ሙሉጌታ አሸናፊ",
                singerEn: "Singer Mulugeta Ashenafi",
                songType: "Worship",
                key: "F",
                rhythm: "Fast",
                lyrics: `ክብር ለእግዚአብሔር በከፍታ
ሰላም በምድር ለሰው ልጆች
ክብር ለእግዚአብሔር
ለዘለዓለም

እንመስገነው እንስገድለት
እናመልከው በሁሉም ጊዜ
እግዚአብሔር ታላቅ ነው
ክቡር ነው

ሀሌሉያ ሀሌሉያ
ክብር ለእግዚአብሔር
ሀሌሉያ ሀሌሉያ
ለዘለዓለም`
            },
            {
                id: 12,
                title: "የእግዚአብሔር ቃል",
                titleEn: "Word of God",
                singer: "ዘማሪት ፀጋዬ ታደሰ",
                singerEn: "Singer Tsegaye Tadesse",
                songType: "Praise",
                key: "A",
                rhythm: "4/4",
                lyrics: `የእግዚአብሔር ቃል
ብርሃን ነው ለእግሬ
መብራት ነው ለመንገዴ
እውነት ነው

ቃሉ ህያው ነው
ቃሉ ኃያል ነው
ቃሉ ዘልዓለም ነው
ለዘለዓለም

በቃሉ እኖራለሁ
በቃሉ እመራለሁ
በቃሉ እድናለሁ
ምስጋና ለእግዚአብሔር`
            }
        ];
    }

    setupEventListeners() {
        // Bottom navigation
        document.querySelectorAll('.nav-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tab = e.currentTarget.dataset.tab;
                this.switchTab(tab);
            });
        });

        // Search
        document.getElementById('search-input').addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
        });

        // Filter button
        document.getElementById('filter-btn').addEventListener('click', () => {
            this.openFilterModal();
        });

        // Modal controls
        document.getElementById('close-modal').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('toggle-favorite').addEventListener('click', () => {
            this.toggleFavorite();
        });

        document.getElementById('close-filter-modal').addEventListener('click', () => {
            this.closeFilterModal();
        });

        document.getElementById('clear-filters').addEventListener('click', () => {
            this.clearFilters();
        });

        document.getElementById('apply-filters').addEventListener('click', () => {
            this.applyFilters();
        });

        // Settings
        document.getElementById('font-size-slider').addEventListener('input', (e) => {
            this.changeFontSize(e.target.value);
        });

        document.getElementById('dark-mode-toggle').addEventListener('change', (e) => {
            this.toggleDarkMode(e.target.checked);
        });

        document.getElementById('language-select').addEventListener('change', (e) => {
            this.changeLanguage(e.target.value);
        });

        // Click outside modal to close
        document.getElementById('song-modal').addEventListener('click', (e) => {
            if (e.target.id === 'song-modal') {
                this.closeModal();
            }
        });

        document.getElementById('filter-modal').addEventListener('click', (e) => {
            if (e.target.id === 'filter-modal') {
                this.closeFilterModal();
            }
        });
    }

    switchTab(tab) {
        // Update navigation
        document.querySelectorAll('.nav-item').forEach(btn => {
            btn.classList.remove('active');
            btn.classList.add('text-gray-500', 'dark:text-gray-400');
        });
        
        const activeBtn = document.querySelector(`[data-tab="${tab}"]`);
        activeBtn.classList.add('active');
        activeBtn.classList.remove('text-gray-500', 'dark:text-gray-400');

        // Update content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        document.getElementById(`tab-${tab}`).classList.add('active');

        // Refresh tab content if needed
        if (tab === 'favorites') {
            this.renderFavorites();
        }
    }

    renderSongs(songs = null) {
        const songsList = document.getElementById('songs-list');
        const songsToRender = songs || this.songs;
        
        if (songsToRender.length === 0) {
            songsList.innerHTML = `
                <div class="text-center py-12 text-gray-500 dark:text-gray-400">
                    <i class="fas fa-music text-4xl mb-3"></i>
                    <p>No songs found</p>
                </div>
            `;
            return;
        }

        songsList.innerHTML = songsToRender.map(song => `
            <div class="song-card ${this.favorites.has(song.id) ? 'favorite' : ''} bg-white dark:bg-gray-800 rounded-lg p-4 mb-3 shadow-sm border border-gray-200 dark:border-gray-700 cursor-pointer" data-id="${song.id}">
                <div class="flex justify-between items-start mb-2">
                    <div class="flex-1">
                        <h3 class="font-bold text-lg amharic-text dark:text-white">${song.title}</h3>
                        <p class="text-sm text-gray-600 dark:text-gray-400">${this.language === 'am' ? song.singer : song.singerEn}</p>
                    </div>
                    ${this.favorites.has(song.id) ? '<i class="fas fa-heart text-red-500 text-xl"></i>' : ''}
                </div>
                <div class="flex flex-wrap gap-2">
                    <span class="badge bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">${song.songType}</span>
                    <span class="badge bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Key: ${song.key}</span>
                    <span class="badge bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">${song.rhythm}</span>
                </div>
            </div>
        `).join('');

        // Add click listeners
        songsList.querySelectorAll('.song-card').forEach(card => {
            card.addEventListener('click', () => {
                const id = parseInt(card.dataset.id);
                this.openSong(id);
            });
        });
    }

    renderFavorites() {
        const favoritesList = document.getElementById('favorites-list');
        const favoriteSongs = this.songs.filter(song => this.favorites.has(song.id));
        
        if (favoriteSongs.length === 0) {
            favoritesList.innerHTML = `
                <div class="text-center py-12 text-gray-500 dark:text-gray-400">
                    <i class="fas fa-heart text-4xl mb-3"></i>
                    <p class="amharic-text">ምንም የተወደዱ መዝሙሮች የሉም</p>
                    <p class="text-sm mt-2">No favorite songs yet</p>
                </div>
            `;
            return;
        }

        favoritesList.innerHTML = favoriteSongs.map(song => `
            <div class="song-card favorite bg-white dark:bg-gray-800 rounded-lg p-4 mb-3 shadow-sm border border-gray-200 dark:border-gray-700 cursor-pointer" data-id="${song.id}">
                <div class="flex justify-between items-start mb-2">
                    <div class="flex-1">
                        <h3 class="font-bold text-lg amharic-text dark:text-white">${song.title}</h3>
                        <p class="text-sm text-gray-600 dark:text-gray-400">${this.language === 'am' ? song.singer : song.singerEn}</p>
                    </div>
                    <i class="fas fa-heart text-red-500 text-xl"></i>
                </div>
                <div class="flex flex-wrap gap-2">
                    <span class="badge bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">${song.songType}</span>
                    <span class="badge bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Key: ${song.key}</span>
                    <span class="badge bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">${song.rhythm}</span>
                </div>
            </div>
        `).join('');

        favoritesList.querySelectorAll('.song-card').forEach(card => {
            card.addEventListener('click', () => {
                const id = parseInt(card.dataset.id);
                this.openSong(id);
            });
        });
    }

    renderSingers() {
        const singersList = document.getElementById('singers-list');
        const singersMap = new Map();
        
        this.songs.forEach(song => {
            const singer = this.language === 'am' ? song.singer : song.singerEn;
            if (!singersMap.has(singer)) {
                singersMap.set(singer, []);
            }
            singersMap.get(singer).push(song);
        });

        const singers = Array.from(singersMap.entries()).sort((a, b) => a[0].localeCompare(b[0]));

        singersList.innerHTML = singers.map(([singer, songs]) => `
            <div class="bg-white dark:bg-gray-800 rounded-lg p-4 mb-3 shadow-sm border border-gray-200 dark:border-gray-700 cursor-pointer hover:border-blue-500 transition-colors" data-singer="${singer}">
                <div class="flex justify-between items-center">
                    <div class="flex items-center gap-3">
                        <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                            <i class="fas fa-microphone text-blue-600 dark:text-blue-300"></i>
                        </div>
                        <div>
                            <h3 class="font-bold amharic-text dark:text-white">${singer}</h3>
                            <p class="text-sm text-gray-600 dark:text-gray-400">${songs.length} ${songs.length === 1 ? 'song' : 'songs'}</p>
                        </div>
                    </div>
                    <i class="fas fa-chevron-right text-gray-400"></i>
                </div>
            </div>
        `).join('');

        singersList.querySelectorAll('[data-singer]').forEach(card => {
            card.addEventListener('click', () => {
                const singer = card.dataset.singer;
                const songs = singersMap.get(singer);
                this.showSingerSongs(singer, songs);
            });
        });
    }

    renderKeys() {
        const keysList = document.getElementById('keys-list');
        const keys = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
        const keysMap = new Map();
        
        keys.forEach(key => keysMap.set(key, []));
        this.songs.forEach(song => {
            if (keysMap.has(song.key)) {
                keysMap.get(song.key).push(song);
            }
        });

        keysList.innerHTML = keys.map(key => {
            const songs = keysMap.get(key);
            return `
                <div class="bg-gradient-to-br from-green-400 to-green-600 rounded-lg p-6 shadow-lg cursor-pointer hover:scale-105 transition-transform" data-key="${key}">
                    <div class="text-white text-center">
                        <div class="text-4xl font-bold mb-2">${key}</div>
                        <div class="text-sm opacity-90">${songs.length} ${songs.length === 1 ? 'song' : 'songs'}</div>
                    </div>
                </div>
            `;
        }).join('');

        keysList.querySelectorAll('[data-key]').forEach(card => {
            card.addEventListener('click', () => {
                const key = card.dataset.key;
                const songs = keysMap.get(key);
                this.showKeySongs(key, songs);
            });
        });
    }

    renderRhythms() {
        const rhythmsList = document.getElementById('rhythms-list');
        const rhythms = ['Slow', 'Medium', 'Fast', '3/4', '4/4', '6/8'];
        const rhythmsMap = new Map();
        
        rhythms.forEach(rhythm => rhythmsMap.set(rhythm, []));
        this.songs.forEach(song => {
            if (rhythmsMap.has(song.rhythm)) {
                rhythmsMap.get(song.rhythm).push(song);
            }
        });

        const colors = [
            'from-purple-400 to-purple-600',
            'from-blue-400 to-blue-600',
            'from-pink-400 to-pink-600',
            'from-orange-400 to-orange-600',
            'from-teal-400 to-teal-600',
            'from-red-400 to-red-600'
        ];

        rhythmsList.innerHTML = rhythms.map((rhythm, index) => {
            const songs = rhythmsMap.get(rhythm);
            return `
                <div class="bg-gradient-to-br ${colors[index]} rounded-lg p-6 shadow-lg cursor-pointer hover:scale-105 transition-transform" data-rhythm="${rhythm}">
                    <div class="text-white text-center">
                        <div class="text-2xl font-bold mb-2">${rhythm}</div>
                        <div class="text-sm opacity-90">${songs.length} ${songs.length === 1 ? 'song' : 'songs'}</div>
                    </div>
                </div>
            `;
        }).join('');

        rhythmsList.querySelectorAll('[data-rhythm]').forEach(card => {
            card.addEventListener('click', () => {
                const rhythm = card.dataset.rhythm;
                const songs = rhythmsMap.get(rhythm);
                this.showRhythmSongs(rhythm, songs);
            });
        });
    }

    openSong(id) {
        const song = this.songs.find(s => s.id === id);
        if (!song) return;

        this.currentSong = song;
        const modal = document.getElementById('song-modal');
        const detail = document.getElementById('song-detail');
        const favoriteBtn = document.getElementById('toggle-favorite');

        // Update favorite button
        if (this.favorites.has(song.id)) {
            favoriteBtn.innerHTML = '<i class="fas fa-heart text-red-500"></i>';
        } else {
            favoriteBtn.innerHTML = '<i class="far fa-heart text-gray-400"></i>';
        }

        detail.innerHTML = `
            <div class="mb-6">
                <h2 class="text-2xl font-bold mb-2 amharic-text dark:text-white">${song.title}</h2>
                <p class="text-gray-600 dark:text-gray-400 mb-4">${this.language === 'am' ? song.singer : song.singerEn}</p>
                <div class="flex flex-wrap gap-2 mb-4">
                    <span class="badge bg-blue-100 text-blue-800 dark:bg-blue-900 dark:te