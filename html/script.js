(function () {
    'use strict';
    const $ = (id) => document.getElementById(id);
    document.documentElement.style.setProperty('--fade', (Config.imageFade || 2000) + 'ms');
    document.documentElement.style.setProperty('--dur', ((Config.imageDuration || 9000) + (Config.imageFade || 2000)) + 'ms');
    setTimeout(() => $('fade').classList.add('gone'), 150);
    const layers = [$('bgA'), $('bgB')];
    let active = 0;
    function preload(src) {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve(src);
            img.onerror = () => resolve(null);
            img.src = src;
        });
    }
    function showImage(src) {
        const next = layers[1 - active];
        next.style.backgroundImage = `url("${src}")`;
        next.classList.remove('zoom');
        void next.offsetWidth;
        next.classList.add('zoom', 'show');
        layers[active].classList.remove('show');
        active = 1 - active;
    }
    Promise.all((Config.images || []).map(preload)).then((res) => {
        const good = res.filter(Boolean);
        if (!good.length) return;
        let i = 0;
        showImage(good[0]);
        if (good.length > 1) {
            setInterval(() => { i = (i + 1) % good.length; showImage(good[i]); }, Config.imageDuration || 9000);
        }
    });
    let playerName = 'SURVIVOR';
    try {
        if (window.nuiHandoverData && window.nuiHandoverData.name) playerName = window.nuiHandoverData.name;
    } catch (e) { }

    const msgs = [(Config.welcomeMessage || '{name}, WELCOME TO OUR SERVER!').replace('{name}', playerName)]
        .concat(Config.messages || []);
    const stripText = $('stripText');
    let m = 0;
    stripText.textContent = msgs[0];
    if (msgs.length > 1) {
        setInterval(() => {
            stripText.classList.add('out');
            setTimeout(() => {
                m = (m + 1) % msgs.length;
                stripText.textContent = msgs[m];
                stripText.classList.remove('out');
            }, 400);
        }, Config.messageDuration || 6000);
    }
    const cancelBtn = $('cancelBtn');
    if (Config.showCancel === false) {
        cancelBtn.classList.add('hidden');
    } else {
        cancelBtn.addEventListener('click', () => {
            $('statusTitle').textContent = 'DISCONNECTING';
            $('statusSub').textContent = 'PLEASE WAIT';
            try {
                if (window.invokeNative) window.invokeNative('quit', 'Cancelled by user');
            } catch (e) {  }
        });
    }
    const audio = $('audio');
    const vol = Math.min(Math.max((Config.music && Config.music.volume != null) ? Config.music.volume : 0.25, 0), 1);
    let fadeTimer = null;

    function fadeVolume(to, ms, done) {
        clearInterval(fadeTimer);
        const from = audio.volume, steps = 20;
        let i = 0;
        fadeTimer = setInterval(() => {
            i++;
            audio.volume = Math.min(Math.max(from + (to - from) * (i / steps), 0), 1);
            if (i >= steps) { clearInterval(fadeTimer); if (done) done(); }
        }, ms / steps);
    }
    if (Config.music && Config.music.enabled && Config.music.file) {
        audio.src = Config.music.file;
        audio.volume = 0;
        audio.play().then(() => fadeVolume(vol, 2000)).catch(() => {});
        let muted = false;
        document.addEventListener('keydown', (e) => {
            if (e.code !== 'Space') return;
            e.preventDefault();
            muted = !muted;
            if (muted) fadeVolume(0, 400, () => audio.pause());
            else { audio.play().catch(() => {}); fadeVolume(vol, 600); }
        });
    }
    const title = $('statusTitle');
    const sub = $('statusSub');
    let percent = 0;
    let stageCount = 1, stageDone = 0, stage = null, subBase = 'NEGOTIATING CONNECTION';

    const STAGES = {
        INIT_CORE:              ['CONNECTING', 'NEGOTIATING CONNECTION', 0, 8],
        INIT_BEFORE_MAP_LOADED: ['LOADING',    'LOADING ASSET BUNDLES',  8, 30],
        MAP:                    ['LOADING',    'LOADING WORLD',          30, 70],
        INIT_AFTER_MAP_LOADED:  ['LOADING',    'PROCESSING WORLD',       70, 88],
        INIT_SESSION:           ['RECEIVING',  'RECEIVING DATA',         88, 99]
    };

    function render() {
        sub.textContent = subBase + (percent > 0 ? ' ' + Math.floor(percent) + '%' : '');
    }

    function setPercent(p) {
        p = Math.min(Math.max(p, 0), 100);
        if (p > percent) { percent = p; render(); }
    }

    function enter(name, count) {
        const s = STAGES[name];
        stage = name; stageCount = Math.max(count || 1, 1); stageDone = 0;
        if (!s) return;
        title.textContent = s[0];
        subBase = s[1];
        setPercent(s[2]);
        render();
    }

    function step() {
        stageDone++;
        const s = STAGES[stage];
        if (s) setPercent(s[2] + (s[3] - s[2]) * Math.min(stageDone / stageCount, 1));
    }

    const handlers = {
        startInitFunctionOrder(d) { enter(d.type, d.count); },
        initFunctionInvoked() { step(); },
        startDataFileEntries(d) { enter('MAP', d.count); },
        onDataFileEntry() { step(); },
        performMapLoadFunction() { step(); },
        loadProgress(d) { if (typeof d.loadFraction === 'number') setPercent(d.loadFraction * 100); },
        'sinor:fadeOut'() {
            title.textContent = 'CONNECTED';
            subBase = 'ENTERING GAME'; percent = 0; render();
            $('fade').classList.add('closing');
            fadeVolume(0, 800);
        }
    };

    window.addEventListener('message', (e) => {
        const d = e.data;
        if (d && d.eventName && handlers[d.eventName]) handlers[d.eventName](d);
    });
})();
