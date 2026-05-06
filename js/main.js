(function() {
    'use strict';

    // ============ PARTICLES ============
    const particlesContainer = document.getElementById('particles');
    function createParticles() {
        for (let i = 0; i < 40; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            p.style.left = Math.random() * 100 + '%';
            p.style.animationDuration = (8 + Math.random() * 15) + 's';
            p.style.animationDelay = Math.random() * 10 + 's';
            p.style.width = (2 + Math.random() * 3) + 'px';
            p.style.height = p.style.width;
            p.style.opacity = 0.2 + Math.random() * 0.4;
            const colors = ['rgba(139,92,246,0.5)', 'rgba(59,130,246,0.5)', 'rgba(6,182,212,0.4)'];
            p.style.background = colors[Math.floor(Math.random() * colors.length)];
            particlesContainer.appendChild(p);
        }
    }
    createParticles();

    // ============ CODE RAIN ============
    const codeRainContainer = document.getElementById('codeRain');
    const codeChars = '01{}[]<>/\\|fnfn::pubimplletmutstructenumpubmodusecrateasyncawait->+*';
    function createCodeRain() {
        for (let i = 0; i < 30; i++) {
            const el = document.createElement('div');
            el.className = 'code-rain';
            el.style.left = Math.random() * 100 + '%';
            el.style.top = -20 + 'px';
            el.style.animationDuration = (4 + Math.random() * 8) + 's';
            el.style.animationDelay = Math.random() * 5 + 's';
            el.style.fontSize = (10 + Math.random() * 6) + 'px';
            let text = '';
            for (let j = 0; j < 20; j++) {
                text += codeChars[Math.floor(Math.random() * codeChars.length)] + '\n';
            }
            el.textContent = text;
            el.style.animation = `codeRainDrop ${5 + Math.random() * 10}s linear ${Math.random() * 5}s infinite`;
            codeRainContainer.appendChild(el);
        }
    }
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        @keyframes codeRainDrop {
            0% { transform: translateY(-100%); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(110vh); opacity: 0; }
        }
    `;
    document.head.appendChild(styleSheet);
    createCodeRain();

    // ============ TYPING EFFECT ============
    const typingEl = document.getElementById('typingText');
    const phrases = [
        'ML/AI Engineer 🤖',
        'Rust Developer 🦀',
        'Python Developer 🐍',
        'Open Source Contributor 💜',
        'Deep Learning Enthusiast 🧠',
        'Building the future with AI ✨'
    ];
    let phraseIdx = 0, charIdx = 0, isDeleting = false;
    function typeEffect() {
        const current = phrases[phraseIdx];
        if (isDeleting) {
            typingEl.textContent = current.substring(0, charIdx - 1);
            charIdx--;
        } else {
            typingEl.textContent = current.substring(0, charIdx + 1);
            charIdx++;
        }

        let speed = isDeleting ? 40 : 80;

        if (!isDeleting && charIdx === current.length) {
            speed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            speed = 500;
        }

        setTimeout(typeEffect, speed);
    }
    typeEffect();

    // ============ SCROLL PROGRESS ============
    const scrollProgress = document.getElementById('scrollProgress');
    window.addEventListener('scroll', function() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        scrollProgress.style.width = progress + '%';
    });

    // ============ NAVBAR ============
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(10,10,15,0.85)';
            navbar.style.borderBottom = '1px solid rgba(139,92,246,0.1)';
        } else {
            navbar.style.background = 'transparent';
            navbar.style.borderBottom = 'none';
        }
    });

    // ============ BACK TO TOP ============
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 600) {
            backToTop.style.opacity = '1';
            backToTop.style.transform = 'translateY(0)';
        } else {
            backToTop.style.opacity = '0';
            backToTop.style.transform = 'translateY(16px)';
        }
    });

    // ============ SCROLL REVEAL ============
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    const revealObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(function(el) { revealObserver.observe(el); });

    // ============ SKILL BARS ============
    const skillFills = document.querySelectorAll('.skill-fill');
    const skillObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.3 });
    skillFills.forEach(function(el) { skillObserver.observe(el); });

    // ============ MAGNETIC BUTTONS ============
    document.querySelectorAll('.magnetic-btn').forEach(function(btn) {
        btn.addEventListener('mousemove', function(e) {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = 'translate(' + (x * 0.15) + 'px, ' + (y * 0.15) + 'px) scale(1.05)';
        });
        btn.addEventListener('mouseleave', function() {
            btn.style.transform = '';
        });
    });

    // ============ FETCH GITHUB DATA ============
    const GITHUB_API = 'https://api.github.com';
    const USERNAME = 'FQingLars';

    async function fetchGitHubData() {
        try {
            // Fetch user profile
            const userRes = await fetch(GITHUB_API + '/users/' + USERNAME);
            if (!userRes.ok) throw new Error('Failed to fetch user');
            const userData = await userRes.json();

            // Update stats
            document.getElementById('statRepos').textContent = userData.public_repos || 0;
            document.getElementById('statFollowers').textContent = userData.followers || 0;
            document.getElementById('statFollowing').textContent = userData.following || 0;

            // Fetch repos
            const reposRes = await fetch(GITHUB_API + '/users/' + USERNAME + '/repos?sort=updated&per_page=20&page=1');
            if (!reposRes.ok) throw new Error('Failed to fetch repos');
            const reposData = await reposRes.json();

            // Calculate total stars
            let totalStars = 0;
            reposData.forEach(function(repo) { totalStars += repo.stargazers_count || 0; });
            document.getElementById('statStars').textContent = totalStars;

            // Render repos
            renderRepos(reposData);

            // Fetch additional stats from events (approximate)
            try {
                const eventsRes = await fetch(GITHUB_API + '/users/' + USERNAME + '/events/public?per_page=100');
                if (eventsRes.ok) {
                    const events = await eventsRes.json();
                    let commits = 0, prs = 0, issues = 0;
                    events.forEach(function(ev) {
                        if (ev.type === 'PushEvent') commits += ev.payload.commits ? ev.payload.commits.length : 1;
                        if (ev.type === 'PullRequestEvent') prs++;
                        if (ev.type === 'IssuesEvent' && ev.payload.action === 'closed') issues++;
                    });
                    document.getElementById('totalCommits').textContent = commits || '~';
                    document.getElementById('totalPRs').textContent = prs || '~';
                    document.getElementById('totalIssues').textContent = issues || '~';
                }
            } catch(e) { /* ignore */ }

        } catch(error) {
            console.error('GitHub API error:', error);
            document.getElementById('projectsLoading').innerHTML = '<p class="text-gray-500">Не удалось загрузить данные GitHub. Попробуйте позже.</p>';
        }
    }

    function renderRepos(repos) {
        const loadingEl = document.getElementById('projectsLoading');
        const gridEl = document.getElementById('projectsGrid');
        const viewMoreBtn = document.getElementById('viewMoreBtn');

        loadingEl.classList.add('hidden');
        gridEl.classList.remove('hidden');
        gridEl.innerHTML = '';

        if (repos.length === 0) {
            gridEl.innerHTML = '<p class="text-gray-500 col-span-full text-center">Нет публичных репозиториев</p>';
            return;
        }

        // Sort by stars, then by updated date
        repos.sort(function(a, b) {
            if (b.stargazers_count !== a.stargazers_count) return b.stargazers_count - a.stargazers_count;
            return new Date(b.updated_at) - new Date(a.updated_at);
        });

        const displayRepos = repos.slice(0, 12);

        displayRepos.forEach(function(repo, idx) {
            const langColor = {
                'Rust': '#dea584', 'Python': '#3572A5', 'JavaScript': '#f1e05a',
                'TypeScript': '#2b7489', 'C++': '#f34b7d', 'C': '#555555',
                'HTML': '#e34c26', 'CSS': '#563d7c', 'Shell': '#89e051',
                'Go': '#00ADD8', 'Java': '#b07219', 'Kotlin': '#A97BFF',
                'Dart': '#00B4AB', 'Swift': '#F05138', 'Ruby': '#701516',
                'PHP': '#4F5D95', 'Lua': '#000080', 'Jupyter Notebook': '#DA5B0B'
            };
            const lang = repo.language || '—';
            const color = langColor[lang] || '#8b5cf6';

            const card = document.createElement('div');
            card.className = 'repo-card bg-dark-700/50 border border-gray-800 rounded-2xl p-6 flex flex-col';
            card.style.animationDelay = (idx * 0.1) + 's';
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.6s cubic-bezier(0.22,1,0.36,1) ' + (idx * 0.08) + 's';

            card.innerHTML =
                '<div class="flex items-start justify-between mb-3">' +
                '<a href="' + repo.html_url + '" target="_blank" class="text-white font-semibold text-lg hover:text-purple-400 transition-colors line-clamp-1 flex-1 mr-2">' + repo.name + '</a>' +
                '<span class="text-xs px-2 py-1 rounded-full bg-dark-600 border border-gray-700 text-gray-400 whitespace-nowrap">' + (repo.visibility || 'public') + '</span>' +
                '</div>' +
                '<p class="text-gray-500 text-sm mb-4 line-clamp-2 flex-1">' + (repo.description || 'Без описания') + '</p>' +
                '<div class="flex items-center gap-4 text-xs text-gray-500 mt-auto">' +
                '<span class="flex items-center gap-1">' +
                '<span class="w-2.5 h-2.5 rounded-full inline-block" style="background:' + color + '"></span>' +
                lang +
                '</span>' +
                (repo.stargazers_count > 0 ?
                    '<span class="flex items-center gap-1">' +
                    '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>' +
                    repo.stargazers_count +
                    '</span>' : '') +
                (repo.forks_count > 0 ?
                    '<span class="flex items-center gap-1">' +
                    '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/></svg>' +
                    repo.forks_count +
                    '</span>' : '') +
                '</div>' +
                '<div class="repo-tooltip mt-4 pt-4 border-t border-gray-700/50">' +
                '<div class="flex flex-col gap-2">' +
                '<div class="flex items-center gap-2">' +
                '<span class="text-xs text-gray-500">Обновлено:</span>' +
                '<span class="text-xs text-gray-300">' + formatDate(repo.updated_at) + '</span>' +
                '</div>' +
                (repo.topics && repo.topics.length > 0 ?
                    '<div class="flex flex-wrap gap-1.5">' + repo.topics.slice(0, 4).map(function(t) {
                        return '<span class="text-xs px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-300">' + t + '</span>';
                    }).join('') + '</div>' : '') +
                '<a href="' + repo.html_url + '" target="_blank" class="text-xs text-purple-400 hover:text-purple-300 mt-1 inline-flex items-center gap-1">' +
                'Открыть репозиторий →' +
                '</a>' +
                '</div>' +
                '</div>';

            card.addEventListener('mouseenter', function() {
                const tooltip = card.querySelector('.repo-tooltip');
                tooltip.style.opacity = '1';
                tooltip.style.transform = 'translateY(0)';
            });
            card.addEventListener('mouseleave', function() {
                const tooltip = card.querySelector('.repo-tooltip');
                tooltip.style.opacity = '0';
                tooltip.style.transform = 'translateY(10px)';
            });

            gridEl.appendChild(card);

            // Trigger animation
            requestAnimationFrame(function() {
                setTimeout(function() {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, idx * 80);
            });
        });

        if (repos.length > 12) {
            viewMoreBtn.style.display = 'block';
        }
    }

    function formatDate(dateStr) {
        if (!dateStr) return '—';
        const d = new Date(dateStr);
        const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
        return d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear();
    }

    // Start fetching
    fetchGitHubData();

    // ============ PARALLAX EFFECT ============
    window.addEventListener('scroll', function() {
        const scrollY = window.scrollY;
        const hero = document.getElementById('hero');
        if (hero) {
            hero.style.transform = 'translateY(' + (scrollY * 0.3) + 'px)';
            hero.style.opacity = 1 - (scrollY / 800);
        }
    });

    // ============ SMOOTH ANCHOR SCROLL ============
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ============ CURSOR GLOW EFFECT ============
    const cursorGlow = document.createElement('div');
    cursorGlow.style.cssText = 'position:fixed;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,rgba(139,92,246,0.06) 0%,transparent 70%);pointer-events:none;z-index:0;transition:transform 0.1s ease;';
    document.body.appendChild(cursorGlow);

    document.addEventListener('mousemove', function(e) {
        cursorGlow.style.left = (e.clientX - 150) + 'px';
        cursorGlow.style.top = (e.clientY - 150) + 'px';
    });

})();