/* =========================================================
   Website Admin – saves directly to the GitHub repository
   (uses a GitHub fine-grained personal access token that is
   stored only in this browser)
   ========================================================= */
(function () {
  'use strict';

  var API = window.GH_API || 'https://api.github.com';
  var CATS = { political: 'Political Activities / राजनीतिक', social: 'Social Work / सामाजिक', legal: 'Legal Awareness / विधिक जागरूकता', news: 'News & Events / समाचार' };
  var MAX_VIDEO_MB = 40;
  var ICON_CHOICES = ['gavel', 'key', 'money', 'land', 'home', 'shield', 'doc', 'heart', 'car', 'scale', 'pen', 'users'];

  var cfg = load('gh_cfg') || {};
  var state = { tab: 'posts', posts: null, gallery: null, site: null, editing: null };

  /* ---------------- small helpers ---------------- */
  function load(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function save(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
  function esc(s) { return String(s === undefined || s === null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function today() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function L(v) { return v && typeof v === 'object' ? (v.en || v.hi || '') : (v || ''); }
  function bi(en, hi) { return { en: (en || '').trim(), hi: (hi || '').trim() }; }
  function utf8ToB64(str) {
    var bytes = new TextEncoder().encode(str), bin = '';
    for (var i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  }
  function b64ToUtf8(b64) {
    var bin = atob(String(b64).replace(/\s/g, '')), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }
  function blobToB64(blob) {
    return new Promise(function (res, rej) {
      var r = new FileReader();
      r.onload = function () { res(String(r.result).split(',')[1]); };
      r.onerror = rej;
      r.readAsDataURL(blob);
    });
  }
  function youtubeId(u) {
    u = String(u || '').trim();
    var m = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/))([A-Za-z0-9_-]{11})/);
    if (m) return m[1];
    return /^[A-Za-z0-9_-]{11}$/.test(u) ? u : null;
  }
  function isFacebook(u) { return /^https?:\/\/(www\.|m\.|web\.)?(facebook\.com|fb\.watch)\//i.test(String(u).trim()); }
  function translateLink(text, to) {
    return 'https://translate.google.com/?sl=auto&tl=' + to + '&op=translate&text=' + encodeURIComponent(text || '');
  }

  /* ---------------- GitHub API ---------------- */
  function gh(method, path, body) {
    return fetch(API + path, {
      method: method,
      headers: { 'Authorization': 'Bearer ' + cfg.token, 'Accept': 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
      cache: 'no-store'
    }).then(function (r) {
      if (r.status === 204) return null;
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) {
          var msg = (j && j.message) || ('HTTP ' + r.status);
          if (r.status === 401) msg = 'Token is invalid or expired. Please log in again with a new token.';
          if (r.status === 403 || r.status === 404) msg += ' (check the token has "Contents: Read and write" access to this repository)';
          var err = new Error(msg); err.status = r.status; throw err;
        }
        return j;
      });
    });
  }
  function repoPath(p) { return '/repos/' + encodeURIComponent(cfg.owner) + '/' + encodeURIComponent(cfg.repo) + p; }

  /** Read a JSON file straight from the repo (always the latest version, no cache). */
  function readJSON(path, fallback) {
    return gh('GET', repoPath('/contents/' + path + '?ref=' + encodeURIComponent(cfg.branch) + '&t=' + Date.now()))
      .then(function (j) {
        if (j.content) return JSON.parse(b64ToUtf8(j.content));
        return gh('GET', repoPath('/git/blobs/' + j.sha)).then(function (b) { return JSON.parse(b64ToUtf8(b.content)); });
      })
      .catch(function (e) { if (e.status === 404 && fallback !== undefined) return fallback; throw e; });
  }

  /**
   * Commit many files in ONE commit.
   * changes: [{path, b64}] | [{path, text}] | [{path, del:true}]
   */
  function commit(changes, message, progress) {
    progress = progress || function () {};
    var headSha, baseTree;
    return gh('GET', repoPath('/git/ref/heads/' + encodeURIComponent(cfg.branch)))
      .then(function (ref) { headSha = ref.object.sha; return gh('GET', repoPath('/git/commits/' + headSha)); })
      .then(function (c) {
        baseTree = c.tree.sha;
        var done = 0, entries = [];
        // upload blobs one after another (gentler on slow mobile data)
        return changes.reduce(function (p, ch) {
          return p.then(function () {
            if (ch.del) { entries.push({ path: ch.path, mode: '100644', type: 'blob', sha: null }); return; }
            var content = ch.b64 !== undefined ? ch.b64 : utf8ToB64(ch.text);
            return gh('POST', repoPath('/git/blobs'), { content: content, encoding: 'base64' }).then(function (b) {
              entries.push({ path: ch.path, mode: '100644', type: 'blob', sha: b.sha });
              done++; progress(done, changes.length);
            });
          });
        }, Promise.resolve()).then(function () { return entries; });
      })
      .then(function (entries) { return gh('POST', repoPath('/git/trees'), { base_tree: baseTree, tree: entries }); })
      .then(function (tree) { return gh('POST', repoPath('/git/commits'), { message: message, tree: tree.sha, parents: [headSha] }); })
      .then(function (c) { return gh('PATCH', repoPath('/git/refs/heads/' + encodeURIComponent(cfg.branch)), { sha: c.sha, force: false }); });
  }

  /** Re-read a JSON file, apply a change, commit it with any extra files. Retries once if someone else saved meanwhile. */
  function updateJSON(path, fallback, mutate, extra, message, progress, attempt) {
    attempt = attempt || 1;
    return readJSON(path, fallback).then(function (data) {
      var next = mutate(data);
      var changes = (extra || []).concat([{ path: path, text: JSON.stringify(next, null, 2) + '\n' }]);
      return commit(changes, message, progress).then(function () { return next; });
    }).catch(function (e) {
      if (attempt < 2 && (e.status === 422 || e.status === 409)) return updateJSON(path, fallback, mutate, extra, message, progress, 2);
      throw e;
    });
  }

  /* ---------------- image processing ---------------- */
  function loadImage(file) {
    if (window.createImageBitmap) {
      return createImageBitmap(file, { imageOrientation: 'from-image' }).catch(function () { return loadImgEl(file); });
    }
    return loadImgEl(file);
  }
  function loadImgEl(file) {
    return new Promise(function (res, rej) {
      var img = new Image();
      img.onload = function () { res(img); };
      img.onerror = function () { rej(new Error('"' + file.name + '" could not be opened. If it is an iPhone HEIC photo, set Camera → Formats → "Most Compatible", or send it via WhatsApp first.')); };
      img.src = URL.createObjectURL(file);
    });
  }
  /** Resize (and optionally crop to an aspect ratio, top-aligned) → JPEG base64 */
  function processImage(file, maxSide, aspect) {
    return loadImage(file).then(function (img) {
      var sw = img.width, sh = img.height, sx = 0, sy = 0;
      if (aspect) {
        if (sw / sh > aspect) { var nw = sh * aspect; sx = (sw - nw) / 2; sw = nw; }
        else { var nh = sw / aspect; sy = Math.min((sh - nh) * 0.15, sh - nh); sh = nh; }
      }
      var scale = Math.min(1, maxSide / Math.max(sw, sh));
      var c = document.createElement('canvas');
      c.width = Math.round(sw * scale); c.height = Math.round(sh * scale);
      var ctx = c.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);
      return new Promise(function (res) { c.toBlob(res, 'image/jpeg', 0.82); });
    }).then(blobToB64);
  }
  function newPath(folder, ext) {
    var d = new Date();
    return folder + '/' + d.getFullYear() + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + '-' + uid() + '.' + ext;
  }
  /** Turn selected files into commit changes + media entries */
  function prepareFiles(files, progress) {
    var changes = [], media = [], errors = [];
    var list = Array.prototype.slice.call(files || []);
    return list.reduce(function (p, f, i) {
      return p.then(function () {
        progress('Preparing file ' + (i + 1) + ' of ' + list.length + '…');
        if (/^image\//.test(f.type) || /\.(jpe?g|png|webp|heic|heif)$/i.test(f.name)) {
          return processImage(f, 1600).then(function (b64) {
            var path = newPath('uploads', 'jpg');
            changes.push({ path: path, b64: b64 }); media.push({ type: 'image', src: path, caption: bi('', '') });
          }).catch(function (e) { errors.push(e.message); });
        }
        if (/^video\//.test(f.type) || /\.(mp4|webm|mov|m4v)$/i.test(f.name)) {
          if (f.size > MAX_VIDEO_MB * 1048576) { errors.push('"' + f.name + '" is ' + Math.round(f.size / 1048576) + ' MB. Videos over ' + MAX_VIDEO_MB + ' MB must be uploaded to YouTube and added as a link.'); return; }
          var ext = (f.name.split('.').pop() || 'mp4').toLowerCase();
          if (ext === 'mov' || ext === 'm4v') ext = 'mp4';
          return blobToB64(f).then(function (b64) {
            var path = newPath('uploads', ext);
            changes.push({ path: path, b64: b64 }); media.push({ type: 'video', src: path, caption: bi('', '') });
          });
        }
        errors.push('"' + f.name + '" is not a photo or video.');
      });
    }, Promise.resolve()).then(function () { return { changes: changes, media: media, errors: errors }; });
  }
  function linksToMedia(text) {
    var media = [], errors = [];
    String(text || '').split(/\s+/).filter(Boolean).forEach(function (u) {
      var y = youtubeId(u);
      if (y) media.push({ type: 'youtube', id: y, caption: bi('', '') });
      else if (isFacebook(u)) media.push({ type: 'facebook', url: u.trim(), caption: bi('', '') });
      else errors.push('Not a YouTube or Facebook link: ' + u);
    });
    return { media: media, errors: errors };
  }

  /* ---------------- UI shell ---------------- */
  var app = $('#admin');
  function toast(msg, type) {
    var t = document.createElement('div');
    t.className = 'toast ' + (type || 'ok'); t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add('show'); }, 10);
    setTimeout(function () { t.classList.remove('show'); setTimeout(function () { t.remove(); }, 400); }, type === 'error' ? 9000 : 5000);
  }
  function busy(on, msg) {
    var b = $('#busy');
    if (!b) { b = document.createElement('div'); b.id = 'busy'; b.innerHTML = '<div class="busy-box"><div class="spinner"></div><p></p></div>'; document.body.appendChild(b); }
    b.style.display = on ? 'flex' : 'none';
    if (msg) b.querySelector('p').textContent = msg;
  }
  function savedMsg() { toast('✅ Saved! The website will show the change in about 1–2 minutes.'); }
  function fail(e) { busy(false); toast('❌ ' + (e && e.message ? e.message : e), 'error'); console.error(e); }
  function siteUrl() { return location.href.replace(/admin\.html.*$/, '').replace(/[?#].*$/, ''); }

  function guessRepo() {
    var host = location.hostname, parts = location.pathname.split('/').filter(Boolean);
    if (/\.github\.io$/.test(host)) {
      var owner = host.split('.')[0];
      var repo = parts.length && !/\.html$/.test(parts[0]) ? parts[0] : host;
      return { owner: owner, repo: repo };
    }
    return {};
  }

  function loginView(err) {
    var g = guessRepo();
    app.innerHTML = '<div class="auth"><div class="auth-box"><div class="auth-logo">⚖️</div><h1>Website Admin</h1>' +
      '<p class="muted">Log in once on this phone/computer. The key stays only in this browser.</p>' +
      (err ? '<div class="alert error">' + esc(err) + '</div>' : '') +
      '<form id="loginForm" class="form">' +
      '<label>GitHub username<input name="owner" required value="' + esc(cfg.owner || g.owner || '') + '" autocapitalize="off"></label>' +
      '<label>Repository name<input name="repo" required value="' + esc(cfg.repo || g.repo || '') + '" autocapitalize="off"></label>' +
      '<label>Branch<input name="branch" required value="' + esc(cfg.branch || 'main') + '" autocapitalize="off"></label>' +
      '<label>Access token (starts with github_pat_)<input name="token" type="password" required autocomplete="off" value=""></label>' +
      '<button class="btn big" type="submit">Log in</button></form>' +
      '<details class="help"><summary>How do I get a token?</summary><ol>' +
      '<li>On GitHub go to <b>Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token</b>.</li>' +
      '<li>Name: <i>website-admin</i>. Expiration: 1 year.</li><li>Repository access: <b>Only select repositories</b> → choose this website repository.</li>' +
      '<li>Permissions → Repository permissions → <b>Contents: Read and write</b>.</li><li>Generate, copy the token and paste it here.</li></ol></details>' +
      '<p class="small"><a href="./">← Back to website</a></p></div></div>';
    $('#loginForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = new FormData(e.target);
      cfg = { owner: String(f.get('owner')).trim(), repo: String(f.get('repo')).trim(), branch: String(f.get('branch')).trim() || 'main', token: String(f.get('token')).trim() };
      busy(true, 'Checking…');
      gh('GET', repoPath(''))
        .then(function (r) {
          if (r.permissions && r.permissions.push === false) throw new Error('This token cannot write to the repository. Give it "Contents: Read and write".');
          save('gh_cfg', cfg); busy(false); start();
        })
        .catch(function (e2) { busy(false); loginView(e2.message); });
    });
  }

  function shell(content) {
    var tabs = [['posts', '📝 Posts'], ['new', '➕ New Post'], ['gallery', '📷 Gallery'], ['profile', '👤 Profile'], ['team', '👥 Team'], ['help', '❓ Help']];
    app.innerHTML = '<header class="top"><div class="brandline">⚖️ <b>Website Admin</b></div>' +
      '<div class="top-actions"><a class="btn sm ghost" href="' + esc(siteUrl()) + '" target="_blank">🌐 View site</a><button class="btn sm ghost" id="logout">Log out</button></div></header>' +
      '<nav class="tabs">' + tabs.map(function (t) { return '<button data-tab="' + t[0] + '" class="' + (state.tab === t[0] ? 'on' : '') + '">' + t[1] + '</button>'; }).join('') + '</nav>' +
      '<main class="content">' + content + '</main>';
    $$('.tabs button').forEach(function (b) { b.addEventListener('click', function () { state.tab = b.getAttribute('data-tab'); state.editing = null; route(); }); });
    $('#logout').addEventListener('click', function () { if (confirm('Log out from this device?')) { cfg.token = ''; save('gh_cfg', cfg); loginView(); } });
  }

  function route() {
    window.scrollTo(0, 0);
    if (state.tab === 'posts') return postsView();
    if (state.tab === 'new') { state.editing = null; return editorView(null); }
    if (state.tab === 'edit') return editorView(state.editing);
    if (state.tab === 'gallery') return galleryView();
    if (state.tab === 'profile') return profileView();
    if (state.tab === 'team') return teamView();
    return helpView();
  }

  function loadAll() {
    busy(true, 'Loading…');
    return Promise.all([readJSON('data/posts.json', []), readJSON('data/gallery.json', []), readJSON('data/site.json')])
      .then(function (r) { state.posts = r[0]; state.gallery = r[1]; state.site = r[2]; busy(false); });
  }

  /* ---------------- POSTS ---------------- */
  function thumbOf(p) {
    var m = p.media || [];
    for (var i = 0; i < m.length; i++) {
      if (m[i].type === 'image') return rawUrl(m[i].src);
      if (m[i].type === 'youtube') return 'https://img.youtube.com/vi/' + m[i].id + '/mqdefault.jpg';
    }
    return '';
  }
  /** files that were just committed may not be on GitHub Pages yet – load them from the repo directly */
  function rawUrl(path) {
    return 'https://raw.githubusercontent.com/' + encodeURIComponent(cfg.owner) + '/' + encodeURIComponent(cfg.repo) + '/' + encodeURIComponent(cfg.branch) + '/' + path;
  }

  function postsView() {
    var posts = (state.posts || []).slice().sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); });
    var h = '<div class="row-head"><h1>Posts</h1><button class="btn" data-go="new">➕ New post</button></div>';
    if (!posts.length) h += '<div class="panel empty">No posts yet. Tap <b>➕ New post</b> to add the first one.</div>';
    h += '<div class="list">' + posts.map(function (p) {
      var t = thumbOf(p);
      return '<div class="item"><div class="thumb">' + (t ? '<img src="' + esc(t) + '" alt="">' : '📝') + '</div>' +
        '<div class="info"><b>' + esc(L(p.title)) + '</b><small>' + esc(CATS[p.category] || p.category) + ' · ' + esc(p.date) + ' · ' + (p.media || []).length + ' photos/videos</small>' +
        '<span class="pill ' + (p.draft ? 'amber' : 'green') + '">' + (p.draft ? 'Hidden (draft)' : 'Published') + '</span>' +
        (!(p.title && p.title.hi) || !(p.title && p.title.en) ? ' <span class="pill grey">' + (p.title && p.title.hi ? 'English missing' : 'Hindi missing') + '</span>' : '') + '</div>' +
        '<div class="actions"><button class="btn sm" data-edit="' + esc(p.id) + '">Edit</button>' +
        '<a class="btn sm ghost" target="_blank" href="' + esc(siteUrl()) + 'post.html?id=' + encodeURIComponent(p.id) + '">View</a>' +
        '<button class="btn sm danger" data-del="' + esc(p.id) + '">Delete</button></div></div>';
    }).join('') + '</div>';
    shell(h);
    $$('[data-go]').forEach(function (b) { b.onclick = function () { state.tab = 'new'; route(); }; });
    $$('[data-edit]').forEach(function (b) { b.onclick = function () { state.editing = b.getAttribute('data-edit'); state.tab = 'edit'; route(); }; });
    $$('[data-del]').forEach(function (b) {
      b.onclick = function () {
        var id = b.getAttribute('data-del');
        var p = state.posts.filter(function (x) { return x.id === id; })[0];
        if (!p || !confirm('Delete "' + L(p.title) + '" and its photos/videos? This cannot be undone.')) return;
        var dels = (p.media || []).filter(function (m) { return m.src && m.src.indexOf('uploads/') === 0; }).map(function (m) { return { path: m.src, del: true }; });
        busy(true, 'Deleting…');
        updateJSON('data/posts.json', [], function (list) { return list.filter(function (x) { return x.id !== id; }); }, dels, 'Delete post: ' + L(p.title))
          .then(function (next) { state.posts = next; busy(false); savedMsg(); postsView(); }).catch(fail);
      };
    });
  }

  function biField(name, label, val, rows, hint) {
    val = val || {};
    var tag = function (lang) {
      var v = esc(val[lang] || '');
      return rows ? '<textarea name="' + name + '_' + lang + '" rows="' + rows + '" lang="' + lang + '">' + v + '</textarea>' : '<input name="' + name + '_' + lang + '" value="' + v + '" lang="' + lang + '">';
    };
    return '<div class="bi"><div class="bi-label">' + label + (hint ? '<small>' + hint + '</small>' : '') + '</div><div class="bi-grid">' +
      '<label><span class="lg">English</span>' + tag('en') + '<a class="tr" target="_blank" data-tr="' + name + '" data-from="hi" data-to="en">Translate from Hindi ↗</a></label>' +
      '<label><span class="lg">हिंदी</span>' + tag('hi') + '<a class="tr" target="_blank" data-tr="' + name + '" data-from="en" data-to="hi">अंग्रेज़ी से अनुवाद ↗</a></label></div></div>';
  }
  function bindTranslate(root) {
    $$('[data-tr]', root).forEach(function (a) {
      a.addEventListener('click', function (e) {
        var src = $('[name="' + a.getAttribute('data-tr') + '_' + a.getAttribute('data-from') + '"]', root);
        if (!src || !src.value.trim()) { e.preventDefault(); toast('Write the other language first, then tap translate.', 'error'); return; }
        a.href = translateLink(src.value, a.getAttribute('data-to'));
      });
    });
  }
  function readBi(form, name) {
    var f = new FormData(form);
    return bi(String(f.get(name + '_en') || ''), String(f.get(name + '_hi') || ''));
  }
  function previewFiles(input, box) {
    input.addEventListener('change', function () {
      box.innerHTML = '';
      Array.prototype.forEach.call(input.files, function (f) {
        var d = document.createElement('div'); d.className = 'pv';
        if (/^image\//.test(f.type)) { var im = document.createElement('img'); im.src = URL.createObjectURL(f); d.appendChild(im); }
        else { d.textContent = '🎬 ' + f.name; }
        var s = document.createElement('small'); s.textContent = (f.size / 1048576).toFixed(1) + ' MB'; d.appendChild(s);
        box.appendChild(d);
      });
    });
  }
  function mediaThumb(m) {
    if (m.type === 'image') return '<img src="' + esc(rawUrl(m.src)) + '" alt="">';
    if (m.type === 'youtube') return '<img src="https://img.youtube.com/vi/' + esc(m.id) + '/mqdefault.jpg" alt=""><span class="vtag">YouTube</span>';
    if (m.type === 'video') return '<div class="vbox">🎬</div><span class="vtag">Video</span>';
    if (m.type === 'facebook') return '<div class="vbox fb">f</div><span class="vtag">Facebook</span>';
    return '';
  }

  function editorView(id) {
    var p = id ? (state.posts || []).filter(function (x) { return x.id === id; })[0] : null;
    if (id && !p) { state.tab = 'posts'; return route(); }
    p = p || { id: '', title: bi(), body: bi(), category: 'political', date: today(), draft: false, media: [] };
    var h = '<h1>' + (id ? 'Edit post' : 'New post') + '</h1><form id="postForm" class="form">' +
      '<div class="panel">' + biField('title', 'Title *', p.title, 0, 'Write in either language – the other is optional') +
      '<div class="row3"><label>Category<select name="category">' + Object.keys(CATS).map(function (k) { return '<option value="' + k + '"' + (p.category === k ? ' selected' : '') + '>' + CATS[k] + '</option>'; }).join('') + '</select></label>' +
      '<label>Date of event<input type="date" name="date" value="' + esc(p.date) + '"></label>' +
      '<label>Visibility<select name="draft"><option value="0"' + (!p.draft ? ' selected' : '') + '>Publish on website</option><option value="1"' + (p.draft ? ' selected' : '') + '>Hide (save as draft)</option></select></label></div>' +
      biField('body', 'Write the post', p.body, 8, 'Empty line = new paragraph · **text** = bold · ## at line start = heading') + '</div>' +
      '<div class="panel"><h2>📷 Photos &amp; 🎬 Videos</h2>' +
      '<label class="drop">Tap to choose photos / short videos (many at once)<input type="file" id="files" multiple accept="image/*,video/*"></label><div id="pv" class="previews"></div>' +
      '<label>YouTube or Facebook links (one per line)<textarea name="links" rows="3" placeholder="https://www.youtube.com/watch?v=...\nhttps://www.facebook.com/adpradeepshah/posts/..."></textarea></label>' +
      '<p class="hint">Photos are automatically resized. Videos up to ' + MAX_VIDEO_MB + ' MB can be uploaded; for longer videos upload to YouTube (or Facebook) and paste the link. Facebook posts must be set to <b>Public</b> to show on the site.</p>' +
      ((p.media || []).length ? '<h3>Already in this post</h3><div class="media-grid">' + p.media.map(function (m, i) {
        return '<div class="mcard">' + mediaThumb(m) + '<input name="cap_en_' + i + '" value="' + esc(m.caption && m.caption.en) + '" placeholder="Caption (English)">' +
          '<input name="cap_hi_' + i + '" value="' + esc(m.caption && m.caption.hi) + '" placeholder="कैप्शन (हिंदी)">' +
          '<label class="chk"><input type="checkbox" name="rm_' + i + '"> Remove</label></div>';
      }).join('') + '</div>' : '') + '</div>' +
      '<div class="sticky-save"><button class="btn big" type="submit">💾 Save &amp; publish</button>' +
      (id ? '<a class="btn ghost" target="_blank" href="' + esc(siteUrl()) + 'post.html?id=' + encodeURIComponent(id) + '">View</a>' : '') + '</div></form>';
    shell(h);
    var form = $('#postForm');
    bindTranslate(form);
    previewFiles($('#files'), $('#pv'));
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = new FormData(form);
      var title = readBi(form, 'title');
      if (!title.en && !title.hi) { toast('Please write a title.', 'error'); return; }
      var links = linksToMedia(f.get('links'));
      if (links.errors.length) { toast(links.errors.join('\n'), 'error'); return; }
      var kept = [], dels = [];
      (p.media || []).forEach(function (m, i) {
        if (f.get('rm_' + i)) { if (m.src && m.src.indexOf('uploads/') === 0) dels.push({ path: m.src, del: true }); return; }
        m.caption = bi(String(f.get('cap_en_' + i) || ''), String(f.get('cap_hi_' + i) || ''));
        kept.push(m);
      });
      busy(true, 'Preparing…');
      prepareFiles($('#files').files, function (m) { busy(true, m); }).then(function (prep) {
        if (prep.errors.length) toast(prep.errors.join('\n'), 'error');
        var post = {
          id: p.id || (String(f.get('date') || today()) + '-' + uid()),
          date: String(f.get('date') || today()),
          category: String(f.get('category')),
          draft: f.get('draft') === '1',
          title: title,
          body: readBi(form, 'body'),
          media: kept.concat(prep.media, links.media)
        };
        if (p.cover) post.cover = p.cover;
        busy(true, 'Uploading…');
        return updateJSON('data/posts.json', [], function (list) {
          var found = false;
          list = list.map(function (x) { if (x.id === post.id) { found = true; return post; } return x; });
          if (!found) list.push(post);
          return list;
        }, prep.changes.concat(dels), (id ? 'Update post: ' : 'New post: ') + L(title), function (d, n) { busy(true, 'Uploading ' + d + ' of ' + n + '…'); })
          .then(function (next) { state.posts = next; busy(false); savedMsg(); state.editing = post.id; state.tab = 'posts'; route(); });
      }).catch(fail);
    });
  }

  /* ---------------- GALLERY ---------------- */
  function galleryView() {
    var g = (state.gallery || []).slice().reverse();
    var h = '<h1>Gallery</h1><form id="galForm" class="form panel"><h2>Add to gallery</h2>' +
      '<label class="drop">Tap to choose photos / short videos<input type="file" id="gfiles" multiple accept="image/*,video/*"></label><div id="gpv" class="previews"></div>' +
      '<label>YouTube or Facebook links (one per line)<textarea name="links" rows="2"></textarea></label>' +
      '<div class="row3"><label>Category<select name="category">' + Object.keys(CATS).map(function (k) { return '<option value="' + k + '">' + CATS[k] + '</option>'; }).join('') + '</select></label>' +
      '<label>Caption (English)<input name="cap_en"></label><label>कैप्शन (हिंदी)<input name="cap_hi"></label></div>' +
      '<label>Date<input type="date" name="date" value="' + today() + '"></label>' +
      '<button class="btn big" type="submit">⬆️ Upload</button><p class="hint">Photos/videos added inside posts appear in the gallery automatically.</p></form>' +
      '<div class="media-grid">' + g.map(function (m) {
        return '<div class="mcard">' + mediaThumb(m) + '<small>' + esc(CATS[m.category] || '') + (L(m.caption) ? ' · ' + esc(L(m.caption)) : '') + '</small>' +
          '<button class="btn sm danger" data-gdel="' + esc(m.gid) + '">Delete</button></div>';
      }).join('') + '</div>';
    shell(h);
    previewFiles($('#gfiles'), $('#gpv'));
    $('#galForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = new FormData(e.target);
      var links = linksToMedia(f.get('links'));
      if (links.errors.length) { toast(links.errors.join('\n'), 'error'); return; }
      busy(true, 'Preparing…');
      prepareFiles($('#gfiles').files, function (m) { busy(true, m); }).then(function (prep) {
        if (prep.errors.length) toast(prep.errors.join('\n'), 'error');
        var items = prep.media.concat(links.media).map(function (m) {
          m.gid = uid(); m.category = String(f.get('category')); m.date = String(f.get('date') || today());
          m.caption = bi(String(f.get('cap_en') || ''), String(f.get('cap_hi') || ''));
          return m;
        });
        if (!items.length) { busy(false); toast('Choose a photo/video or paste a link.', 'error'); return; }
        busy(true, 'Uploading…');
        return updateJSON('data/gallery.json', [], function (list) { return list.concat(items); }, prep.changes, 'Gallery: add ' + items.length + ' item(s)',
          function (d, n) { busy(true, 'Uploading ' + d + ' of ' + n + '…'); })
          .then(function (next) { state.gallery = next; busy(false); savedMsg(); galleryView(); });
      }).catch(fail);
    });
    $$('[data-gdel]').forEach(function (b) {
      b.onclick = function () {
        var gid = b.getAttribute('data-gdel');
        var m = state.gallery.filter(function (x) { return x.gid === gid; })[0];
        if (!m || !confirm('Delete this item?')) return;
        busy(true, 'Deleting…');
        updateJSON('data/gallery.json', [], function (list) { return list.filter(function (x) { return x.gid !== gid; }); },
          m.src && m.src.indexOf('uploads/') === 0 ? [{ path: m.src, del: true }] : [], 'Gallery: delete item')
          .then(function (next) { state.gallery = next; busy(false); savedMsg(); galleryView(); }).catch(fail);
      };
    });
  }

  /* ---------------- PROFILE / SETTINGS ---------------- */
  var BI_FIELDS = [
    ['name', 'Name shown on website', 0], ['designation', 'Designation', 0], ['tagline', 'Short tagline (home page)', 2],
    ['political_role', 'Political / public role', 0], ['court', 'Court', 0], ['address', 'Chamber address', 3],
    ['office_hours', 'Timings', 3], ['bio', 'Biography', 8], ['education', 'Education (one per line)', 3],
    ['memberships', 'Memberships (one per line)', 3], ['milestones', 'Milestones – one per line as  Year|Text   ({experience} = live years & months)', 5],
    ['public_life', 'Public, political & social life', 6]
  ];
  var PLAIN = [['phone', 'Phone (shown on site)'], ['whatsapp', 'WhatsApp number – digits with 91, e.g. 919826602988'], ['email', 'Email'],
    ['practice_since', 'Practising since (YYYY-MM) – experience is calculated from this'], ['facebook', 'Facebook page URL'], ['instagram', 'Instagram URL'],
    ['youtube', 'YouTube channel URL'], ['twitter', 'X / Twitter URL'], ['map_query', 'Google Maps search text'], ['goatcounter', 'GoatCounter code (visitor counter) – e.g. pradeepshah']];

  function profileView() {
    var s = state.site;
    var h = '<h1>Profile &amp; Settings</h1><form id="profForm" class="form">' +
      '<div class="panel"><h2>Profile photo</h2><div class="photo-row"><img class="ph-prev" src="' + esc(s.lead_photo ? rawUrl(s.lead_photo) : '') + '" alt="">' +
      '<label class="drop">Change photo (cropped to portrait automatically)<input type="file" id="leadPhoto" accept="image/*"></label></div></div>' +
      '<div class="panel"><h2>Text (English &amp; हिंदी)</h2>' + BI_FIELDS.map(function (b) { return biField(b[0], b[1], s[b[0]], b[2]); }).join('') + '</div>' +
      '<div class="panel"><h2>Contact &amp; links</h2>' + PLAIN.map(function (p) { return '<label>' + p[1] + '<input name="' + p[0] + '" value="' + esc(s[p[0]] || '') + '"></label>'; }).join('') +
      '<label class="chk"><input type="checkbox" name="show_counter"' + (s.show_counter ? ' checked' : '') + '> Show visitor counter in footer</label></div>' +
      '<div class="panel"><h2>Practice areas</h2><div id="areas">' + (s.practice_areas || []).map(areaRow).join('') + '</div>' +
      '<button type="button" class="btn ghost" id="addArea">➕ Add practice area</button></div>' +
      '<div class="sticky-save"><button class="btn big" type="submit">💾 Save all</button></div></form>';
    shell(h);
    var form = $('#profForm');
    bindTranslate(form);
    $('#addArea').onclick = function () { var d = document.createElement('div'); d.innerHTML = areaRow({ icon: 'scale', title: bi(), desc: bi() }); $('#areas').appendChild(d.firstChild); bindAreaRows(); };
    bindAreaRows();
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = new FormData(form), extra = [];
      var file = $('#leadPhoto').files[0];
      busy(true, 'Saving…');
      (file ? processImage(file, 1000, 0.8) : Promise.resolve(null)).then(function (b64) {
        var photoPath = null;
        if (b64) { photoPath = 'assets/img/team/lead-' + uid() + '.jpg'; extra.push({ path: photoPath, b64: b64 }); }
        var areas = $$('.area-row', form).map(function (r) {
          return { icon: $('select', r).value, title: bi($('[data-k=te]', r).value, $('[data-k=th]', r).value), desc: bi($('[data-k=de]', r).value, $('[data-k=dh]', r).value) };
        }).filter(function (a) { return a.title.en || a.title.hi; });
        return updateJSON('data/site.json', undefined, function (site) {
          BI_FIELDS.forEach(function (b) { site[b[0]] = readBi(form, b[0]); });
          PLAIN.forEach(function (p) { site[p[0]] = String(f.get(p[0]) || '').trim(); });
          site.goatcounter = site.goatcounter.replace(/^https?:\/\//, '').replace(/\.goatcounter\.com.*$/, '');
          site.show_counter = !!f.get('show_counter');
          site.practice_areas = areas;
          if (photoPath) {
            if (site.lead_photo && /^assets\/img\/team\/lead-/.test(site.lead_photo)) extra.push({ path: site.lead_photo, del: true });
            site.lead_photo = photoPath;
          }
          return site;
        }, extra, 'Update profile & settings');
      }).then(function (next) { state.site = next; busy(false); savedMsg(); profileView(); }).catch(fail);
    });
  }
  function areaRow(a) {
    return '<div class="area-row"><div class="area-top"><select>' + ICON_CHOICES.map(function (i) { return '<option' + (a.icon === i ? ' selected' : '') + '>' + i + '</option>'; }).join('') + '</select>' +
      '<button type="button" class="btn sm ghost" data-up>↑</button><button type="button" class="btn sm danger" data-rm>Remove</button></div>' +
      '<div class="bi-grid"><input data-k="te" placeholder="Title (English)" value="' + esc(a.title && a.title.en) + '"><input data-k="th" placeholder="शीर्षक (हिंदी)" value="' + esc(a.title && a.title.hi) + '">' +
      '<input data-k="de" placeholder="Short description (English)" value="' + esc(a.desc && a.desc.en) + '"><input data-k="dh" placeholder="संक्षिप्त विवरण (हिंदी)" value="' + esc(a.desc && a.desc.hi) + '"></div></div>';
  }
  function bindAreaRows() {
    $$('.area-row [data-rm]').forEach(function (b) { b.onclick = function () { b.closest('.area-row').remove(); }; });
    $$('.area-row [data-up]').forEach(function (b) { b.onclick = function () { var r = b.closest('.area-row'); if (r.previousElementSibling) r.parentNode.insertBefore(r, r.previousElementSibling); }; });
  }

  /* ---------------- TEAM ---------------- */
  function teamView() {
    var team = state.site.team || [];
    var h = '<h1>Team</h1><p class="hint">The senior advocate is edited in <b>Profile</b>. Photos are cropped to portrait automatically. Leave the photo empty to show the first letter of the name.</p>' +
      '<form id="teamForm" class="form"><div id="members">' + team.map(memberRow).join('') + '</div>' +
      '<button type="button" class="btn ghost" id="addMember">➕ Add team member</button>' +
      '<div class="sticky-save"><button class="btn big" type="submit">💾 Save team</button></div></form>';
    shell(h);
    var form = $('#teamForm');
    function bindRows() {
      $$('.member [data-rm]').forEach(function (b) { b.onclick = function () { if (confirm('Remove this member?')) b.closest('.member').remove(); }; });
      $$('.member [data-up]').forEach(function (b) { b.onclick = function () { var r = b.closest('.member'); if (r.previousElementSibling) r.parentNode.insertBefore(r, r.previousElementSibling); }; });
      $$('.member input[type=file]').forEach(function (inp) {
        inp.onchange = function () { var im = $('img.tp', inp.closest('.member')); if (inp.files[0]) { im.src = URL.createObjectURL(inp.files[0]); im.style.display = ''; } };
      });
      $$('.member [data-nophoto]').forEach(function (c) { c.onchange = function () { $('img.tp', c.closest('.member')).style.opacity = c.checked ? .25 : 1; }; });
    }
    $('#addMember').onclick = function () {
      var d = document.createElement('div');
      d.innerHTML = memberRow({ name: bi(), role: bi('Associate Advocate', 'सहयोगी अधिवक्ता'), bio: bi(), photo: '' });
      $('#members').appendChild(d.firstChild); bindRows();
    };
    bindRows();
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var rows = $$('.member', form), extra = [], members = [];
      busy(true, 'Saving team…');
      rows.reduce(function (p, r) {
        return p.then(function () {
          var v = function (k) { return $('[data-k=' + k + ']', r).value; };
          var m = { name: bi(v('ne'), v('nh')), role: bi(v('re'), v('rh')), bio: bi(v('be'), v('bh')), photo: r.getAttribute('data-photo') || '' };
          if (!m.name.en && !m.name.hi) return;
          if ($('[data-nophoto]', r).checked) m.photo = '';
          var file = $('input[type=file]', r).files[0];
          if (!file) { members.push(m); return; }
          return processImage(file, 900, 0.8).then(function (b64) {
            var path = 'assets/img/team/member-' + uid() + '.jpg';
            extra.push({ path: path, b64: b64 }); m.photo = path; members.push(m);
          });
        });
      }, Promise.resolve()).then(function () {
        return updateJSON('data/site.json', undefined, function (site) { site.team = members; return site; }, extra, 'Update team');
      }).then(function (next) { state.site = next; busy(false); savedMsg(); teamView(); }).catch(fail);
    });
  }
  function memberRow(m) {
    return '<div class="member panel" data-photo="' + esc(m.photo || '') + '"><div class="team-row"><div class="tphoto">' +
      '<img class="tp" src="' + esc(m.photo ? rawUrl(m.photo) : '') + '" alt=""' + (m.photo ? '' : ' style="display:none"') + '>' +
      '<label class="drop small">Photo<input type="file" accept="image/*"></label>' +
      (m.photo ? '<label class="chk"><input type="checkbox" data-nophoto> No photo</label>' : '<input type="checkbox" data-nophoto hidden>') + '</div>' +
      '<div class="tfields"><div class="bi-grid"><input data-k="ne" placeholder="Name (English)" value="' + esc(m.name && m.name.en) + '"><input data-k="nh" placeholder="नाम (हिंदी)" value="' + esc(m.name && m.name.hi) + '">' +
      '<input data-k="re" placeholder="Role (English)" value="' + esc(m.role && m.role.en) + '"><input data-k="rh" placeholder="पद (हिंदी)" value="' + esc(m.role && m.role.hi) + '">' +
      '<input data-k="be" placeholder="Short bio / qualification (English)" value="' + esc(m.bio && m.bio.en) + '"><input data-k="bh" placeholder="संक्षिप्त परिचय (हिंदी)" value="' + esc(m.bio && m.bio.hi) + '"></div>' +
      '<div class="m-actions"><button type="button" class="btn sm ghost" data-up>↑ Move up</button><button type="button" class="btn sm danger" data-rm>Remove</button></div></div></div></div>';
  }

  /* ---------------- HELP ---------------- */
  function helpView() {
    var gc = state.site && state.site.goatcounter;
    shell('<h1>Help</h1><div class="panel help-panel">' +
      '<h3>Add a post from your phone</h3><ol><li>Tap <b>➕ New Post</b>.</li><li>Write the title (Hindi or English – both is best).</li><li>Choose the category, e.g. <i>Political Activities</i>.</li>' +
      '<li>Tap <b>choose photos</b> and select pictures from the gallery.</li><li>Tap <b>💾 Save &amp; publish</b>. The website updates in 1–2 minutes.</li></ol>' +
      '<h3>Videos</h3><p>Short clips (under ' + MAX_VIDEO_MB + ' MB) can be uploaded directly. For longer videos, upload to YouTube or Facebook and paste the link.</p>' +
      '<h3>Facebook posts</h3><p>Open the post on Facebook → <b>Share → Copy link</b> → paste it in the links box. The post must be <b>Public</b>.</p>' +
      '<h3>Two languages</h3><p>If only one language is filled, visitors see that language in both modes. Use the <i>Translate</i> link to get a quick translation, then check and paste it.</p>' +
      '<h3>Visitor count</h3><p>' + (gc ? 'Detailed visitor statistics: <a target="_blank" href="https://' + esc(gc) + '.goatcounter.com">' + esc(gc) + '.goatcounter.com</a>' :
        'Not set up yet. Create a free account at goatcounter.com, then enter its code in <b>Profile → GoatCounter code</b>.') + '</p></div>');
  }

  /* ---------------- start ---------------- */
  function start() {
    if (!cfg.token || !cfg.owner || !cfg.repo) return loginView();
    loadAll().then(route).catch(function (e) { busy(false); loginView(e.message); });
  }
  start();
})();
