(function () {
  const API = 'https://api.frostclient.eu/players/profile';
  const CAPES_BASE = 'https://cdn.frostclient.eu/launcher/capes/';
  const STORE_CAPE = 'https://store.frostclient.eu/item?id=';
  const DEFAULT_CAPE = { id: 'default', name: 'Default', file: 'default.png', animated: false, mature: false };
  const SLOTS = [{ id: 'cloak', one: 'Cloak', many: 'Cloaks' }, { id: 'hat', one: 'Hat', many: 'Hats' }, { id: 'gloves', one: 'Gloves', many: 'Gloves' }, { id: 'boots', one: 'Boots', many: 'Boots' }, { id: 'back', one: 'Backbling', many: 'Backblings' }, { id: 'pet', one: 'Pet', many: 'Pets' }, { id: 'effect', one: 'Effect', many: 'Effects' }, { id: 'emote', one: 'Emote', many: 'Emotes' }];
  const ANIM_W = 512;
  const ANIM_H = 256;
  const ANIM_MAX_FRAMES = 300;
  const ICON_LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
  const ICON_USER_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m17 8 5 5M22 8l-5 5"/></svg>';
  const ICON_ALERT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>';
  const ICON_SEARCH = '<svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
  const ICON_CROWN = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 18h18l1.500-10-5.500 4-5-7-5 7-5.500-4z"/><rect x="3" y="19.500" width="18" height="2" rx="1"/></svg>';
  const ICON_SHIELD = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2 4 5v6c0 5 3.400 9.400 8 11 4.600-1.600 8-6 8-11V5z"/></svg>';
  const ICON_LITE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>';
  const ICON_MODRINTH = '<svg class="modrinth-icon" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true"><path d="m446.1 348.5 42.1 14.6C447.7 451 358.8 512 255.7 512c-85.4 0-161.1-41.9-207.6-106.3-7.7-9.9-16.7-24-22.5-37.5C11.5 339.4 2.7 307.6.3 274h44.5c2.1 25.2 8.7 49.1 18.9 71l37.5-22.5c-8.8-20.3-13.7-42.8-13.7-66.3 0-92.5 75.1-167.6 167.6-167.6 2.3 0 4.6 0 6.8.1l-7 44.1c-68 .1-123.3 55.3-123.3 123.4 0 15.2 2.8 29.8 7.8 43.3l49.1-29.5-14.9-39.4 46.6-47.9 58.9-12.7 17.1 21-27.2 27.5-23.7 7.5-16.9 17.4 8.3 23.1 16.8 17.9 23.7-6.3 16.9-18.5 36.9-11.7 11 24.7-38 46.6-63.7 20.2-28.6-31.8-49.7 29.8c22.6 25.9 55.9 42.4 93 42.4 3.5 0 6.9-.1 10.3-.4l12.3 43.1c-7.5 1-15 1.5-22.6 1.5-53.2 0-100.7-24.9-131.4-63.6l-37.5 22.5c38.6 51.5 100.2 84.9 169.5 84.9 83.8-.1 156.2-48.8 190.5-119.3M505.7 201c-2.1-10.5-5.2-21.1-9.3-32.1C460.8 70.4 366.4 0 255.7 0 123.2 0 14.1 100.9 1 230h44.6C58.5 125.4 147.7 44.3 255.7 44.3c90 0 167 56.3 197.6 135.6l-43.4 11.7c-18.9-45.3-57.2-80.5-104.4-95.4l-7 44.3c30.1 11.3 54.6 34.1 68.3 62.9 7 18.7 9.4 29.8 11.3 42 .3 3.5.5 7.1.5 10.6 0 49.2-28.9 91.7-70.5 111.5l12.3 43c60.2-25.4 102.5-85.1 102.5-154.5 0-7.5-.5-14.9-1.5-22.1l43.4-11.7c1.7 10.9 2.7 22.2 2.7 33.6 0 17.2-2.1 34.3-6.2 51l42 14.5c5.5-20.9 8.5-42.9 8.5-65.6-.1-18.6-2.2-37-6.1-54.7"/></svg>';
  const ICON_DISCORD = '<svg class="discord-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.6 1.3a18.4 18.4 0 0 0-5.6 0L8.6 3a19.7 19.7 0 0 0-4.9 1.5C.6 9.1-.3 13.6.1 18a19.9 19.9 0 0 0 6 3l1.3-2a12.9 12.9 0 0 1-2-1l.5-.4a14.2 14.2 0 0 0 12.2 0l.5.4c-.6.4-1.3.7-2 1l1.3 2a19.8 19.8 0 0 0 6-3c.5-5.1-.8-9.6-3.6-13.6ZM8 15.3c-1.2 0-2.2-1.1-2.2-2.4S6.8 10.5 8 10.5s2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Zm8 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Z"/></svg>';

  const ICON_GEAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>';
  const SETTINGS_OPTIONS = [
    { key: 'showPlaytime', label: 'Show playtime', hint: 'Your total FrostClient playtime.' },
    { key: 'showOnline', label: 'Show online status', hint: 'Whether you are playing right now, and when you were last active.' },
    { key: 'showDiscord', label: 'Show Discord account', hint: 'Your Discord name. People can also find you by your Discord ID.' },
    { key: 'showCapes', label: 'Show my wardrobe', hint: 'When off, visitors only see the cloak and cosmetics you are wearing.' },
    { key: 'privateProfile', label: 'Private profile', hint: 'Hide everything. Visitors only see that the profile is private.', lite: true }
  ];

  const SOCIAL_RULES = {
    youtube: { label: 'YouTube', placeholder: 'youtube.com/@name', hosts: ['youtube.com', 'www.youtube.com', 'm.youtube.com'], re: /^\/(@[A-Za-z0-9_.-]{3,30}|channel\/UC[A-Za-z0-9_-]{22}|c\/[A-Za-z0-9_.-]{1,100}|user\/[A-Za-z0-9_.-]{1,100})\/?$/, icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor"/><path d="m10 9 5 3-5 3z" fill="#000"/></svg>' },
    twitch: { label: 'Twitch', placeholder: 'twitch.tv/name', hosts: ['twitch.tv', 'www.twitch.tv', 'm.twitch.tv'], re: /^\/([A-Za-z0-9_]{4,25})\/?$/, icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h17v11l-5 5h-4l-3 3H7v-3H3V6z" fill="currentColor"/><path d="M11 7v5M16 7v5" stroke="#000" stroke-width="2" stroke-linecap="round"/></svg>' },
    tiktok: { label: 'TikTok', placeholder: 'tiktok.com/@name', hosts: ['tiktok.com', 'www.tiktok.com', 'm.tiktok.com'], re: /^\/(@[A-Za-z0-9_.]{2,24})\/?$/, icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h3a4 4 0 0 0 4 4v3a7 7 0 0 1-4-1.3V15a6 6 0 1 1-6-6v3.2A2.8 2.8 0 1 0 14 15z" fill="currentColor"/></svg>' },
    kick: { label: 'Kick', placeholder: 'kick.com/name', hosts: ['kick.com', 'www.kick.com'], re: /^\/([A-Za-z0-9_-]{3,25})\/?$/, icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h5v5h2V6h2V3h7v6h-2v2h-2v2h2v2h2v6h-7v-3h-2v-2H9v5H4z" fill="currentColor"/></svg>' }
  };
  const EDIT_TABS = [{ id: 'privacy', label: 'Privacy' }, { id: 'style', label: 'Style' }, { id: 'minecraft', label: 'Minecraft' }, { id: 'links', label: 'Socials' }, { id: 'friends', label: 'Friends' }];
  const COSMETICS = {
    frame: [
      { id: 'frostbite', name: 'Frostbite' },
      { id: 'ember', name: 'Ember' },
      { id: 'winter_2026', name: 'Winter 2026', hideLocked: true },
      { id: 'midnight', name: 'Midnight' },
      { id: 'lite', name: 'Lite', sub: 'FrostClient Lite', lock: 'Requires Lite' },
      { id: 'lite_annual', name: 'Lite Gold', sub: 'Yearly Lite', lock: 'Requires yearly Lite' },
      { id: 'staff', name: 'Staff', hideLocked: true },
      { id: 'owner', name: 'Owner', hideLocked: true }
    ],
    background: [
      { id: 'xmas_lights', name: 'Christmas Lights', hideLocked: true },
      { id: 'snow_2026', name: 'Snowfall', hideLocked: true },
      { id: 'starfield', name: 'Starfield' },
      { id: 'nebula', name: 'Nebula' },
      { id: 'lite_bolts', name: 'Lite Bolts', sub: 'FrostClient Lite', lock: 'Requires Lite' },
      { id: 'lite_bolts_gold', name: 'Gold Bolts', sub: 'Yearly Lite', lock: 'Requires yearly Lite' },
      { id: 'staff_aurora', name: 'Aurora', hideLocked: true },
      { id: 'owner_gold', name: 'Golden Crown', hideLocked: true }
    ]
  };
  const FRIEND_NAME_COLORS = [0x55FF55, 0x55FFFF, 0x4FC8F8, 0xFFFF55, 0xFFAA00, 0xFF5555, 0xFF55FF, 0xFFFFFF];
  const CREATOR_TIERS = {
    media: { label: 'MEDIA', title: 'FrostClient Media creator', sub: 'Makes content with Frost' },
    partner: { label: 'PARTNER', title: 'FrostClient Partner', sub: 'Official creator partner' },
    partner_plus: { label: 'PARTNER+', title: 'FrostClient Partner+', sub: 'Top tier creator partner' }
  };

  const params = new URLSearchParams(window.location.search);
  let pathSeg = '';
  try {
      pathSeg = decodeURIComponent(window.location.pathname.replace(/^\/+|\/+$/g, ''));
  } catch (e) {}
  if (/^(player|player\.html|404|404\.html|index\.html)$/i.test(pathSeg) || pathSeg.indexOf('/') !== -1) pathSeg = '';
  const isSettingsRoute = pathSeg.toLowerCase() === 'settings';
  const isFriendsRoute = pathSeg.toLowerCase() === 'friends';
  const rawQuery = String(params.get('nick') || params.get('id') || params.get('q') || (isSettingsRoute || isFriendsRoute ? '' : pathSeg)).trim();
  const friendsApi = window.FrostFriends;
  const auth = window.FrostPlayersAuth;
  const profileEl = document.getElementById('profile');
  const infoEl = document.getElementById('info');
  const viewerCard = document.getElementById('viewerCard');
  const capesSection = document.getElementById('capesSection');
  const stateEl = document.getElementById('state');
  let viewer = null;
  let animTimer = null;

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function capeUrl(file) {
    return CAPES_BASE + String(file).split('/').map(encodeURIComponent).join('/');
  }

  function formatPlaytime(ms) {
    const minutes = Math.floor((ms || 0) / 60000);
    if (minutes < 1) return '0 min';
    if (minutes < 60) return minutes + ' min';
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;
    return hours.toLocaleString('en-US') + ' h' + (rest && hours < 100 ? ' ' + rest + ' min' : '');
  }

  function timeAgo(date) {
    const sec = Math.max(0, Math.round((Date.now() - date.getTime()) / 1000));
    if (sec < 120) return 'just now';
    const min = Math.round(sec / 60);
    if (min < 60) return min + ' minutes ago';
    const hours = Math.round(min / 60);
    if (hours < 24) return hours === 1 ? '1 hour ago' : hours + ' hours ago';
    const days = Math.round(hours / 24);
    if (days < 30) return days === 1 ? 'yesterday' : days + ' days ago';
    return 'on ' + date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function formatDate(iso) {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return null;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function showState(icon, title, text, withSearch) {
    profileEl.hidden = true;
    capesSection.hidden = true;
    stateEl.hidden = false;
    stateEl.innerHTML = '';
    const iconWrap = el('div', 'state-icon');
    iconWrap.innerHTML = icon;
    stateEl.appendChild(iconWrap);
    stateEl.appendChild(el('h1', null, title));
    stateEl.appendChild(el('p', null, text));
    if (withSearch) {
      const form = el('form', 'search');
      form.setAttribute('role', 'search');
      form.setAttribute('novalidate', '');
      form.innerHTML = ICON_SEARCH + '<input type="search" name="q" placeholder="Minecraft username or Discord ID" aria-label="Minecraft username or Discord ID" autocomplete="off" spellcheck="false"/><button type="submit">Search</button>';
      stateEl.appendChild(form);
      stateEl.appendChild(el('p', 'search-error'));
      window.FrostPlayers.bindSearch(form);
    }
  }

  function useAnimCanvas() {
    const canvas = document.createElement('canvas');
    canvas.width = ANIM_W;
    canvas.height = ANIM_H;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    try { ctx.drawImage(viewer.capeCanvas, 0, 0, ANIM_W, ANIM_H); } catch (err) {}
    viewer.capeCanvas = canvas;
    viewer.recreateCapeTexture();
    return ctx;
  }

  function animateCape(url) {
    if (!window.FrostGif) return;
    let ctx = null;
    function draw(img) {
      if (!ctx) ctx = useAnimCanvas();
      ctx.globalCompositeOperation = 'copy';
      ctx.drawImage(img, 0, 0, ANIM_W, ANIM_H);
      ctx.globalCompositeOperation = 'source-over';
      if (viewer.capeTexture) viewer.capeTexture.needsUpdate = true;
    }
    function wait(ms) {
      return new Promise(function (resolve) { animTimer = setTimeout(resolve, Math.max(0, ms)); });
    }
    async function stream(buffer) {
      const decoder = new ImageDecoder({ data: buffer, type: 'image/gif' });
      await decoder.tracks.ready;
      await decoder.completed;
      const track = decoder.tracks.selectedTrack;
      const count = track ? track.frameCount : 0;
      if (count < 2) { decoder.close(); return true; }
      let i = 0;
      let next = decoder.decode({ frameIndex: 0 });
      let due = performance.now();
      while (viewerCard.isConnected) {
        const result = await next;
        const img = result.image;
        const delay = window.FrostGif.frameDelay(img.duration ? img.duration / 1000 : 100);
        if (document.hidden) {
          img.close();
          await new Promise(function (resolve) { document.addEventListener('visibilitychange', resolve, { once: true }); });
          due = performance.now();
          next = decoder.decode({ frameIndex: i });
          continue;
        }
        draw(img);
        img.close();
        i = (i + 1) % count;
        next = decoder.decode({ frameIndex: i });
        due += delay;
        const now = performance.now();
        if (due < now - 250) due = now;
        await wait(due - now);
      }
      decoder.close();
      return true;
    }
    function cached(buffer) {
      const frames = [];
      let done = false;
      let idx = 0;
      let started = false;
      let due = 0;
      function step() {
        if (idx >= frames.length) {
          if (done && frames.length > 1) idx = 0;
          else {
            animTimer = setTimeout(step, 20);
            return;
          }
        }
        const frame = frames[idx++];
        draw(frame.canvas);
        const now = performance.now();
        due = Math.max(due + frame.delay, now - 250);
        animTimer = setTimeout(step, Math.max(0, due - now));
      }
      return window.FrostGif.decode(buffer, { width: 384, height: 192, maxFrames: ANIM_MAX_FRAMES }, function (frame) {
        frames.push(frame);
        if (!started && frames.length >= 2) {
          started = true;
          due = performance.now();
          step();
        }
      }).then(function () { done = true; }, function () { done = true; });
    }
    fetch(url).then(function (r) {
      if (!r.ok) throw new Error('http_' + r.status);
      return r.arrayBuffer();
    }).then(function (buffer) {
      if (typeof ImageDecoder === 'undefined') return cached(buffer);
      return stream(buffer.slice(0)).catch(function () { return cached(buffer); });
    }).catch(function () {});
  }

  function loadCape(cape) {
    if (!viewer || !cape) return;
    const result = viewer.loadCape(capeUrl(cape.file));
    const animate = function () {
        if (cape.animated && cape.animatedFile) animateCape(capeUrl(cape.animatedFile));
    };
    if (result && result.then) result.then(animate).catch(function () {});
    else animate();
  }

  function startViewer(data) {
    if (typeof skinview3d === 'undefined') return;
    const canvas = document.createElement('canvas');
    viewerCard.appendChild(canvas);
    const rect = viewerCard.getBoundingClientRect();
    try {
      viewer = new skinview3d.SkinViewer({
        canvas: canvas,
        width: Math.round(rect.width) || 400,
        height: Math.round(rect.height) || 500,
        zoom: (data.worn || []).some(function (item) { return item.slot === 'hat' || item.slot === 'back' || item.slot === 'pet' || item.slot === 'effect'; }) ? 0.6 : 0.85,
        pixelRatio: Math.min(window.devicePixelRatio || 1, 2)
      });
    } catch (err) {
      canvas.remove();
      return;
    }
    let viewerVisible = true;
    const syncPaused = function () { viewer.renderPaused = !viewerVisible || document.hidden; };
    if (window.IntersectionObserver) new IntersectionObserver(function (entries) { viewerVisible = entries[entries.length - 1].isIntersecting; syncPaused(); }).observe(viewerCard);
    document.addEventListener('visibilitychange', syncPaused);
    viewer.controls.enableZoom = false;
    viewer.controls.enablePan = false;
    viewer.autoRotate = true;
    viewer.autoRotateSpeed = 0.6;
    if (skinview3d.IdleAnimation) viewer.animation = new skinview3d.IdleAnimation();
    (viewer.playerWrapper || viewer.playerObject).rotation.y = Math.PI - 0.6;
    const skin = data.skinUrl || 'skin.png';
    const loaded = viewer.loadSkin(skin, { model: data.model === 'slim' ? 'slim' : 'default' });
    if (loaded && loaded.catch) loaded.catch(function () { viewer.loadSkin('skin.png'); });
    if (data.cape) {
      if (data.cape.mature) {
        const reveal = el('button', 'viewer-mature', 'Show mature cloak');
        reveal.type = 'button';
        reveal.addEventListener('click', function () {
          reveal.remove();
          loadCape(data.cape);
        });
        viewerCard.appendChild(reveal);
      } else {
        loadCape(data.cape);
      }
    }
    const dressing = window.Cosmetic3D ? (data.worn || []).map(function (item) {
      return window.Cosmetic3D.load(viewer, capeUrl('cosmetics/' + item.id + '.json') + (item.rev ? '?v=' + encodeURIComponent(item.rev) : '')).then(function (worn) {
        const stage = worn && worn.stage;
        if (!stage || !stage.roam) return;
        stage.roam();
        petStages.push(stage);
        viewer.zoom = Math.min(viewer.zoom, viewer.zoom * 26 / (stage.ring + stage.half * 0.8));
      }).catch(function () {});
    }) : [];
    Promise.all(dressing).then(function () {
      restZoom = viewer.zoom;
      if (data.emote) showEmote(data.emote);
    });
    viewerCard.appendChild(el('div', 'viewer-hint', 'Drag to rotate'));
    new ResizeObserver(function () {
      const r = viewerCard.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) viewer.setSize(Math.round(r.width), Math.round(r.height));
    }).observe(viewerCard);
  }

  let restZoom = null, emoteHandle = null, emoteMusic = null, emoteTurn = 0, tuneContext = null, carrier = null;
  const petStages = [];
  const MUSIC_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/><path class="viewer-music-off" d="M3 3l18 18"/></svg>';

  function emoteTune(info) {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!info.music || !Context) return null;
    const hashes = { dance: info.music, start: info.start }, tracks = {};
    let sources = [], turn = null, opening = null;
    const stop = function () {
      clearTimeout(turn);
      if (opening) opening.show('dance');
      opening = null;
      sources.forEach(function (s) { s.stop(); });
      sources = [];
    };
    const fetchTrack = function (phase) {
      return fetch(capeUrl('cosmetics/' + info.id + (phase === 'dance' ? '' : '__' + phase) + '.ogg') + '?v=' + encodeURIComponent(hashes[phase]), { cache: 'force-cache' }).then(function (r) {
        if (!r.ok) throw new Error('http_' + r.status);
        return r.arrayBuffer();
      }).then(function (data) {
        return new Promise(function (done, fail) { tuneContext.decodeAudioData(data, done, fail); });
      }).then(function (buffer) { tracks[phase] = buffer; });
    };
    const start = function (phase, at, loop) {
      const gain = tuneContext.createGain(), source = tuneContext.createBufferSource();
      gain.gain.value = 0.35;
      source.buffer = tracks[phase];
      source.loop = loop;
      source.connect(gain).connect(tuneContext.destination);
      source.start(at);
      sources.push(source);
    };
    return {
      load: function () {
        tuneContext = tuneContext || new Context();
        const wanted = ['dance', 'start'].filter(function (p) { return hashes[p] && !tracks[p]; });
        return Promise.all([tuneContext.resume()].concat(wanted.map(function (p) { return p === 'dance' ? fetchTrack(p) : fetchTrack(p).catch(function () {}); })));
      },
      play: function (stage) {
        stop();
        const intro = tracks.start && stage.names.indexOf('start') !== -1 ? tracks.start.duration : 0, now = tuneContext.currentTime;
        start('dance', now + intro, true);
        if (!intro) return;
        start('start', now, false);
        opening = stage;
        stage.show('start');
        turn = setTimeout(function () {
          opening = null;
          stage.show('dance');
        }, intro * 1000);
      },
      stop: stop
    };
  }

  function buildEmoteMusic(info, stage) {
    const tune = emoteTune(info);
    if (!tune) return null;
    const btn = el('button', 'viewer-music');
    btn.type = 'button';
    btn.innerHTML = MUSIC_ICON;
    const kind = info.sfx ? 'Sound' : 'Music';
    let on = true, ready = false, waiting = true, dead = false;
    const paint = function () {
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.title = 'Turn the ' + kind.toLowerCase() + (on ? ' off' : ' on');
      btn.setAttribute('aria-label', btn.title);
    };
    const play = function () {
      stage.show('dance');
      tune.play(stage);
    };
    const begin = function () {
      return tune.load().then(function () {
        if (dead) return;
        ready = true;
        waiting = false;
        paint();
        if (on && !document.hidden) play();
      }).catch(function () {
        if (dead) return;
        on = waiting = false;
        paint();
        btn.disabled = true;
        btn.title = kind + ' not available here';
        btn.setAttribute('aria-label', btn.title);
      });
    };
    btn.addEventListener('click', function () {
      on = !on;
      paint();
      if (!on) tune.stop();
      else if (ready) play();
      else begin();
    });
    const wake = function (e) {
      if (dead || !waiting || !on) return;
      if (!btn.contains(e.target)) begin();
    };
    const hidden = function () {
      if (!on || !ready) return;
      if (document.hidden) tune.stop();
      else play();
    };
    ['pointerup', 'touchend', 'keydown'].forEach(function (type) { document.addEventListener(type, wake, true); });
    document.addEventListener('visibilitychange', hidden);
    paint();
    viewerCard.appendChild(btn);
    begin();
    return {
      remove: function () {
        dead = true;
        tune.stop();
        ['pointerup', 'touchend', 'keydown'].forEach(function (type) { document.removeEventListener(type, wake, true); });
        document.removeEventListener('visibilitychange', hidden);
        btn.remove();
      }
    };
  }

  function showEmote(info) {
    if (!viewer || !window.Cosmetic3D) return;
    const turn = ++emoteTurn;
    if (emoteMusic) emoteMusic.remove();
    emoteMusic = null;
    if (emoteHandle) {
      if (carrier) carrier.release();
      carrier = null;
      emoteHandle.dispose();
      emoteHandle = null;
      if (restZoom) viewer.zoom = restZoom;
    }
    const calm = function () {
      petStages.forEach(function (p) { p.dance(false); });
      if (!emoteHandle) viewer.animation = skinview3d.IdleAnimation ? new skinview3d.IdleAnimation() : null;
    };
    if (!info) return calm();
    viewer.animation = { update: function () { if (carrier) carrier.update(); } };
    window.Cosmetic3D.load(viewer, capeUrl('cosmetics/' + info.id + '.json') + (info.rev ? '?v=' + encodeURIComponent(info.rev) : '')).then(function (handle) {
      if (turn !== emoteTurn) return handle.dispose();
      const stage = handle.stage;
      if (!stage || !stage.names) {
        handle.dispose();
        return calm();
      }
      emoteHandle = handle;
      carrier = window.Cosmetic3D.carry ? window.Cosmetic3D.carry(viewer, stage) : null;
      petStages.forEach(function (p) { p.dance(true); });
      viewer.zoom = Math.min(restZoom || viewer.zoom, stage.zoom);
      emoteMusic = buildEmoteMusic(info, stage);
    }).catch(function () { if (turn === emoteTurn) calm(); });
  }

  function stat(label, value, sub, muted) {
    const box = el('div', 'stat');
    box.appendChild(el('div', 'stat-label', label));
    box.appendChild(el('div', 'stat-value' + (muted ? ' is-muted' : ''), value));
    if (sub) box.appendChild(el('div', 'stat-sub', sub));
    return box;
  }

  function badgeEl(id, data) {
    const d = data || {};
    if (id === 'rank') {
      const rank = d.rank === 'staff' ? 'staff' : 'owner';
      const b = el('span', 'badge-rank badge-rank--' + rank);
      b.innerHTML = rank === 'owner' ? ICON_CROWN : ICON_SHIELD;
      b.appendChild(document.createTextNode(rank === 'owner' ? 'OWNER' : 'STAFF'));
      return b;
    }
    if (id === 'creator') {
      const tier = CREATOR_TIERS[d.creatorTier] ? d.creatorTier : Object.keys(CREATOR_TIERS)[0];
      return el('span', 'badge-creator badge-creator--' + tier, CREATOR_TIERS[tier].label);
    }
    if (id === 'lite') {
      const b = el('span', 'badge-lite');
      b.innerHTML = ICON_LITE;
      b.appendChild(document.createTextNode('LITE'));
      if (d.litePlan === 'annual') b.classList.add('badge-lite--annual');
      if (d.litePlan === 'gifted') b.classList.add('badge-lite--gifted');
      return b;
    }
    const b = el('span', 'badge-lite badge-advent');
    b.innerHTML = '<img class="badge-advent-img" src="winter2026_badge.png" alt="">';
    b.appendChild(document.createTextNode('ADVENT 2026'));
    return b;
  }

  function applyBadgeVisibility(hidden) {
    infoEl.querySelectorAll('[data-badge]').forEach(function (b) {
      b.style.display = hidden.indexOf(b.getAttribute('data-badge')) === -1 ? '' : 'none';
    });
  }

  function renderInfo(data) {
    infoEl.innerHTML = '';
    const hiddenBadges = Array.isArray(data.hiddenBadges) ? data.hiddenBadges : [];
    const nameRow = el('div', 'name-row');
    const nameWrap = el('span', 'name-wrap');
    nameWrap.appendChild(el('h1', null, data.name));
    nameRow.appendChild(nameWrap);
    if (data.rank === 'owner' || data.rank === 'staff') {
      const rank = el('span', 'badge-rank badge-rank--' + data.rank);
      rank.setAttribute('data-badge', 'rank');
      rank.innerHTML = data.rank === 'owner' ? ICON_CROWN : ICON_SHIELD;
      rank.appendChild(document.createTextNode(data.rank === 'owner' ? 'OWNER' : 'STAFF'));
      rank.title = data.rank === 'owner' ? 'FrostClient owner' : 'FrostClient staff team';
      nameRow.appendChild(rank);
    }
    if (data.creatorTier && CREATOR_TIERS[data.creatorTier]) {
      const tier = CREATOR_TIERS[data.creatorTier];
      const badge = el('span', 'badge-creator badge-creator--' + data.creatorTier, tier.label);
      badge.setAttribute('data-badge', 'creator');
      badge.tabIndex = 0;
      badge.setAttribute('aria-label', tier.title + ', ' + tier.sub);
      const tip = el('span', 'badge-tip');
      tip.appendChild(el('span', 'badge-tip-title', tier.title));
      tip.appendChild(el('span', 'badge-tip-sub', tier.sub));
      badge.appendChild(tip);
      nameRow.appendChild(badge);
    }
    if (data.lite) {
      const lite = el('span', 'badge-lite');
      lite.setAttribute('data-badge', 'lite');
      lite.innerHTML = ICON_LITE;
      lite.appendChild(document.createTextNode('LITE'));
      const plans = {
        annual: ['Active FrostClient Lite subscription', 'Yearly plan'],
        monthly: ['Active FrostClient Lite subscription', 'Monthly plan'],
        gifted: ['FrostClient Lite is gifted', 'Someone gifted this player Lite'],
        boost: ['Active FrostClient Lite', 'Server boost reward']
      };
      const info = plans[data.litePlan] || ['Active FrostClient Lite subscription', ''];
      if (data.litePlan === 'annual') lite.classList.add('badge-lite--annual');
      if (data.litePlan === 'gifted') lite.classList.add('badge-lite--gifted');
      lite.tabIndex = 0;
      lite.setAttribute('aria-label', info[0] + (info[1] ? ', ' + info[1] : ''));
      const tip = el('span', 'badge-tip');
      tip.appendChild(el('span', 'badge-tip-title', info[0]));
      if (info[1]) tip.appendChild(el('span', 'badge-tip-sub', info[1]));
      lite.appendChild(tip);
      nameRow.appendChild(lite);
    }
    if (data.adventBadge) {
      const adv = el('span', 'badge-lite badge-advent');
      adv.setAttribute('data-badge', 'advent_2026');
      adv.innerHTML = '<img class="badge-advent-img" src="winter2026_badge.png" alt="">';
      adv.appendChild(document.createTextNode('ADVENT 2026'));
      adv.tabIndex = 0;
      adv.setAttribute('aria-label', 'Advent 2026, opened the Frost Advent calendar');
      const tip = el('span', 'badge-tip');
      tip.appendChild(el('span', 'badge-tip-title', 'Advent 2026'));
      tip.appendChild(el('span', 'badge-tip-sub', 'Opened the Frost Advent calendar'));
      adv.appendChild(tip);
      nameRow.appendChild(adv);
    }
    if (data.online !== null && data.online !== undefined) {
      const pill = el('span', 'status-pill' + (data.online ? ' is-online' : ''), data.online ? 'Playing now' : 'Offline');
      const last = !data.online && data.lastSeen ? new Date(data.lastSeen) : null;
      if (last && !isNaN(last.getTime())) {
        pill.textContent = 'Last active ' + timeAgo(last);
        pill.dataset.tip = last.toLocaleString('en-US', { dateStyle: 'long', timeStyle: 'short' });
        pill.tabIndex = 0;
      }
      nameRow.appendChild(pill);
    }
    infoEl.appendChild(nameRow);
    applyBadgeVisibility(hiddenBadges);
    if (data.discord) {
      const row = el('div', 'discord-row');
      row.insertAdjacentHTML('beforeend', ICON_DISCORD);
      if (data.discord.avatar) {
        const img = el('img');
        img.src = data.discord.avatar;
        img.alt = '';
        img.addEventListener('error', function () { img.remove(); });
        row.appendChild(img);
      }
      row.appendChild(el('strong', null, data.discord.name || data.discord.username || 'Discord user'));
      if (data.discord.username && data.discord.name !== data.discord.username) row.appendChild(el('span', null, '@' + data.discord.username));
      infoEl.appendChild(row);
    } else if (data.modrinth) {
      const row = el('div', 'discord-row modrinth-row');
      row.insertAdjacentHTML('beforeend', ICON_MODRINTH);
      row.appendChild(el('strong', null, 'Plays through Modrinth'));
      row.appendChild(el('span', null, 'older version'));
      row.title = 'Plays on an older Frost modpack from Modrinth, not the FrostClient launcher';
      infoEl.appendChild(row);
    }
    if (Array.isArray(data.accounts) && data.accounts.length) {
      const alts = el('div', 'alt-accounts');
      alts.appendChild(el('span', 'alt-accounts-label', 'Also plays as'));
      data.accounts.forEach(function (acc) {
        const link = el('a', 'alt-account');
        link.href = window.FrostPlayers.prettyPath(acc.uuid) || '#';
        const img = el('img');
        img.src = headUrl(acc.uuid, 32);
        img.alt = '';
        img.loading = 'lazy';
        link.appendChild(img);
        link.appendChild(el('span', 'alt-account-name', acc.name));
        if (typeof acc.playtimeMs === 'number' && acc.playtimeMs > 0) link.appendChild(el('span', 'alt-account-time', formatPlaytime(acc.playtimeMs)));
        alts.appendChild(link);
      });
      infoEl.appendChild(alts);
    }
    const stats = el('div', 'stats');
    if (data.playtimeMs === null || data.playtimeMs === undefined) stats.appendChild(stat('Playtime', 'Hidden', 'by the player', true));
    else stats.appendChild(stat('Playtime', formatPlaytime(data.playtimeMs), 'on FrostClient'));
    const owned = (data.capes || []).length + (data.wardrobe || []).length;
    if (data.capesHidden) stats.appendChild(stat('Cosmetics owned', 'Private', 'hidden by the player', true));
    else if (data.capesUnknown) stats.appendChild(stat('Cosmetics owned', '—', 'couldn’t load right now', true));
    else stats.appendChild(stat('Cosmetics owned', String(owned), owned === 1 ? 'in the wardrobe' : 'cloaks, hats and more'));
    const since = data.memberSince ? formatDate(data.memberSince) : null;
    if (since) stats.appendChild(stat('Member since', since, null));
    else stats.appendChild(stat('Member since', data.earlyPlayer ? 'Early player' : 'Unknown', data.earlyPlayer ? 'before October 2026' : null, !data.earlyPlayer));
    if (typeof data.views === 'number') stats.appendChild(stat('Profile views', data.views.toLocaleString('en-US'), data.views === 1 ? 'unique visit' : 'unique visits'));
    infoEl.appendChild(stats);
    const worn = el('div', 'worn');
    if (data.cape) worn.appendChild(wornItem('Cloak', data.cape.name || data.cape.id, capeThumb(data.cape)));
    (data.worn || []).forEach(function (item) {
      const slot = SLOTS.find(function (s) { return s.id === item.slot; });
      worn.appendChild(wornItem(slot ? slot.one : 'Cosmetic', item.name, cosmeticThumb(item)));
    });
    infoEl.appendChild(worn);
  }

  function capeThumb(cape) {
    const thumb = el('div', 'cape-thumb');
    if (!cape.mature) thumb.style.backgroundImage = 'url("' + capeUrl(cape.file) + '")';
    return thumb;
  }

  function cosmeticThumb(item) {
    const img = el('img', 'cosmetic-thumb');
    img.src = capeUrl(item.file) + (item.rev ? '?v=' + encodeURIComponent(item.rev) : '');
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    if (item.animated !== false && window.CosmeticLive) window.CosmeticLive.watch(img, item.slot, capeUrl('cosmetics/' + item.id + '.json') + (item.rev ? '?v=' + encodeURIComponent(item.rev) : ''));
    return img;
  }

  function wornItem(label, name, thumb) {
    const box = el('div', 'equipped');
    const text = el('div', 'equipped-text');
    box.appendChild(thumb);
    text.appendChild(el('div', 'equipped-label', label));
    text.appendChild(el('div', 'equipped-name', name));
    box.appendChild(text);
    return box;
  }

  function wardrobeCard(item, slot, equipped) {
    const card = el(item.store ? 'a' : 'div', 'cape-card' + (item.mature ? ' is-mature' : ''));
    if (item.store) card.href = STORE_CAPE + encodeURIComponent(item.id);
    card.appendChild(slot.id === 'cloak' ? capeThumb(Object.assign({}, item, { mature: false })) : cosmeticThumb(item));
    card.appendChild(el('div', 'cape-card-name', item.name || item.id));
    card.appendChild(el('div', 'cape-card-kind', slot.one));
    const tags = el('div', 'cape-card-tags');
    if (equipped) tags.appendChild(el('span', 'cape-card-tag', 'Equipped'));
    const until = item.limitedUntil ? Date.parse(item.limitedUntil) : NaN;
    if (Number.isFinite(until)) {
      const limited = el('span', 'cape-card-tag is-limited', 'Limited');
      limited.dataset.tip = 'Limited until ' + new Date(until - 1).toLocaleDateString('en-US', { dateStyle: 'long' });
      limited.tabIndex = 0;
      tags.appendChild(limited);
    }
    if (tags.childNodes.length) card.appendChild(tags);
    if (item.mature) card.appendChild(el('span', 'cape-card-tag is-mature', 'Mature'));
    return card;
  }

  function renderWardrobe(data) {
    const grid = document.getElementById('capesGrid');
    const tabs = document.getElementById('wardrobeTabs');
    const wornIds = new Set((data.worn || []).map(function (item) { return item.id; }));
    const groups = SLOTS.map(function (slot) {
      const items = (slot.id === 'cloak' ? data.capes || [] : (data.wardrobe || []).filter(function (item) { return item.slot === slot.id; })).map(function (item) {
        return { item: item, slot: slot, equipped: slot.id === 'cloak' ? !!(data.cape && data.cape.id === item.id) : wornIds.has(item.id) };
      });
      items.sort(function (a, b) { return b.equipped - a.equipped || String(a.item.name).localeCompare(String(b.item.name), 'en', { sensitivity: 'base' }); });
      return { slot: slot, items: items };
    });
    const all = groups.reduce(function (list, group) { return list.concat(group.items); }, []);
    const hidden = data.capesHidden, unknown = data.capesUnknown;
    let active = 'all';
    document.getElementById('capesCount').textContent = all.length ? String(all.length) : '';
    function note(text) { grid.appendChild(el('div', 'empty-note', text)); }
    function show() {
      const group = groups.find(function (g) { return g.slot.id === active; });
      const items = group ? group.items : all;
      grid.innerHTML = '';
      tabs.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.slot === active)); });
      if (hidden) note(all.length ? 'This player keeps their collection private. Only what they are wearing is shown.' : 'This player keeps their collection private.');
      else if (unknown) note(all.length ? 'Only the equipped items could be loaded right now. Refresh in a moment to see the full collection.' : 'The collection couldn’t be loaded right now. Refresh in a moment.');
      else if (!items.length) note(group ? 'No ' + group.slot.many.toLowerCase() + ' yet.' : data.modrinth ? 'This player uses the default cloak. Frost cosmetics come with the FrostClient launcher.' : 'No Frost cosmetics to show yet.');
      items.forEach(function (entry) { grid.appendChild(wardrobeCard(entry.item, entry.slot, entry.equipped)); });
    }
    tabs.innerHTML = '';
    tabs.hidden = !all.length || hidden || unknown;
    [{ slot: { id: 'all', many: 'All' }, items: all }].concat(groups).forEach(function (group) {
      const tab = el('button', 'wardrobe-tab', group.slot.many);
      tab.type = 'button';
      tab.dataset.slot = group.slot.id;
      tab.setAttribute('role', 'tab');
      tab.appendChild(el('span', 'wardrobe-tab-count', String(group.items.length)));
      tab.addEventListener('click', function () { active = group.slot.id; show(); });
      tabs.appendChild(tab);
    });
    show();
    capesSection.hidden = false;
  }

  let winterBg = null;

  function startSnow(canvas) {
    const ctx = canvas.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let flakes = [];
    let w = 0;
    let h = 0;
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(160, (w * h) / 9000));
      flakes = Array.from({ length: count }, function () {
        const z = Math.pow(Math.random(), 1.7);
        return { x: Math.random() * w, y: Math.random() * h, r: 0.6 + z * 2.2, v: 0.25 + z * 0.9, a: 0.25 + z * 0.6, p: Math.random() * 6.28, z: z };
      });
    }
    function frame(now) {
      if (!winterBg || !canvas.isConnected) return;
      ctx.clearRect(0, 0, w, h);
      const wind = Math.sin((now || 0) * 0.0002) * 0.3;
      ctx.fillStyle = '#ffffff';
      for (const f of flakes) {
        ctx.globalAlpha = f.a;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
        if (still) continue;
        f.p += 0.01 + f.z * 0.01;
        f.y += f.v;
        f.x += wind * (0.4 + f.z) + Math.sin(f.p) * 0.25;
        if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
        if (f.x > w + 4) f.x = -4; else if (f.x < -4) f.x = w + 4;
      }
      ctx.globalAlpha = 1;
      if (!still && !document.hidden) requestAnimationFrame(frame);
    }
    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', function () { if (!document.hidden && !still) requestAnimationFrame(frame); });
    requestAnimationFrame(frame);
  }

  const SVG_NS = 'http://www.w3.org/2000/svg';
  let snowObserver = null;

  function snowCapPath(w, R) {
    const o = 2;
    const e = 1.5;
    const tail = R + 16;
    const topY = -o - e;
    const bumps = [3.2, 5.4, 2.4, 4.6, 3.6, 5.8, 2.8, 4.2, 5, 3, 4.8, 2.6];
    const x0 = -o + R;
    const x1 = w + o - R;
    let d = 'M' + (-o - e) + ' ' + tail;
    d += ' L' + (-o - e) + ' ' + (R + 2);
    d += ' A' + (R + o + e) + ' ' + (R + o + e) + ' 0 0 1 ' + x0 + ' ' + topY;
    const steps = Math.max(4, Math.round((x1 - x0) / 34));
    let px = x0;
    let py = topY;
    for (let i = 1; i <= steps; i++) {
      const x = x0 + ((x1 - x0) * i) / steps;
      const peak = i === steps ? topY : topY - bumps[i % bumps.length];
      const cx = (px + x) / 2;
      const cy = Math.min(py, peak) - bumps[(i + 5) % bumps.length] * 0.9;
      d += ' Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + x.toFixed(1) + ' ' + peak.toFixed(1);
      px = x;
      py = peak;
    }
    d += ' A' + (R + o + e) + ' ' + (R + o + e) + ' 0 0 1 ' + (w + o + e) + ' ' + (R + 2);
    d += ' L' + (w + o + e) + ' ' + tail;
    const inset = 3;
    const over = 5;
    d += ' Q' + (w - 1) + ' ' + (R + 8) + ' ' + (w - inset) + ' ' + (R + 1);
    d += ' A' + (R - inset) + ' ' + (R - over) + ' 0 0 0 ' + (w - R) + ' ' + over;
    const inner = Math.max(3, Math.round((w - 2 * R) / 22));
    for (let i = 1; i <= inner; i++) {
      const x = w - R - ((w - 2 * R) * i) / inner;
      const y = over + (i % 3 === 0 ? 2.6 : i % 2 ? 0.8 : 1.6);
      d += ' L' + x.toFixed(1) + ' ' + y.toFixed(1);
    }
    d += ' A' + (R - inset) + ' ' + (R - over) + ' 0 0 0 ' + inset + ' ' + (R + 1);
    d += ' Q1 ' + (R + 8) + ' ' + (-o - e) + ' ' + tail + ' Z';
    return d;
  }

  function drawSnowCap() {
    const old = viewerCard.querySelector('.frame-snow');
    if (old) old.remove();
    if (!viewerCard.classList.contains('frame-winter')) return;
    const w = viewerCard.clientWidth;
    if (!w) return;
    const R = parseFloat(getComputedStyle(viewerCard).borderTopLeftRadius) || 24;
    const pad = 12;
    const h = R + 30;
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'frame-snow');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('width', String(w + pad * 2));
    svg.setAttribute('height', String(h + pad));
    svg.setAttribute('viewBox', -pad + ' ' + -pad + ' ' + (w + pad * 2) + ' ' + (h + pad));
    svg.style.left = -pad + 'px';
    svg.style.top = -pad + 'px';
    const defs = document.createElementNS(SVG_NS, 'defs');
    defs.innerHTML = '<linearGradient id="snowFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="0.55" stop-color="#f1f8fd"/><stop offset="1" stop-color="#cfe5f4"/></linearGradient>';
    svg.appendChild(defs);
    const shade = document.createElementNS(SVG_NS, 'path');
    shade.setAttribute('d', snowCapPath(w, R));
    shade.setAttribute('fill', '#8fbfe0');
    shade.setAttribute('fill-opacity', '0.45');
    shade.setAttribute('transform', 'translate(0 2)');
    svg.appendChild(shade);
    const snow = document.createElementNS(SVG_NS, 'path');
    snow.setAttribute('d', snowCapPath(w, R));
    snow.setAttribute('fill', 'url(#snowFill)');
    svg.appendChild(snow);
    const drips = document.createElementNS(SVG_NS, 'path');
    let dd = '';
    [0.22, 0.47, 0.71].forEach(function (f, i) {
      const x = R + (w - 2 * R) * f;
      const len = [5, 7, 4.5][i];
      dd += 'M' + (x - 1.4).toFixed(1) + ' 6 L' + x.toFixed(1) + ' ' + (6 + len) + ' L' + (x + 1.4).toFixed(1) + ' 6Z';
    });
    drips.setAttribute('d', dd);
    drips.setAttribute('fill', '#e6f6fe');
    drips.setAttribute('fill-opacity', '0.9');
    svg.appendChild(drips);
    viewerCard.appendChild(svg);
  }

  function setBgLayer(cls, bodyCls, on, build) {
    document.body.classList.toggle(bodyCls, on);
    let layer = document.querySelector('.' + cls);
    if (on && !layer) {
      layer = el('div', cls);
      layer.setAttribute('aria-hidden', 'true');
      const topo = document.querySelector('.topo-bg');
      if (topo && topo.parentNode) topo.parentNode.insertBefore(layer, topo.nextSibling);
      else document.body.insertBefore(layer, document.body.firstChild);
      build(layer);
    } else if (!on && layer) {
      layer.remove();
    }
  }

  function buildLights(layer) {
    const colors = [['#ef4444', 'rgba(239,68,68,0.35)'], ['#facc15', 'rgba(250,204,21,0.3)'], ['#22c55e', 'rgba(34,197,94,0.3)'], ['#3b82f6', 'rgba(59,130,246,0.32)'], ['#f472b6', 'rgba(244,114,182,0.3)']];
    const count = 42;
    const sag = 7;
    const base = 80;
    let d = 'M0 ' + base;
    const spans = 7;
    for (let i = 0; i < spans; i++) {
      const x0 = (i / spans) * 100;
      const x1 = ((i + 1) / spans) * 100;
      d += ' Q' + ((x0 + x1) / 2) + ' ' + (base + sag * 2) + ' ' + x1 + ' ' + base;
    }
    layer.innerHTML = '<svg viewBox="0 0 100 120" preserveAspectRatio="none"><path d="' + d + '" fill="none" stroke="#2a302c" stroke-width="0.35" vector-effect="non-scaling-stroke" style="stroke-width:2px"/></svg>';
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const local = (t * spans) % 1;
      const y = base + sag * 4 * local * (1 - local);
      const c = colors[i % colors.length];
      const b = el('span', 'bulb');
      b.style.left = (t * 100) + '%';
      b.style.top = (y + 3) + 'px';
      b.style.setProperty('--c', c[0]);
      b.style.setProperty('--g', c[1]);
      b.style.setProperty('--d', (3 + (i * 7) % 5) + 's');
      b.style.setProperty('--t', (-(i * 1.3) % 4) + 's');
      layer.appendChild(b);
    }
    for (let i = 0; i < 9; i++) {
      const k = el('span', 'bokeh');
      const size = 60 + ((i * 37) % 90);
      k.style.width = size + 'px';
      k.style.height = size + 'px';
      k.style.left = ((i * 23 + 7) % 100) + '%';
      k.style.top = (25 + (i * 31) % 70) + '%';
      k.style.setProperty('--c', colors[i % colors.length][0]);
      k.style.setProperty('--d', (14 + i * 3) + 's');
      layer.appendChild(k);
    }
  }

  function startStars(canvas, layer) {
    const ctx = canvas.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stars = [];
    let shot = null;
    let nextShot = 0;
    let w = 0;
    let h = 0;
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(220, (w * h) / 7000));
      stars = Array.from({ length: count }, function () {
        const z = Math.random();
        return { x: Math.random() * w, y: Math.random() * h, r: 0.3 + z * 1.3, p: Math.random() * 6.28, s: 0.5 + Math.random() * 1.5, z: z, c: Math.random() < 0.2 ? '#c7d2fe' : '#ffffff' };
      });
    }
    function frame(now) {
      if (!layer.isConnected) return;
      const t = now || 0;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        ctx.globalAlpha = (0.3 + s.z * 0.6) * (0.6 + Math.sin(t * 0.001 * s.s + s.p) * 0.4);
        ctx.fillStyle = s.c;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (still) continue;
        s.y += 0.04 + s.z * 0.08;
        if (s.y > h + 2) { s.y = -2; s.x = Math.random() * w; }
      }
      if (!still) {
        if (!shot && t > nextShot) {
          shot = { x: Math.random() * w * 0.8 + w * 0.1, y: Math.random() * h * 0.35, vx: -(5 + Math.random() * 3), vy: 2 + Math.random() * 1.5, life: 1 };
          nextShot = t + 4000 + Math.random() * 7000;
        }
        if (shot) {
          const g = ctx.createLinearGradient(shot.x, shot.y, shot.x - shot.vx * 14, shot.y - shot.vy * 14);
          g.addColorStop(0, 'rgba(255,255,255,' + shot.life + ')');
          g.addColorStop(1, 'rgba(165,180,252,0)');
          ctx.globalAlpha = 1;
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(shot.x, shot.y);
          ctx.lineTo(shot.x - shot.vx * 14, shot.y - shot.vy * 14);
          ctx.stroke();
          shot.x += shot.vx;
          shot.y += shot.vy;
          shot.life -= 0.012;
          if (shot.life <= 0 || shot.x < -50 || shot.y > h + 50) shot = null;
        }
      }
      ctx.globalAlpha = 1;
      if (!still && !document.hidden) requestAnimationFrame(frame);
    }
    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', function () { if (!document.hidden && !still && layer.isConnected) requestAnimationFrame(frame); });
    requestAnimationFrame(frame);
  }

  function startEmbers(canvas, layer) {
    const ctx = canvas.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let parts = [];
    let w = 0;
    let h = 0;
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, (w * h) / 16000));
      parts = Array.from({ length: count }, function () {
        const z = Math.random();
        return { x: Math.random() * w, y: Math.random() * h, r: 0.6 + z * 1.8, v: 0.15 + z * 0.45, p: Math.random() * 6.28, z: z };
      });
    }
    function frame(now) {
      if (!layer.isConnected) return;
      ctx.clearRect(0, 0, w, h);
      for (const f of parts) {
        const tw = 0.55 + Math.sin((now || 0) * 0.002 + f.p * 3) * 0.45;
        ctx.globalAlpha = (0.25 + f.z * 0.55) * tw;
        ctx.fillStyle = f.z > 0.6 ? '#ffe28a' : '#ffb020';
        ctx.shadowColor = '#ffc940';
        ctx.shadowBlur = 6 * f.z;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
        if (still) continue;
        f.p += 0.008;
        f.y -= f.v;
        f.x += Math.sin(f.p) * 0.25;
        if (f.y < -6) { f.y = h + 6; f.x = Math.random() * w; }
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      if (!still && !document.hidden) requestAnimationFrame(frame);
    }
    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', function () { if (!document.hidden && !still && layer.isConnected) requestAnimationFrame(frame); });
    requestAnimationFrame(frame);
  }

  function applyCosmetics(cosmetics) {
    const c = cosmetics || {};
    viewerCard.classList.toggle('frame-winter', c.frame === 'winter_2026');
    viewerCard.classList.toggle('frame-lite', c.frame === 'lite');
    viewerCard.classList.toggle('frame-lite-annual', c.frame === 'lite_annual');
    viewerCard.classList.toggle('frame-staff', c.frame === 'staff');
    viewerCard.classList.toggle('frame-owner', c.frame === 'owner');
    viewerCard.classList.toggle('frame-ember', c.frame === 'ember');
    viewerCard.classList.toggle('frame-midnight', c.frame === 'midnight');
    viewerCard.classList.toggle('frame-frostbite', c.frame === 'frostbite');
    const oldTag = viewerCard.querySelector('.frame-tag');
    if (oldTag) oldTag.remove();
    if (c.frame === 'staff' || c.frame === 'owner') {
      const tag = el('span', 'frame-tag frame-tag--' + c.frame);
      tag.innerHTML = c.frame === 'owner' ? ICON_CROWN : ICON_SHIELD;
      tag.appendChild(document.createTextNode(c.frame === 'owner' ? 'OWNER' : 'STAFF'));
      viewerCard.appendChild(tag);
    }
    setBgLayer('aurora-bg', 'bg-staff', c.background === 'staff_aurora', function (layer) {
      layer.innerHTML = '<i></i><i></i><i></i>';
    });
    setBgLayer('lights-bg', 'bg-lights', c.background === 'xmas_lights', buildLights);
    setBgLayer('nebula-bg', 'bg-nebula', c.background === 'nebula', function (layer) {
      layer.innerHTML = '<i></i><i></i><i></i><b></b>';
    });
    setBgLayer('starfield-bg', 'bg-starfield', c.background === 'starfield', function (layer) {
      const canvas = el('canvas');
      layer.appendChild(canvas);
      startStars(canvas, layer);
    });
    setBgLayer('crown-bg', 'bg-owner', c.background === 'owner_gold', function (layer) {
      const canvas = el('canvas');
      layer.appendChild(canvas);
      startEmbers(canvas, layer);
    });
    const liteBg = c.background === 'lite_bolts' || c.background === 'lite_bolts_gold';
    document.body.classList.toggle('bg-lite', liteBg);
    let liteLayer = document.querySelector('.lite-bg');
    if (liteBg && !liteLayer) {
      liteLayer = el('div', 'lite-bg');
      liteLayer.setAttribute('aria-hidden', 'true');
      const topo = document.querySelector('.topo-bg');
      if (topo && topo.parentNode) topo.parentNode.insertBefore(liteLayer, topo.nextSibling);
      else document.body.insertBefore(liteLayer, document.body.firstChild);
    } else if (!liteBg && liteLayer) {
      liteLayer.remove();
      liteLayer = null;
    }
    if (liteLayer) liteLayer.classList.toggle('is-gold', c.background === 'lite_bolts_gold');
    drawSnowCap();
    if (c.frame === 'winter_2026' && !snowObserver && window.ResizeObserver) {
      let lastW = 0;
      snowObserver = new ResizeObserver(function () {
        if (viewerCard.clientWidth !== lastW) {
          lastW = viewerCard.clientWidth;
          drawSnowCap();
        }
      });
      snowObserver.observe(viewerCard);
    }
    const snow = c.background === 'snow_2026';
    document.body.classList.toggle('bg-snow', snow);
    if (snow && !winterBg) {
      winterBg = el('div', 'winter-bg');
      winterBg.setAttribute('aria-hidden', 'true');
      winterBg.innerHTML = '<svg viewBox="0 0 1440 260" preserveAspectRatio="none"><path fill="rgba(200,225,255,0.06)" d="M0 120C160 70 300 90 460 120S760 170 920 120 1240 60 1440 100V260H0z"/><path fill="rgba(220,238,255,0.09)" d="M0 170C200 130 360 150 540 175S860 215 1040 180 1300 140 1440 160V260H0z"/><path fill="rgba(235,245,255,0.12)" d="M0 215C220 190 420 205 640 222S1000 245 1200 225 1380 205 1440 210V260H0z"/></svg><canvas></canvas>';
      const topo = document.querySelector('.topo-bg');
      if (topo && topo.parentNode) topo.parentNode.insertBefore(winterBg, topo.nextSibling);
      else document.body.insertBefore(winterBg, document.body.firstChild);
      startSnow(winterBg.querySelector('canvas'));
    } else if (!snow && winterBg) {
      winterBg.remove();
      winterBg = null;
    }
  }

  let shownProfile = null;

  function render(data) {
    shownProfile = data;
    if (!data.cape) data.cape = DEFAULT_CAPE;
    applyCosmetics(data.cosmetics);
    document.title = data.name + ' | Frost Players';
    profileEl.removeAttribute('aria-busy');
    renderInfo(data);
    renderSocials(data.socials || {});
    renderWardrobe(data);
    startViewer(data);
    setCanonical(data.name);
    attachOwnerTools(data.name, false);
    attachFriendTools(data);
  }

  function friendState(friends, uuid) {
    const id = friendsApi.normUuid(uuid);
    const match = function (list) {
      return (list || []).find(function (f) { return friendsApi.normUuid(f.uuid) === id; }) || null;
    };
    if (match(friends.friends)) return { state: 'friend', entry: match(friends.friends) };
    if (match(friends.incoming)) return { state: 'incoming', entry: match(friends.incoming) };
    if (match(friends.outgoing)) return { state: 'outgoing', entry: match(friends.outgoing) };
    return { state: 'none', entry: null };
  }

  function attachFriendTools(data) {
    const nameRow = document.querySelector('#info .name-row');
    const nameWrap = nameRow && nameRow.querySelector('.name-wrap');
    if (!nameRow || !friendsApi || data.modrinth) return;
    const btn = el('button', 'friend-btn');
    btn.type = 'button';
    btn.hidden = true;
    const note = el('span', 'friend-note');
    nameRow.appendChild(btn);
    nameRow.appendChild(note);
    if (!auth || !auth.loadToken()) {
      btn.hidden = false;
      btn.textContent = 'Add friend';
      btn.addEventListener('click', function () { auth.login(); });
      return;
    }
    let current = null;
    const paint = function (friends) {
      note.textContent = '';
      if (!friends || !friends.me || friendsApi.normUuid(friends.me.uuid) === friendsApi.normUuid(data.uuid)) {
        btn.hidden = true;
        return;
      }
      current = friendState(friends, data.uuid);
      btn.hidden = false;
      btn.disabled = false;
      btn.className = 'friend-btn';
      const isFriend = current.state === 'friend';
      nameWrap.classList.toggle('is-friend', isFriend);
      const oldTip = nameWrap.querySelector('.badge-tip');
      if (oldTip) oldTip.remove();
      if (isFriend) {
        nameWrap.tabIndex = 0;
        const tip = el('span', 'badge-tip');
        tip.appendChild(el('span', 'badge-tip-title', 'In your friend list'));
        nameWrap.appendChild(tip);
      } else nameWrap.removeAttribute('tabindex');
      if (isFriend) {
        btn.textContent = 'Remove friend';
        btn.classList.add('is-remove');
      } else if (current.state === 'incoming') {
        btn.textContent = 'Accept friend request';
        btn.classList.add('is-primary');
      } else if (current.state === 'outgoing') {
        btn.textContent = 'Cancel request';
        note.textContent = 'Request sent';
      } else if (data.friendRequests === false) {
        btn.textContent = 'Add friend';
        btn.disabled = true;
        note.textContent = 'Not accepting friend requests';
      } else {
        btn.textContent = 'Add friend';
        btn.classList.add('is-primary');
      }
    };
    const handle = function (promise) {
      btn.disabled = true;
      promise.then(function (res) {
        if (res && res.ok === false) {
          const msg = { requests_closed: 'Not accepting friend requests', limit: 'Your friend list is full', already_friends: 'Already friends', rate_limited: 'Too many changes, wait a minute', no_account: 'Play FrostClient once to use friends', unknown_player: 'Player not found' }[res.error] || "Couldn't update. Try again.";
          if (res.me) paint(res);
          note.textContent = msg;
          if (res.error === 'requests_closed') btn.disabled = true;
          else btn.disabled = false;
          return;
        }
        if (res) paint(res);
      }).catch(function () {
        btn.disabled = false;
        note.textContent = "Couldn't update. Try again.";
      });
    };
    btn.addEventListener('click', function () {
      if (!current) return;
      if (current.state === 'friend') {
        friendsApi.removeFriend({ uuid: current.entry.uuid, name: data.name }).then(function (res) {
            if (res) paint(res);
        }).catch(function () {
            note.textContent = "Couldn't update. Try again.";
        });
      } else if (current.state === 'incoming') handle(auth.friendAction('accept', { uuid: current.entry.uuid }));
      else if (current.state === 'outgoing') handle(auth.friendAction('cancel', { uuid: current.entry.uuid }));
      else handle(auth.friendAction('add', { name: data.name }));
    });
    auth.getFriends().then(function (friends) {
      if (friends && friends.error === 'no_account') {
        btn.hidden = false;
        btn.disabled = true;
        btn.textContent = 'Add friend';
        note.textContent = 'Play FrostClient once to use friends';
        return;
      }
      paint(friends);
    }).catch(function () {});
    document.addEventListener('frost-friends', function (e) {
        if (e.detail && e.detail.me) paint(e.detail);
    });
  }

  function renderFriendsPage() {
    document.title = 'Friends | Frost Players';
    profileEl.hidden = true;
    capesSection.hidden = true;
    const main = document.getElementById('main');
    const page = el('section', 'friends-page');
    const head = el('div', 'friends-page-head');
    head.appendChild(el('h1', null, 'Friends'));
    const sub = el('p', 'friends-page-sub', 'Your FrostClient friends. Changes here show up in game too.');
    head.appendChild(sub);
    page.appendChild(head);
    const body = el('div', 'friends-page-body');
    body.appendChild(el('div', 'skeleton skel-stats'));
    page.appendChild(body);
    main.appendChild(page);
    const section = function (title, items, build, empty) {
      const box = el('div', 'friends-section');
      const h = el('div', 'section-head');
      h.appendChild(el('h2', null, title));
      h.appendChild(el('span', 'section-count', items.length ? String(items.length) : ''));
      box.appendChild(h);
      const list = el('div', 'friends-list');
      if (!items.length && empty) list.appendChild(el('p', 'friends-empty', empty));
      items.forEach(function (item) { list.appendChild(build(item)); });
      box.appendChild(list);
      return box;
    };
    const actionBtn = function (label, cls, fn) {
      const b = el('button', 'friend-action ' + cls, label);
      b.type = 'button';
      b.addEventListener('click', function () {
        b.disabled = true;
        fn().catch(function () {}).then(function () { b.disabled = false; });
      });
      return b;
    };
    const paint = function (data) {
      body.innerHTML = '';
      if (data && data.error === 'no_account') {
        body.appendChild(el('p', 'friends-empty', 'Play FrostClient once with this Discord account to use friends.'));
        return;
      }
      const incoming = data.incoming || [];
      if (incoming.length) {
        body.appendChild(section('Friend requests', incoming, function (req) {
          const row = friendsApi.friendRow(req, { status: 'Wants to be your friend' });
          const acts = el('div', 'friend-actions');
          acts.appendChild(actionBtn('Accept', 'is-primary', function () { return auth.friendAction('accept', { uuid: req.uuid }); }));
          acts.appendChild(actionBtn('Decline', '', function () { return auth.friendAction('decline', { uuid: req.uuid }); }));
          row.appendChild(acts);
          return row;
        }));
      }
      const friends = friendsApi.sortFriends(data.friends);
      body.appendChild(section('All friends', friends, function (friend) {
        const row = friendsApi.friendRow(friend);
        const remove = friendsApi.iconButton('friend-remove', 'Remove ' + friend.name, friendsApi.ICON_X);
        remove.addEventListener('click', function () {
            friendsApi.removeFriend(friend).catch(function () {});
        });
        row.appendChild(remove);
        return row;
      }, 'No friends yet. Open a player profile and press Add friend, or add friends in game.'));
      const outgoing = data.outgoing || [];
      if (outgoing.length) {
        body.appendChild(section('Sent requests', outgoing, function (req) {
          const row = friendsApi.friendRow(req, { status: 'Waiting for an answer' });
          const acts = el('div', 'friend-actions');
          acts.appendChild(actionBtn('Cancel', '', function () { return auth.friendAction('cancel', { uuid: req.uuid }); }));
          row.appendChild(acts);
          return row;
        }));
      }
    };
    if (!auth || !auth.loadToken()) {
      auth.login('/friends');
      return;
    }
    auth.getFriends(true).then(paint).catch(function (err) {
      if (err && err.expired) return auth.login('/friends');
      body.innerHTML = '';
      body.appendChild(el('p', 'friends-empty', 'Couldn’t load your friends. Check your connection and try again.'));
    });
    document.addEventListener('frost-friends', function (e) {
        if (e.detail && e.detail.me) paint(e.detail);
    });
  }

  function setCanonical(name) {
    const canonical = window.FrostPlayers.prettyPath(name);
    if (!canonical) return;
    const current = window.location.pathname.replace(/^\/+/, '') + window.location.search;
    if (current === canonical.replace(/^\/+/, '')) return;
    try {
        history.replaceState(null, '', canonical + window.location.hash);
    } catch (e) {}
  }

  let editData = null;
  let editModal = null;

  function socialValid(key, value) {
    const rule = SOCIAL_RULES[key];
    let url;
    try {
        url = new URL(/^https?:\/\//i.test(value) ? value : 'https://' + value);
    } catch (e) {
        return false;
    }
    return rule.hosts.indexOf(url.hostname.toLowerCase()) !== -1 && !url.port && !url.username && rule.re.test(url.pathname);
  }

  function buildEditModal() {
    if (editModal) return editModal;
    const overlay = el('div', 'modal-overlay');
    overlay.hidden = true;
    const dialog = el('div', 'modal');
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-labelledby', 'editTitle');
    const head = el('div', 'modal-head');
    const title = el('h2', null, 'Edit profile');
    title.id = 'editTitle';
    head.appendChild(title);
    const close = el('button', 'modal-close');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close');
    close.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
    close.addEventListener('click', closeEditModal);
    head.appendChild(close);
    dialog.appendChild(head);
    const tabs = el('div', 'modal-tabs');
    tabs.setAttribute('role', 'tablist');
    tabs.setAttribute('aria-label', 'Profile settings');
    const panels = {};
    EDIT_TABS.forEach(function (t) {
      const tab = el('button', 'modal-tab', t.label);
      tab.type = 'button';
      tab.id = 'editTab-' + t.id;
      tab.dataset.tab = t.id;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', 'editPanel-' + t.id);
      tab.addEventListener('click', function () { selectEditTab(t.id); });
      tabs.appendChild(tab);
      const panel = el('div', 'modal-panel');
      panel.id = 'editPanel-' + t.id;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      panels[t.id] = panel;
    });
    const indicator = el('span', 'modal-tab-indicator');
    indicator.setAttribute('aria-hidden', 'true');
    tabs.appendChild(indicator);
    tabs.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const ids = EDIT_TABS.map(function (t) { return t.id; });
      const current = ids.indexOf(tabs.querySelector('[aria-selected="true"]').dataset.tab);
      const next = ids[(current + (e.key === 'ArrowRight' ? 1 : ids.length - 1)) % ids.length];
      selectEditTab(next);
      tabs.querySelector('[data-tab="' + next + '"]').focus();
    });
    dialog.appendChild(tabs);
    EDIT_TABS.forEach(function (t) { dialog.appendChild(panels[t.id]); });

    const links = el('form', 'modal-section');
    links.noValidate = true;
    links.appendChild(el('p', 'modal-hint', 'Shown on your profile. Only official channel links are accepted.'));
    Object.keys(SOCIAL_RULES).forEach(function (key) {
      const rule = SOCIAL_RULES[key];
      const field = el('label', 'link-field');
      const icon = el('span', 'link-field-icon');
      icon.innerHTML = rule.icon;
      field.appendChild(icon);
      const input = el('input');
      input.type = 'url';
      input.name = key;
      input.placeholder = rule.placeholder;
      input.autocomplete = 'off';
      input.spellcheck = false;
      input.setAttribute('aria-label', rule.label + ' link');
      input.addEventListener('input', function () {
        field.classList.remove('is-invalid');
        error.textContent = '';
      });
      field.appendChild(input);
      links.appendChild(field);
      const error = el('p', 'link-error');
      error.dataset.for = key;
      links.appendChild(error);
    });
    const linksFoot = el('div', 'modal-actions');
    const linksStatus = el('span', 'modal-status');
    linksStatus.setAttribute('role', 'status');
    const save = el('button', 'btn-save', 'Save links');
    save.type = 'submit';
    linksFoot.appendChild(linksStatus);
    linksFoot.appendChild(save);
    links.appendChild(linksFoot);
    links.addEventListener('submit', function (e) {
      e.preventDefault();
      const socials = {};
      let bad = false;
      Object.keys(SOCIAL_RULES).forEach(function (key) {
        const input = links.querySelector('input[name="' + key + '"]');
        const value = input.value.trim();
        const error = links.querySelector('.link-error[data-for="' + key + '"]');
        if (value && !socialValid(key, value)) {
          bad = true;
          input.parentElement.classList.add('is-invalid');
          error.textContent = 'Use your official ' + SOCIAL_RULES[key].label + ' link, like ' + SOCIAL_RULES[key].placeholder;
        }
        socials[key] = value;
      });
      if (bad) return;
      save.disabled = true;
      linksStatus.className = 'modal-status';
      linksStatus.textContent = 'Saving...';
      auth.saveSocials(socials).then(function (res) {
        editData = res;
        fillLinks();
        renderSocials(res.socials || {});
        linksStatus.className = 'modal-status is-ok';
        linksStatus.textContent = 'Saved';
      }).catch(function (err) {
        linksStatus.className = 'modal-status is-error';
        if (err && err.message === 'bad_social' && err.field) {
          const input = links.querySelector('input[name="' + err.field + '"]');
          if (input) input.parentElement.classList.add('is-invalid');
          linksStatus.textContent = 'That ' + SOCIAL_RULES[err.field].label + ' link is not an official channel link.';
        } else linksStatus.textContent = "Couldn't save. Try again.";
      }).then(function () {
          save.disabled = false;
      });
    });
    panels.links.appendChild(links);

    const privacy = el('div', 'modal-section');
    privacy.appendChild(el('p', 'modal-hint', 'Choose what visitors see on your profile. Changes are saved right away.'));
    const status = el('p', 'settings-status');
    status.setAttribute('role', 'status');
    privacy.appendChild(status);
    privacy.appendChild(el('div', 'settings-list'));
    panels.privacy.appendChild(privacy);
    const style = el('div', 'modal-section style-section');
    style.appendChild(el('p', 'modal-hint', 'Pick how your profile looks. New styles come from events like the Advent calendar.'));
    const styleStatus = el('p', 'settings-status style-status');
    styleStatus.setAttribute('role', 'status');
    style.appendChild(styleStatus);
    style.appendChild(el('div', 'style-body'));
    panels.style.appendChild(style);
    const mc = el('div', 'modal-section mc-section');
    mc.appendChild(el('p', 'modal-hint', 'Pick your main Minecraft account. Links to your Discord ID open this account, and it is listed first on your profile.'));
    const mcStatus = el('p', 'settings-status mc-status');
    mcStatus.setAttribute('role', 'status');
    mc.appendChild(mcStatus);
    mc.appendChild(el('div', 'mc-accounts'));
    panels.minecraft.appendChild(mc);
    const friendsBox = el('div', 'modal-section friend-settings');
    friendsBox.appendChild(el('p', 'modal-hint', 'The same settings as in game. Changes sync to FrostClient right away.'));
    const friendsStatus = el('p', 'settings-status friend-settings-status');
    friendsStatus.setAttribute('role', 'status');
    friendsBox.appendChild(friendsStatus);
    friendsBox.appendChild(el('div', 'friend-settings-body'));
    panels.friends.appendChild(friendsBox);

    const foot = el('div', 'modal-foot');
    foot.appendChild(el('span', null, 'Signed in with Discord'));
    const out = el('button', 'settings-signout', 'Sign out');
    out.type = 'button';
    out.addEventListener('click', function () { auth.logout(); });
    foot.appendChild(out);
    dialog.appendChild(foot);

    overlay.appendChild(dialog);
    overlay.addEventListener('mousedown', function (e) {
        if (e.target === overlay) closeEditModal();
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !overlay.hidden) closeEditModal();
    });
    document.body.appendChild(overlay);
    editModal = overlay;
    window.addEventListener('resize', function () {
        if (!overlay.hidden) moveTabIndicator();
    });
    return overlay;
  }

  function fillLinks() {
    const socials = (editData && editData.socials) || {};
    Object.keys(SOCIAL_RULES).forEach(function (key) {
      const input = editModal.querySelector('input[name="' + key + '"]');
      input.value = socials[key] || '';
      input.parentElement.classList.remove('is-invalid');
      editModal.querySelector('.link-error[data-for="' + key + '"]').textContent = '';
    });
  }

  function openEditModal() {
    if (!editData) return;
    const overlay = buildEditModal();
    renderSettings(editData);
    renderStyle(editData);
    renderMinecraft(editData);
    fillLinks();
    setSettingsStatus('', '');
    setFriendStatus('', '');
    overlay.querySelector('.modal-status').textContent = '';
    overlay.hidden = false;
    selectEditTab('privacy');
    document.body.classList.add('modal-open');
    overlay.querySelector('.modal-tab[aria-selected="true"]').focus();
  }

  function closeEditModal() {
    if (!editModal) return;
    editModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (window.location.hash === '#settings') {
      try {
          history.replaceState(null, '', window.location.pathname + window.location.search);
      } catch (e) {}
    }
    const btn = document.querySelector('.edit-profile-btn');
    if (btn) btn.focus();
  }

  function setSettingsStatus(text, kind) {
    const status = editModal.querySelector('.settings-status');
    status.textContent = text || '';
    status.className = 'settings-status' + (kind ? ' is-' + kind : '');
  }

  function renderSettings(data) {
    const list = editModal.querySelector('.settings-list');
    list.innerHTML = '';
    SETTINGS_OPTIONS.forEach(function (opt) {
      const locked = opt.lite && !data.lite;
      const row = el('label', 'settings-row' + (locked ? ' is-locked' : ''));
      const text = el('div', 'settings-text');
      const label = el('div', 'settings-label', opt.label);
      if (opt.lite) label.appendChild(el('span', 'settings-lite', 'LITE'));
      text.appendChild(label);
      text.appendChild(el('div', 'settings-hint', locked ? opt.hint + ' Requires FrostClient Lite.' : opt.hint));
      const sw = el('span', 'switch');
      const input = el('input');
      input.type = 'checkbox';
      input.checked = !!data.settings[opt.key] && !locked;
      input.disabled = locked;
      input.setAttribute('aria-label', opt.label);
      sw.appendChild(input);
      sw.appendChild(el('span', 'switch-track'));
      row.appendChild(text);
      row.appendChild(sw);
      input.addEventListener('change', function () {
        const patch = {};
        patch[opt.key] = input.checked;
        setSettingsStatus('Saving...', '');
        auth.savePrivacy(patch).then(function (res) {
          editData = res;
          renderSettings(res);
          setSettingsStatus('Saved. Visitors see the change after a reload.', 'ok');
        }).catch(function () {
          input.checked = !input.checked;
          setSettingsStatus("Couldn't save. Check your connection and try again.", 'error');
        });
      });
      list.appendChild(row);
    });
  }

  function headUrl(uuid, size) {
    const id = String(uuid || '').replace(/-/g, '').toLowerCase();
    const dashed = id.length === 32 ? id.slice(0, 8) + '-' + id.slice(8, 12) + '-' + id.slice(12, 16) + '-' + id.slice(16, 20) + '-' + id.slice(20) : id;
    return 'https://mc-heads.net/avatar/' + encodeURIComponent(dashed) + '/' + size;
  }

  function renderMinecraft(data) {
    const list = editModal.querySelector('.mc-accounts');
    const status = editModal.querySelector('.mc-status');
    list.innerHTML = '';
    const linked = (data && data.linked) || [];
    if (!linked.length) {
      list.appendChild(el('p', 'modal-hint', 'No Minecraft account is linked yet. Sign in to the FrostClient launcher with this Discord account and play once.'));
      return;
    }
    linked.forEach(function (acc) {
      const main = acc.uuid === data.mainAccount;
      const btn = el('button', 'mc-account' + (main ? ' is-main' : ''));
      btn.type = 'button';
      btn.setAttribute('aria-pressed', main ? 'true' : 'false');
      const img = el('img');
      img.src = headUrl(acc.uuid, 64);
      img.alt = '';
      btn.appendChild(img);
      const text = el('span', 'mc-account-text');
      text.appendChild(el('span', 'mc-account-name', acc.name));
      text.appendChild(el('span', 'mc-account-sub', acc.playtimeMs > 0 ? formatPlaytime(acc.playtimeMs) + ' played' : 'No playtime yet'));
      btn.appendChild(text);
      btn.appendChild(el('span', 'mc-account-tag', main ? 'MAIN' : 'Set as main'));
      btn.addEventListener('click', function () {
        if (main) return;
        status.className = 'settings-status mc-status';
        status.textContent = 'Saving...';
        auth.saveMainAccount(acc.uuid).then(function (res) {
          editData = res;
          renderMinecraft(res);
          const s2 = editModal.querySelector('.mc-status');
          s2.className = 'settings-status mc-status is-ok';
          s2.textContent = acc.name + ' is now your main account.';
        }).catch(function () {
          status.className = 'settings-status mc-status is-error';
          status.textContent = "Couldn't save. Check your connection and try again.";
        });
      });
      list.appendChild(btn);
    });
    if (linked.length === 1) list.appendChild(el('p', 'modal-hint', 'Only one Minecraft account is linked to your Discord.'));
  }

  function renderStyle(data) {
    const body = editModal.querySelector('.style-body');
    const status = editModal.querySelector('.style-status');
    body.innerHTML = '';
    const state = (data && data.cosmetics) || { owned: { frame: [], background: [] }, frame: null, background: null };
    [['frame', 'Profile frame'], ['background', 'Background']].forEach(function (pair) {
      const key = pair[0];
      const group = el('div', 'style-group');
      group.appendChild(el('h3', 'style-group-title', pair[1]));
      const grid = el('div', 'style-options');
      const owned = (state.owned && state.owned[key]) || [];
      const options = [{ id: null, name: 'None' }].concat(COSMETICS[key]);
      options.forEach(function (opt) {
        const has = opt.id === null || owned.indexOf(opt.id) !== -1;
        if (!has && opt.hideLocked) return;
        const btn = el('button', 'style-option' + (state[key] === opt.id || (!state[key] && opt.id === null) ? ' is-active' : ''));
        btn.type = 'button';
        btn.disabled = !has;
        const preview = el('div', 'style-preview ' + (opt.id === null ? 'is-none' : (key === 'frame' ? 'is-frame-' : 'is-bg-') + opt.id));
        if (opt.id === null) preview.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="m6.5 17.5 11-11"/></svg>';
        if (!has) {
          btn.classList.add('is-locked');
          const lock = el('span', 'style-lock');
          lock.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
          preview.appendChild(lock);
          btn.setAttribute('aria-label', opt.name + ' (locked)');
        }
        btn.appendChild(preview);
        btn.appendChild(el('span', 'style-name', opt.name));
        const sub = has ? opt.sub : opt.lock;
        if (sub) btn.appendChild(el('span', 'style-sub', sub));
        btn.setAttribute('aria-pressed', btn.classList.contains('is-active') ? 'true' : 'false');
        btn.addEventListener('click', function () {
          if (btn.classList.contains('is-active')) return;
          const patch = {};
          patch[key] = opt.id;
          status.className = 'settings-status style-status';
          status.textContent = 'Saving...';
          auth.saveCosmetics(patch).then(function (res) {
            editData = res;
            renderStyle(res);
            applyCosmetics({ frame: res.cosmetics.frame, background: res.cosmetics.background });
            const s2 = editModal.querySelector('.style-status');
            s2.className = 'settings-status style-status is-ok';
            s2.textContent = 'Saved. Visitors see the change after a reload.';
          }).catch(function () {
            status.className = 'settings-status style-status is-error';
            status.textContent = "Couldn't save. Check your connection and try again.";
          });
        });
        grid.appendChild(btn);
      });
      group.appendChild(grid);
      body.appendChild(group);
    });
    const emotes = data && data.emote;
    if (emotes && Array.isArray(emotes.options)) {
      const group = el('div', 'style-group');
      group.appendChild(el('h3', 'style-group-title', 'Profile emote'));
      group.appendChild(el('p', 'style-sub badge-pick-sub', 'Your character dances it in the 3D preview on your profile.'));
      if (!emotes.options.length) {
        const none = el('p', 'style-sub badge-pick-sub');
        none.appendChild(document.createTextNode("You don't own any emotes yet. "));
        const shop = el('a', null, 'Browse emotes');
        shop.href = 'https://store.frostclient.eu/emotes';
        shop.target = '_blank';
        shop.rel = 'noopener';
        none.appendChild(shop);
        group.appendChild(none);
      }
      const grid = el('div', 'style-options emote-options');
      [{ id: null, name: 'None' }].concat(emotes.options).forEach(function (opt) {
        if (opt.id === null && !emotes.options.length) return;
        const active = (emotes.selected || null) === opt.id;
        const btn = el('button', 'style-option' + (active ? ' is-active' : ''));
        btn.type = 'button';
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        const preview = el('div', 'style-preview ' + (opt.id === null ? 'is-none' : 'is-emote'));
        if (opt.id === null) preview.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="m6.5 17.5 11-11"/></svg>';
        else {
          const img = el('img', 'emote-option-icon');
          img.src = capeUrl(opt.file) + (opt.rev ? '?v=' + encodeURIComponent(opt.rev) : '');
          img.alt = '';
          img.loading = 'lazy';
          preview.appendChild(img);
          if (opt.music) {
            const note = el('span', 'emote-option-music');
            note.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>';
            note.title = opt.sfx ? 'With sound' : 'With music';
            preview.appendChild(note);
          }
        }
        btn.appendChild(preview);
        btn.appendChild(el('span', 'style-name', opt.name));
        btn.addEventListener('click', function () {
          if (btn.classList.contains('is-active')) return;
          status.className = 'settings-status style-status';
          status.textContent = 'Saving...';
          auth.saveEmote(opt.id).then(function (res) {
            editData = res;
            renderStyle(res);
            const picked = (res.emote && res.emote.options || []).find(function (o) { return o.id === res.emote.selected; }) || null;
            if (shownProfile) shownProfile.emote = picked;
            showEmote(picked);
            const s2 = editModal.querySelector('.style-status');
            s2.className = 'settings-status style-status is-ok';
            s2.textContent = 'Saved. Visitors see the change after a reload.';
          }).catch(function () {
            status.className = 'settings-status style-status is-error';
            status.textContent = "Couldn't save. Check your connection and try again.";
          });
        });
        grid.appendChild(btn);
      });
      group.appendChild(grid);
      body.appendChild(group);
    }
    const badges = data && data.badges;
    if (badges && Array.isArray(badges.available) && badges.available.length) {
      const hidden = Array.isArray(badges.hidden) ? badges.hidden.slice() : [];
      const group = el('div', 'style-group');
      group.appendChild(el('h3', 'style-group-title', 'Badges'));
      group.appendChild(el('p', 'style-sub badge-pick-sub', 'Choose which badges show next to your name.'));
      const list = el('div', 'badge-pick');
      badges.available.forEach(function (b) {
        const on = hidden.indexOf(b.id) === -1;
        const btn = el('button', 'badge-pick-item' + (on ? ' is-on' : ''));
        btn.type = 'button';
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.setAttribute('aria-label', b.name + (on ? ', shown' : ', hidden'));
        btn.appendChild(badgeEl(b.id, shownProfile));
        btn.addEventListener('click', function () {
          const next = on ? hidden.concat([b.id]) : hidden.filter(function (x) { return x !== b.id; });
          status.className = 'settings-status style-status';
          status.textContent = 'Saving...';
          auth.saveBadges(next).then(function (res) {
            editData = res;
            renderStyle(res);
            if (shownProfile) {
              shownProfile.hiddenBadges = (res.badges && res.badges.hidden) || next;
              applyBadgeVisibility(shownProfile.hiddenBadges);
            }
            const s2 = editModal.querySelector('.style-status');
            s2.className = 'settings-status style-status is-ok';
            s2.textContent = 'Saved. Visitors see the change after a reload.';
          }).catch(function () {
            status.className = 'settings-status style-status is-error';
            status.textContent = "Couldn't save. Check your connection and try again.";
          });
        });
        list.appendChild(btn);
      });
      group.appendChild(list);
      body.appendChild(group);
    }
  }

  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)');

  function animateModalHeight(change) {
    const dialog = editModal && editModal.querySelector('.modal');
    if (!dialog || editModal.hidden || REDUCED_MOTION.matches) {
      change();
      return;
    }
    const from = dialog.getBoundingClientRect().height;
    dialog.style.transition = 'none';
    dialog.style.height = '';
    change();
    const to = dialog.getBoundingClientRect().height;
    if (Math.abs(to - from) < 2) {
      dialog.style.transition = '';
      return;
    }
    dialog.style.height = from + 'px';
    dialog.style.overflow = 'hidden';
    void dialog.offsetHeight;
    dialog.style.transition = 'height 0.32s cubic-bezier(0.16, 1, 0.3, 1)';
    dialog.style.height = to + 'px';
    clearTimeout(dialog.heightTimer);
    dialog.heightTimer = setTimeout(function () {
      dialog.style.transition = '';
      dialog.style.height = '';
      dialog.style.overflow = '';
    }, 340);
  }

  function moveTabIndicator() {
    const tabs = editModal.querySelector('.modal-tabs');
    const active = tabs.querySelector('[aria-selected="true"]');
    const indicator = tabs.querySelector('.modal-tab-indicator');
    if (!active || !indicator) return;
    indicator.style.width = active.offsetWidth + 'px';
    indicator.style.transform = 'translateX(' + (active.offsetLeft - 4) + 'px)';
  }

  function selectEditTab(id) {
    const previous = editModal.querySelector('.modal-tab[aria-selected="true"]');
    const changed = !previous || previous.dataset.tab !== id;
    animateModalHeight(function () {
      editModal.querySelectorAll('.modal-tab').forEach(function (tab) {
        const on = tab.dataset.tab === id;
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.tabIndex = on ? 0 : -1;
      });
      editModal.querySelectorAll('.modal-panel').forEach(function (panel) {
        const show = panel.id === 'editPanel-' + id;
        panel.hidden = !show;
        panel.classList.remove('is-entering');
        if (show && changed && previous && !REDUCED_MOTION.matches) {
          void panel.offsetWidth;
          panel.classList.add('is-entering');
        }
      });
    });
    moveTabIndicator();
    if (id === 'friends') loadFriendSettings();
  }

  function settingToggle(label, hint, checked, onChange) {
    const row = el('label', 'settings-row');
    const text = el('div', 'settings-text');
    text.appendChild(el('div', 'settings-label', label));
    if (hint) text.appendChild(el('div', 'settings-hint', hint));
    const sw = el('span', 'switch');
    const input = el('input');
    input.type = 'checkbox';
    input.checked = checked;
    input.setAttribute('aria-label', label);
    sw.appendChild(input);
    sw.appendChild(el('span', 'switch-track'));
    row.appendChild(text);
    row.appendChild(sw);
    input.addEventListener('change', function () { onChange(input.checked, input); });
    return row;
  }

  function setFriendStatus(text, kind) {
    const status = editModal.querySelector('.friend-settings-status');
    status.textContent = text || '';
    status.className = 'settings-status friend-settings-status' + (kind ? ' is-' + kind : '');
  }

  function saveFriendSetting(patch, input) {
    setFriendStatus('Saving...', '');
    return auth.friendAction('settings', patch).then(function (res) {
      if (!res || !res.ok) throw new Error('failed');
      renderFriendSettings(res);
      setFriendStatus('Saved and synced to your game.', 'ok');
    }).catch(function () {
      if (input) input.checked = !input.checked;
      setFriendStatus("Couldn't save. Check your connection and try again.", 'error');
    });
  }

  function loadFriendSettings() {
    const body = editModal.querySelector('.friend-settings-body');
    if (!body.childNodes.length) body.appendChild(el('div', 'skeleton skel-stats'));
    auth.getFriends().then(renderFriendSettings).catch(function () {
      body.innerHTML = '';
      body.appendChild(el('p', 'friends-empty', "Couldn't load your friend settings. Try again in a moment."));
    });
  }

  function renderFriendSettings(data) {
    animateModalHeight(function () { buildFriendSettings(data); });
  }

  function buildFriendSettings(data) {
    const body = editModal.querySelector('.friend-settings-body');
    body.innerHTML = '';
    if (!data || !data.settings) {
      body.appendChild(el('p', 'friends-empty', 'Play FrostClient once with this Discord account to use friends.'));
      return;
    }
    const st = data.settings;
    const group = function (title, note) {
      const box = el('div', 'settings-group');
      box.appendChild(el('div', 'settings-group-title', title));
      if (note) box.appendChild(el('div', 'settings-group-note', note));
      const list = el('div', 'settings-list');
      box.appendChild(list);
      body.appendChild(box);
      return list;
    };
    const requests = group('Requests');
    requests.appendChild(settingToggle('Accept friend requests', 'Let other players send you friend requests here and in game.', st.acceptRequests !== false, function (v, input) { saveFriendSetting({ acceptRequests: v }, input); }));
    requests.appendChild(settingToggle('Accept messages from friends', 'When off, friends can\'t send you messages in game.', st.acceptDms !== false, function (v, input) { saveFriendSetting({ acceptDms: v }, input); }));
    requests.appendChild(settingToggle('Friend notifications', 'Show a pop-up in game when friends come online or send you a request.', st.toasts !== false, function (v, input) { saveFriendSetting({ toasts: v }, input); }));
    const display = group('Display', 'Not available on 1.21.4, 1.21.5 and 1.21.10.');
    display.appendChild(settingToggle('Friend icon next to names', 'A small icon next to your friends in the tab list and above their heads.', st.showIcon !== false, function (v, input) { saveFriendSetting({ showIcon: v }, input); }));
    const colorOn = st.nameColorEnabled === true;
    display.appendChild(settingToggle('Color friend names', 'Show your friends\' names in a color of your choice.', colorOn, function (v, input) { saveFriendSetting({ nameColorEnabled: v }, input); }));
    if (colorOn) {
      const current = Number.isInteger(st.nameColor) ? st.nameColor : FRIEND_NAME_COLORS[0];
      const row = el('div', 'settings-row color-row');
      row.appendChild(el('div', 'settings-label', 'Name color'));
      const swatches = el('div', 'color-swatches');
      swatches.setAttribute('role', 'radiogroup');
      swatches.setAttribute('aria-label', 'Name color');
      FRIEND_NAME_COLORS.forEach(function (rgb) {
        const hex = '#' + rgb.toString(16).padStart(6, '0');
        const sw = el('button', 'color-swatch');
        sw.type = 'button';
        sw.style.background = hex;
        sw.setAttribute('role', 'radio');
        sw.setAttribute('aria-checked', rgb === current ? 'true' : 'false');
        sw.setAttribute('aria-label', hex);
        sw.title = rgb === current ? 'Selected' : 'Use this color';
        sw.addEventListener('click', function () {
            if (rgb !== current) saveFriendSetting({ nameColor: rgb });
        });
        swatches.appendChild(sw);
      });
      row.appendChild(swatches);
      display.appendChild(row);
    }
    const privacy = group('Privacy');
    privacy.appendChild(settingToggle('Share the server you play on', null, st.shareServer !== false, function (v, input) { saveFriendSetting({ shareServer: v }, input); }));
    privacy.appendChild(settingToggle('Share your game version', null, st.shareVersion !== false, function (v, input) { saveFriendSetting({ shareVersion: v }, input); }));
    body.appendChild(el('p', 'modal-hint friend-settings-foot', 'Only your friends see your status, and only what you share here.'));
  }

  function renderSocials(socials) {
    let row = document.getElementById('socialRow');
    const keys = Object.keys(SOCIAL_RULES).filter(function (k) { return socials && socials[k]; });
    if (!keys.length) {
      if (row) row.remove();
      return;
    }
    if (!row) {
      row = el('div', 'social-row');
      row.id = 'socialRow';
      const anchor = infoEl.querySelector('.stats');
      infoEl.insertBefore(row, anchor);
    }
    row.innerHTML = '';
    keys.forEach(function (k) {
      const a = el('a', 'social-link social-link--' + k);
      a.href = socials[k];
      a.target = '_blank';
      a.rel = 'noopener nofollow ugc';
      a.innerHTML = SOCIAL_RULES[k].icon;
      a.appendChild(document.createTextNode(SOCIAL_RULES[k].label));
      row.appendChild(a);
    });
  }

  function attachOwnerTools(name, isPrivate) {
    if (!auth || !auth.loadToken()) return;
    auth.getPrivacy().then(function (data) {
      if (!data || !(data.accounts || []).some(function (a) { return String(a).toLowerCase() === String(name).toLowerCase(); })) return;
      editData = data;
      const btn = el('button', 'edit-profile-btn');
      btn.type = 'button';
      btn.innerHTML = ICON_GEAR;
      btn.appendChild(document.createTextNode('Edit profile'));
      btn.setAttribute('aria-haspopup', 'dialog');
      btn.addEventListener('click', openEditModal);
      const host = isPrivate ? stateEl : document.querySelector('#info .name-row');
      if (host) host.appendChild(btn);
      if (window.location.hash === '#settings') openEditModal();
    }).catch(function () {});
  }

  function handleSettingsRoute() {
    document.title = 'Profile settings | Frost Players';
    if (!auth || !auth.loadToken()) {
      auth.login('/settings');
      return;
    }
    auth.getPrivacy().then(function (data) {
      const own = data && data.accounts && data.accounts[0];
      if (own) {
        window.location.replace(window.FrostPlayers.prettyPath(own) + '#settings');
        return;
      }
      showState(ICON_USER_X, 'No Minecraft account linked', 'Sign in to the FrostClient launcher with this Discord account and play once. Your profile shows up here after that.', false);
      editData = data;
      const btn = el('button', 'edit-profile-btn');
      btn.type = 'button';
      btn.innerHTML = ICON_GEAR;
      btn.appendChild(document.createTextNode('Edit profile'));
      btn.addEventListener('click', openEditModal);
      stateEl.appendChild(btn);
      openEditModal();
    }).catch(function (err) {
      if (err && err.expired) {
        auth.login('/settings');
        return;
      }
      showState(ICON_ALERT, 'Couldn’t load your settings', 'Check your connection and try again.', false);
    });
  }

  if (isSettingsRoute) {
    handleSettingsRoute();
    return;
  }

  if (isFriendsRoute) {
    renderFriendsPage();
    return;
  }

  if (!window.FrostPlayers.playerUrl(rawQuery)) {
    document.title = 'Player not found | Frost Players';
    showState(ICON_USER_X, rawQuery ? 'Not a valid name' : 'Search for a player', rawQuery ? 'Minecraft usernames use only letters, numbers and _. You can also search by Discord ID.' : 'Type a Minecraft username or a Discord ID.', true);
    return;
  }

  const queryParam = /^\d{15,21}$/.test(rawQuery) ? 'id=' : 'nick=';
  fetch(API + '?' + queryParam + encodeURIComponent(rawQuery), { cache: 'no-store' })
    .then(function (r) {
      return r.json().then(function (body) { return { status: r.status, body: body }; });
    })
    .then(function (res) {
      const data = res.body || {};
      if (res.status === 200 && data.ok && data.private) {
        document.title = data.name + ' | Frost Players';
        showState(ICON_LOCK, data.name, 'This player has a private profile.', true);
        setCanonical(data.name);
        attachOwnerTools(data.name, true);
        return;
      }
      if (res.status === 200 && data.ok) return render(data);
      if (res.status === 404 && data.error === 'not_seen') {
        const shown = data.name || rawQuery;
        document.title = shown + ' | Frost Players';
        showState(ICON_USER_X, 'Not on FrostClient yet', 'We haven’t seen ' + shown + ' playing FrostClient so far. Double-check the spelling, or search for someone else.', true);
        return;
      }
      if (res.status === 404) {
        document.title = 'Player not found | Frost Players';
        showState(ICON_USER_X, 'Player not found', /^\d+$/.test(rawQuery) ? 'No FrostClient player has linked and shared this Discord ID.' : 'There’s no Minecraft player called “' + rawQuery + '”. Check the spelling and try again.', true);
        return;
      }
      if (res.status === 429) {
        showState(ICON_ALERT, 'Slow down a little', 'Too many searches in a short time. Wait a minute and try again.', true);
        return;
      }
      showState(ICON_ALERT, 'Couldn’t load this profile', 'Something went wrong on our side or at Mojang. Try again in a moment.', true);
    })
    .catch(function () {
        showState(ICON_ALERT, 'Couldn’t load this profile', 'Check your connection and try again.', true);
    });

  window.addEventListener('pagehide', function () {
      if (animTimer) clearTimeout(animTimer);
  });
})();
