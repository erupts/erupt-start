/* ══════════════════════════════════════════════════════════
   viz.js · hover illustrations for module cards
   One tiny animated SVG sketch per module id, raft style:
   2px ink strokes · candy fills · hard shadows · zero radius.
   Animation classes (driven by CSS in index.html, play on hover):
     ap pop-in    ad draw stroke   ar rise (scaleY)   af flow dot
     ab blink     aw swing         as spin (--deg)    at type   ax slide (--fx/--fy)
   Timing per element via style="--d:<sec>s".
   ══════════════════════════════════════════════════════════ */
(() => {
    const I = '#0F1A14', C = '#4FC8EC', P = '#FF8FA3', Y = '#FFD23F', G = '#98D9A0', V = '#C7B5FF',
        W = '#FFFFFF', F = '#D9D2C2', K = '#FAF6EE';
    const MONO = 'ui-monospace,Menlo,Consolas,monospace';

    // ── primitives ──────────────────────────────────────────
    const d = s => s ? ` style="--d:${s}s"` : '';
    const cl = c => c ? ` class="${c}"` : '';
    const R = (x, y, w, h, fill = W, cls = '', dl = 0, extra = '') =>
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${cl(cls)}${d(dl)} ${extra}/>`;
    const Ci = (cx, cy, r, fill = W, cls = '', dl = 0, extra = '') =>
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${cl(cls)}${d(dl)} ${extra}/>`;
    const Pth = (dd, fill = 'none', cls = '', dl = 0, extra = '') =>
        `<path d="${dd}" fill="${fill}"${cl(cls)}${d(dl)} ${cls === 'ad' ? 'pathLength="100" ' : ''}${extra}/>`;
    const Ln = (x1, y1, x2, y2, extra = '') =>
        `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${extra}/>`;
    const L = (x1, y1, x2, y2, dl = 0, extra = '') =>
        `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" pathLength="100" class="ad"${d(dl)} ${extra}/>`;
    // placeholder "text" line: faint, thick, drawn in
    const Ph = (x1, y, x2, dl = 0, col = F) => L(x1, y, x2, y, dl, `stroke="${col}" stroke-width="4"`);
    const T = (x, y, s, size = 8, fill = I, anchor = 'middle', extra = '') =>
        `<text x="${x}" y="${y}" font-size="${size}" font-family="${MONO}" font-weight="800" fill="${fill}" stroke="none" text-anchor="${anchor}" ${extra}>${s}</text>`;
    const Dot = (x, y, dx, dy, dl = 0, fill = I) =>
        `<circle cx="${x}" cy="${y}" r="3.2" fill="${fill}" stroke="none" class="af" style="--dx:${dx}px;--dy:${dy}px;--d:${dl}s"/>`;
    // window chrome: title bar + 3 candy dots
    const Win = (x, y, w, h, dark = false) =>
        R(x, y, w, h, dark ? I : W) +
        Ln(x, y + 14, x + w, y + 14, dark ? `stroke="${K}" stroke-opacity=".35"` : '') +
        [P, Y, G].map((c, i) => Ci(x + 9 + i * 11, y + 7, 3, c)).join('');
    const wrap = inner =>
        `<svg viewBox="0 0 240 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">` +
        `<g stroke="${I}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${inner}</g></svg>`;
    const spin = (cx, cy, deg, dl, inner) =>
        `<g class="as" style="transform-origin:${cx}px ${cy}px;transform-box:view-box;--deg:${deg}deg;--d:${dl}s">${inner}</g>`;

    // ── data-source binding: <glyph> → @Erupt → table ───────
    const bind = glyph => wrap(
        glyph +
        L(80, 60, 96, 60, .1) + Dot(80, 60, 16, 0, .5) +
        R(96, 48, 48, 24, Y, 'ap', .3) + T(120, 64, '@Erupt', 8) +
        L(144, 60, 160, 60, .5) + Dot(144, 60, 16, 0, .9) +
        R(160, 22, 70, 76, W) + R(160, 22, 70, 14, C) +
        Ln(183, 36, 183, 98, `stroke-opacity=".25"`) + Ln(206, 36, 206, 98, `stroke-opacity=".25"`) +
        [0, 1, 2, 3].map(i => Ph(166, 50 + i * 12, 224, .7 + i * .15)).join('')
    );

    const VIZ = {};

    // ═══ AI ══════════════════════════════════════════════════
    VIZ['erupt-ai'] = wrap(
        [['GPT', C], ['CLAUDE', G], ['DEEPSEEK', V]].map((p, i) =>
            R(12, 16 + i * 32, 52, 22, p[1], 'ap', i * .12) + T(38, 31 + i * 32, p[0], 7)).join('') +
        [0, 1, 2].map(i => L(64, 27 + i * 32, 96, 60, .2 + i * .1) + Dot(64, 27 + i * 32, 32, 33 - i * 32, .6 + i * .25)).join('') +
        R(96, 40, 48, 40, Y, 'ap', .35) + T(120, 66, 'AI', 15) +
        L(144, 60, 176, 60, .5) + Dot(144, 60, 32, 0, 1) +
        R(176, 44, 52, 32, W, 'ap', .6) + T(202, 64, 'erupt', 8)
    );

    VIZ['erupt-ai-claw'] = wrap(
        Win(12, 14, 124, 92, true) +
        T(20, 50, '&gt; restart nginx', 8, C, 'start', 'class="at" style="--d:.1s"') +
        T(20, 70, '✓ nginx restarted', 8, G, 'start', 'class="ap" style="--d:1.1s"') +
        T(20, 90, '&gt; _', 8, K, 'start', 'class="ab" style="--d:1.3s"') +
        L(136, 60, 160, 60, .9) + Dot(136, 60, 24, 0, 1) +
        R(160, 26, 66, 68, W) +
        [0, 1, 2].map(i => Ph(168, 42 + i * 18, 204, .3 + i * .1) + Ci(216, 42 + i * 18, 3, i ? F : G, i ? '' : 'ab', 1.2)).join('')
    );

    VIZ['erupt-ai-canvas'] = wrap(
        Pth('M12 30 H96 V64 H30 L20 74 V64 H12 Z', Y, 'ap', 0) +
        Ph(22, 42, 84, .2, I) + Ph(22, 52, 66, .35, I) +
        L(96, 47, 116, 47, .4) + Dot(96, 47, 20, 0, .6) +
        R(116, 12, 112, 96, W) + R(116, 12, 112, 12, C, 'ap', .6) +
        R(122, 32, 26, 70, V, 'ap', .75) +
        L(156, 100, 222, 100, .8) +
        [30, 48, 38, 56].map((h, i) => R(156 + i * 16, 100 - h, 10, h, [C, G, P, Y][i], 'ar', .9 + i * .1)).join('')
    );

    VIZ['erupt-ai-rag'] = wrap(
        [0, 1, 2].map(i => R(14 + i * 7, 18 + i * 7, 40, 52, W, 'ap', i * .12)).join('') +
        Ph(34, 44, 62, .4) + Ph(34, 52, 62, .5) + Ph(34, 60, 54, .6) +
        L(68, 58, 92, 58, .5) + Dot(68, 58, 24, 0, .8) +
        R(92, 12, 88, 96, W) +
        [[104, 30], [120, 44], [140, 26], [160, 40], [110, 70], [150, 62], [168, 88], [126, 92], [100, 96], [166, 70]]
            .map((p, i) => Ci(p[0], p[1], 3.5, F, 'ap', .6 + i * .06)).join('') +
        [[120, 44], [140, 26], [150, 62]].map((p, i) => Ci(p[0], p[1], 5, C, 'ap', 1.5 + i * .12)).join('') +
        R(190, 46, 38, 28, Y, 'ap', 1) + T(209, 66, '?', 13) +
        Dot(190, 60, -48, -8, 1.2)
    );

    VIZ['erupt-ai-staff'] = wrap(
        R(12, 18, 60, 84, V) +
        Ci(42, 46, 13, W, 'ap', 0) + Pth('M22 92 Q22 66 42 66 Q62 66 62 92 Z', W, 'ap', .15) +
        L(72, 60, 98, 60, .3) + Dot(72, 60, 26, 0, .6) +
        Ci(120, 60, 22, W) +
        Ln(120, 42, 120, 46) + Ln(138, 60, 134, 60) + Ln(120, 78, 120, 74) + Ln(102, 60, 106, 60) +
        spin(120, 60, 360, .4, Ln(120, 60, 120, 46)) + spin(120, 60, 30, .4, Ln(120, 60, 130, 60)) +
        Ci(120, 60, 2.5, I) +
        L(142, 60, 168, 60, .9) + Dot(142, 60, 26, 0, 1.2) +
        R(168, 18, 60, 84, W, 'ap', .8) +
        [0, 1, 2, 3].map(i => Ph(176, 36 + i * 12, 220 - (i % 2) * 14, 1.3 + i * .15)).join('') +
        R(200, 82, 20, 12, G, 'ap', 2) + T(210, 91, '✓', 9)
    );

    // question card → decision model → typed answer with probabilities; code branches on a threshold
    VIZ['erupt-ai-decision'] = wrap(
        R(12, 36, 60, 48, Y, 'ap', 0) + T(42, 56, 'refund', 8) + T(42, 76, '?', 14) +
        L(72, 60, 90, 60, .2) + Dot(72, 60, 18, 0, .5) +
        R(90, 44, 40, 32, V, 'ap', .3) + T(110, 65, 'AI', 12) +
        L(130, 60, 148, 60, .6) + Dot(130, 60, 18, 0, .9) +
        R(148, 14, 80, 92, W) +
        T(156, 32, 'yes', 7, I, 'start') + R(176, 24, 28, 10, G, 'ap', 1) + T(222, 32, '.82', 7, I, 'end') +
        T(156, 50, 'no', 7, I, 'start') + R(176, 42, 6, 10, P, 'ap', 1.2) + T(222, 50, '.18', 7, I, 'end') +
        Ln(154, 60, 222, 60, `stroke="${F}"`) +
        R(154, 68, 68, 14, I, 'ap', 1.5) + T(188, 78, 'if p &gt; .8', 7, K) +
        R(154, 88, 30, 12, G, 'ap', 1.8) + T(169, 97, '✓ go', 6)
    );

    // requirement pool → coding CLI in a workspace → diff → review → push
    VIZ['erupt-ai-dev'] = wrap(
        R(12, 16, 52, 88, W) + T(38, 30, 'POOL', 7) +
        [['REQ-3', Y], ['REQ-2', W], ['REQ-1', G]].map((r, i) => R(18, 38 + i * 20, 40, 14, r[1], 'ap', .1 + i * .12) + T(38, 48 + i * 20, r[0], 6)).join('') +
        L(64, 45, 84, 45, .4) + Dot(64, 45, 20, 0, .6) +
        Win(84, 20, 70, 50, true) + T(92, 50, '$ claude', 7, G, 'start', 'class="at" style="--d:.8s"') +
        R(84, 78, 70, 26, W, 'ap', 1) + T(90, 89, '+ 42', 6, '#2E8B57', 'start') + T(90, 99, '- 7', 6, '#C0392B', 'start') +
        L(154, 60, 172, 60, 1.2) + Dot(154, 60, 18, 0, 1.4) +
        R(172, 30, 56, 22, Y, 'ap', 1.5) + T(200, 44, 'review', 7) +
        R(172, 66, 56, 22, G, 'ap', 1.7) + T(200, 80, 'push ✓', 7)
    );

    // ═══ Plugins ═════════════════════════════════════════════
    // AI Skill: one-sentence prompt → ⚡ → a finished admin window
    VIZ['erupt-skill'] = wrap(
        Pth('M12 24 H104 V58 H30 L20 68 V58 H12 Z', W, 'ap', 0) +
        T(58, 38, '"a CRM"', 9, I, 'middle', 'class="at" style="--d:.25s"') +
        Ph(22, 50, 92, .5) +
        Pth('M120 26 L110 52 H122 L112 78 L136 46 H123 L132 26 Z', Y, 'ap', .7) +
        Win(148, 12, 80, 96) +
        R(154, 32, 68, 10, C, 'ap', 1) +
        [46, 58, 70, 82].map((y, i) => R(154, y, 68, 8, i % 2 ? K : F, 'ax', 0, `style="--d:${1.1 + i * .1}s;--fx:-10px;--fy:0px"`)).join('') +
        R(200, 96, 22, 8, P, 'ap', 1.6)
    );

    VIZ['erupt-designer'] = wrap(
        R(12, 12, 64, 96, W) + T(44, 26, 'FIELDS', 7) +
        R(20, 34, 48, 14, C) + R(20, 54, 48, 14, G) + R(20, 74, 48, 14, V) +
        R(94, 12, 134, 96, W) + T(161, 26, 'FORM', 7) +
        R(104, 34, 114, 14, C) +
        `<rect x="104" y="74" width="114" height="14" fill="none" stroke-dasharray="4 3" stroke-opacity=".5"/>` +
        R(104, 54, 48, 14, G, 'ax', 0, 'style="--d:.3s;--fx:-84px;--fy:0px"') +
        `<g class="ax" style="--d:.3s;--fx:-84px;--fy:0px">` +
        Pth('M0 0 L0 13 L3.6 10 L6.2 15 L8.4 14 L5.8 9 L10.5 9 Z', W, '', 0, 'transform="translate(146 58)"') + `</g>`
    );

    VIZ['erupt-print'] = wrap(
        `<defs><clipPath id="vz-print-clip"><rect x="0" y="0" width="240" height="50"/></clipPath></defs>` +
        `<g clip-path="url(#vz-print-clip)"><g class="ax" style="--d:.2s;--fx:0px;--fy:46px">` +
        R(86, 6, 68, 44, W) + Ph(96, 18, 144, .6) + Ph(96, 28, 136, .75) + Ph(96, 38, 144, .9) +
        `</g></g>` +
        R(50, 50, 140, 44, W) + R(80, 44, 80, 10, I) +
        R(70, 94, 100, 10, W) +
        R(60, 62, 18, 8, P) + Ci(172, 66, 3.5, G, 'ab', 1) +
        Ph(90, 80, 150, .3)
    );

    VIZ['erupt-terminal'] = wrap(
        Win(24, 12, 192, 96, true) +
        T(34, 44, '$ ssh root@prod', 9, K, 'start', 'class="at" style="--d:.1s"') +
        T(34, 62, 'Welcome to Ubuntu 24.04', 8, G, 'start', 'class="ap" style="--d:1.1s"') +
        T(34, 80, 'root@prod:~#', 8, C, 'start', 'class="ap" style="--d:1.3s"') +
        R(104, 72, 7, 10, K, 'ab', 1.4, 'stroke="none"')
    );

    // browser on the left shows a live remote desktop; websocket bridge to the host on the right
    VIZ['erupt-remote'] = wrap(
        Win(12, 12, 120, 96) +
        R(20, 32, 104, 68, I) +
        R(28, 40, 44, 26, C, 'ap', .5) + Ln(28, 48, 72, 48) +
        R(56, 54, 60, 38, W, 'ap', .7) + Ln(56, 62, 116, 62) + Ph(62, 72, 108, 1) + Ph(62, 80, 96, 1.1) +
        `<g class="ap" style="--d:1.25s">` + Pth('M0 0 L0 13 L3.6 10 L6.2 15 L8.4 14 L5.8 9 L10.5 9 Z', W, '', 0, 'transform="translate(98 76)"') + `</g>` +
        L(132, 60, 168, 60, .2) + Dot(132, 60, 36, 0, .5) + Dot(168, 60, -36, 0, 1.1, C) +
        R(168, 22, 60, 76, W, 'ap', .3) +
        [0, 1, 2].map(i => Ph(176, 34 + i * 10, 208, .4 + i * .1) + Ci(218, 34 + i * 10, 2.5, i ? F : G, i ? '' : 'ab', .8)).join('') +
        R(174, 68, 22, 12, V, 'ap', .9) + T(185, 77, 'VNC', 6) +
        R(200, 68, 22, 12, Y, 'ap', 1) + T(211, 77, 'SSH', 6)
    );

    // model graph: user → role / org / menu; role ↔ org closes a cycle (pink), log is an orphan; audit panel on the right
    VIZ['erupt-atlas'] = wrap(
        L(66, 52, 46, 34, .2, `stroke="${P}" stroke-width="3"`) +
        L(94, 52, 114, 34, .35, `stroke="${P}" stroke-width="3"`) +
        L(50, 25, 110, 25, .5, `stroke="${P}" stroke-width="3"`) +
        L(66, 68, 46, 86, .4) +
        R(14, 16, 36, 18, C, 'ap', 0) + T(32, 29, 'role', 7) +
        R(110, 16, 36, 18, G, 'ap', .1) + T(128, 29, 'org', 7) +
        R(60, 50, 40, 20, Y, 'ap', 0) + T(80, 64, 'user', 8) +
        R(14, 86, 36, 18, V, 'ap', .2) + T(32, 99, 'menu', 7) +
        `<rect x="110" y="86" width="36" height="18" fill="none" stroke-dasharray="4 3" stroke-opacity=".5"/>` +
        T(128, 99, 'log', 7, I, 'middle', 'opacity=".5"') +
        Pth('M80 3 L89 19 L71 19 Z', P, 'ap', .9) + T(80, 17, '!', 8) +
        R(160, 14, 68, 92, W) + T(194, 28, 'AUDIT', 7) +
        [['cycle', P, '1'], ['shared', Y, '2'], ['orphan', F, '1']].map((r, i) =>
            Ci(171, 46 + i * 20, 4, r[1], 'ap', 1 + i * .15) + T(180, 49 + i * 20, r[0], 7, I, 'start') + T(220, 49 + i * 20, r[2], 7, I, 'end')).join('')
    );

    // table row with a comment count → thread panel: pinned comment with an @mention, an indented reply, resolved tag
    VIZ['erupt-comment'] = wrap(
        R(12, 16, 100, 88, W) + R(12, 16, 100, 14, C) +
        R(14, 48, 96, 12, Y, 'ap', .4) +
        [0, 1, 2, 3].map(i => Ph(20, 40 + i * 14, 84, .1 + i * .1)).join('') +
        Ci(106, 54, 7, P, 'ap', .6) + T(106, 57, '3', 8) +
        L(113, 54, 136, 54, .6) + Dot(113, 54, 23, 0, .9) +
        R(136, 12, 92, 96, W) +
        R(142, 20, 80, 26, K, 'ap', .9) + Ci(218, 21, 3, Y, 'ap', 1.4) + Ln(218, 24, 218, 30) +
        R(146, 25, 22, 9, C, 'ap', 1.1) + T(157, 32, '@lee', 6) + Ph(172, 29, 208, 1.2) + Ph(146, 40, 200, 1.3) +
        R(154, 52, 68, 22, K, 'ap', 1.5) + Ph(160, 60, 214, 1.7) + Ph(160, 68, 196, 1.8) +
        R(142, 84, 56, 14, G, 'ap', 2) + T(170, 94, '✓ resolved', 6)
    );

    // identity providers → OAuth2 exchange → signed-in erupt session
    VIZ['erupt-sso'] = wrap(
        [['KEYCLOAK', C], ['GITHUB', V], ['FEISHU', G]].map((p, i) =>
            R(12, 16 + i * 32, 52, 22, p[1], 'ap', i * .12) + T(38, 31 + i * 32, p[0], 7)).join('') +
        [0, 1, 2].map(i => L(64, 27 + i * 32, 96, 60, .2 + i * .1) + Dot(64, 27 + i * 32, 32, 33 - i * 32, .6 + i * .25)).join('') +
        R(96, 30, 52, 60, Y, 'ap', .35) +
        Pth('M113 54 V48 A9 9 0 0 1 131 48 V54', 'none', 'ad', .5) + R(108, 54, 28, 18, I, 'ap', .6) + Ci(122, 62, 2.5, Y) +
        T(122, 84, 'OAuth2', 7) +
        L(148, 60, 176, 60, .9) + Dot(148, 60, 28, 0, 1.1) +
        Win(176, 22, 52, 76) +
        Ci(202, 52, 9, W, 'ap', 1.2) + Pth('M188 84 Q188 66 202 66 Q216 66 216 84 Z', W, 'ap', 1.3) +
        R(192, 86, 20, 10, G, 'ap', 1.6) + T(202, 94, '✓', 8)
    );

    // public link → landing card with a password box → a lone form, no admin layout
    VIZ['erupt-share'] = wrap(
        R(12, 44, 64, 32, Y, 'ap', .1) + T(44, 58, '/share/', 7) + T(44, 69, 'x7Kq', 7) +
        L(76, 60, 100, 60, .3) + Dot(76, 60, 24, 0, .5) +
        R(100, 30, 52, 60, W, 'ap', .4) + T(126, 44, 'TITLE', 7) + R(106, 52, 40, 12, K, 'ap', .6) + T(126, 61, '••••', 7) +
        R(110, 70, 32, 12, C, 'ap', .7) + T(126, 79, 'open', 6) +
        L(152, 60, 172, 60, .8) + Dot(152, 60, 20, 0, 1) +
        Win(172, 18, 56, 84) +
        [0, 1, 2].map(i => R(178, 38 + i * 16, 44, 10, K, 'ap', 1.1 + i * .1)).join('') +
        R(178, 86, 26, 10, G, 'ap', 1.5) + T(191, 94, 'send', 6)
    );

    // a committed change → signed JSON POST → three receivers, a delivery log beneath
    VIZ['erupt-webhook'] = wrap(
        R(12, 30, 60, 60, W) + R(12, 30, 60, 14, C) +
        [0, 1, 2].map(i => Ph(18, 54 + i * 12, 66, .1 + i * .1)).join('') + R(14, 64, 56, 12, Y, 'ap', .4, 'fill-opacity=".6"') +
        R(84, 46, 48, 28, P, 'ap', .5) + T(108, 58, 'POST', 7) + T(108, 68, 'HMAC', 6) +
        L(72, 60, 84, 60, .4) +
        [0, 1, 2].map(i => L(132, 60, 172, 24 + i * 36, .7 + i * .1) + Dot(132, 60, 40, -36 + i * 36, .9 + i * .2)).join('') +
        [0, 1, 2].map(i => R(172, 14 + i * 36, 56, 20, [G, G, F][i], 'ap', 1 + i * .15) + T(200, 28 + i * 36, ['200', '200', 'retry'][i], 7)).join('')
    );

    // profile tree (default / prod) → layered key/values → @Value bean refreshed live
    VIZ['erupt-config'] = wrap(
        R(12, 16, 56, 88, W) + T(40, 30, 'PROFILE', 6) +
        R(18, 38, 44, 14, K, 'ap', .1) + T(40, 48, 'default', 6) +
        R(24, 58, 38, 14, Y, 'ap', .25) + T(43, 68, 'prod', 6) +
        R(80, 16, 82, 88, W) + R(80, 16, 82, 14, C) +
        [['mail.host', 'smtp'], ['timeout', '30'], ['feature', 'on']].map((r, i) =>
            T(84, 46 + i * 18, r[0], 6, I, 'start') + T(158, 46 + i * 18, r[1], 6, I, 'end') + Ph(84, 50 + i * 18, 158, .3 + i * .15)).join('') +
        L(162, 60, 180, 60, .8) + Dot(162, 60, 18, 0, 1) +
        R(180, 40, 48, 40, G, 'ap', 1.1) + T(204, 56, '@Value', 7) + T(204, 70, '↻ live', 6)
    );

    // a record's history: v1 → v2 → v3, a field diff, rollback arrow; a bin with a restored row
    VIZ['erupt-revision'] = wrap(
        Ln(28, 22, 28, 98) +
        [['v3', Y], ['v2', W], ['v1', W]].map((v, i) =>
            Ci(28, 30 + i * 30, 8, v[1], 'ap', .1 + i * .15) + T(28, 33 + i * 30, v[0], 6)).join('') +
        R(46, 20, 108, 52, W, 'ap', .5) + T(52, 34, 'price', 7, I, 'start') +
        R(52, 40, 38, 12, P, 'ap', .7, 'fill-opacity=".5"') + T(71, 49, '12.0', 6) +
        T(98, 49, '→', 8) + R(106, 40, 42, 12, G, 'ap', .8) + T(127, 49, '15.0', 6) +
        Pth('M150 64 Q160 84 140 84 L96 84', 'none', 'ad', 1) + T(118, 98, 'rollback', 6) +
        R(172, 30, 56, 70, F, 'ap', 1.1) + T(200, 44, 'BIN', 7) +
        R(178, 54, 44, 12, W, 'ap', 1.3) + R(178, 72, 44, 12, G, 'ap', 1.5) + T(200, 81, 'restore', 6)
    );

    // Finder columns: stores → folder → files, with a preview pane
    VIZ['erupt-file-center'] = wrap(
        Win(12, 12, 216, 96) +
        R(12, 26, 54, 82, K) + [['Uploads', Y], ['S3', C], ['SFTP', V]].map((s, i) =>
            R(16, 32 + i * 20, 46, 14, s[1], 'ap', .1 + i * .12) + T(39, 42 + i * 20, s[0], 6)).join('') +
        Ln(66, 26, 66, 108) + [0, 1, 2, 3].map(i => R(70, 32 + i * 16, 50, 10, i === 1 ? Y : W, 'ap', .5 + i * .1)).join('') +
        Ln(124, 26, 124, 108) + [0, 1, 2].map(i => Ph(130, 38 + i * 14, 168, .9 + i * .1)).join('') +
        Ln(172, 26, 172, 108) + R(178, 34, 44, 34, G, 'ap', 1.3) + Pth('M182 64 L194 50 L204 60 L210 54 L218 64 Z', W, 'ap', 1.5) +
        Ph(178, 80, 218, 1.6) + Ph(178, 92, 206, 1.7)
    );

    // a page with one element picked → a pinned note → the feedback list with a status
    VIZ['erupt-feedback'] = wrap(
        Win(12, 16, 120, 88) +
        [0, 1, 2].map(i => Ph(20, 40 + i * 14, 110, .1 + i * .1)).join('') +
        R(18, 74, 60, 16, Y, 'ap', .5, 'fill-opacity=".6" stroke-dasharray="3 2"') +
        L(78, 82, 150, 60, .8) + Dot(78, 82, 72, -22, 1) +
        R(150, 30, 78, 60, W, 'ap', 1.1) + T(189, 44, 'feedback', 7) +
        Ph(158, 58, 220, 1.3) + Ph(158, 68, 208, 1.4) +
        R(158, 76, 34, 10, G, 'ap', 1.6) + T(175, 84, 'open', 6)
    );

    VIZ['erupt-notice'] = wrap(
        `<g class="aw" style="--d:.1s;transform-origin:78px 24px;transform-box:view-box">` +
        Ln(78, 22, 78, 30) +
        Pth('M60 68 L60 52 Q60 30 78 30 Q96 30 96 52 L96 68 L104 76 L52 76 Z', Y) +
        Ci(78, 82, 5, I) + `</g>` +
        Ci(100, 36, 9, P, 'ap', .6) + T(100, 39.5, '3', 9) +
        L(108, 60, 152, 60, .5) + Dot(108, 60, 44, 0, .8) +
        R(152, 14, 60, 92, W) + R(158, 24, 48, 66, W) + Ci(182, 98, 3, I) +
        R(163, 32, 38, 20, C, 'ap', 1.2) + Ph(168, 40, 196, 1.5, I) + Ph(168, 46, 188, 1.6, I)
    );

    VIZ['erupt-magic-api'] = wrap(
        Win(12, 12, 132, 96) +
        [[C, 60], [P, 40], [G, 70], [C, 30], [V, 56], [G, 48]].map((c, i) =>
            Ph(i ? 30 : 22, 36 + i * 11, (i ? 30 : 22) + c[1], .2 + i * .12, c[0])).join('') +
        R(160, 30, 68, 20, C, 'ap', .6) + T(194, 44, 'GET /api', 8) +
        L(194, 50, 194, 72, 1) + Dot(194, 50, 0, 22, 1.1) +
        R(160, 72, 68, 20, G, 'ap', 1.4) + T(194, 86, '200 OK', 8)
    );

    VIZ['erupt-cloud-server'] = wrap(
        [30, 100, 170].map((x, i) => L(118, 50, x + 20, 82, .3 + i * .1) + Dot(118, 50, x + 20 - 118, 32, .8 + i * .2)).join('') +
        Pth('M72 50 A18 18 0 0 1 88 24 A24 24 0 0 1 134 16 A18 18 0 0 1 160 34 A13 13 0 0 1 164 50 Z', C, 'ap', 0) +
        T(118, 41, 'cloud', 8) +
        [30, 100, 170].map((x, i) => R(x, 82, 40, 24, W, 'ap', .5 + i * .15) + T(x + 20, 97, 'node', 7)).join('')
    );

    VIZ['erupt-job'] = wrap(
        Ci(56, 60, 38, W) +
        Array.from({length: 12}, (_, k) => {
            const a = k * Math.PI / 6, r1 = k % 3 ? 34 : 31;
            return Ln((56 + r1 * Math.sin(a)).toFixed(1), (60 - r1 * Math.cos(a)).toFixed(1),
                (56 + 38 * Math.sin(a)).toFixed(1), (60 - 38 * Math.cos(a)).toFixed(1));
        }).join('') +
        spin(56, 60, 360, .2, Ln(56, 60, 56, 34)) + spin(56, 60, 60, .2, Ln(56, 60, 72, 60)) + Ci(56, 60, 3, I) +
        L(112, 78, 228, 78, .2) +
        [124, 152, 180, 208].map((x, i) => Ln(x, 74, x, 82) + L(x, 66, x, 74, .4 + i * .3) +
            R(x - 12, 44, 24, 22, [C, G, V, P][i], 'ap', .5 + i * .3) + T(x, 59, ['00', '15', '30', '45'][i], 8)).join('')
    );

    VIZ['erupt-monitor'] = wrap(
        Win(12, 12, 132, 96) +
        Ln(20, 50, 136, 50, `stroke="${F}"`) + Ln(20, 72, 136, 72, `stroke="${F}"`) +
        Pth('M20 84 L36 70 L52 76 L68 52 L84 60 L100 40 L116 48 L136 34', 'none', 'ad', .2, `stroke="${C}" stroke-width="3"`) +
        Ci(136, 34, 4, C, 'ap', 1) +
        Ln(156, 96, 228, 96) +
        [['CPU', C, 44], ['MEM', G, 62], ['DISK', P, 30]].map((b, i) =>
            R(160 + i * 24, 96 - b[2], 16, b[2], b[1], 'ar', .3 + i * .15) + T(168 + i * 24, 107, b[0], 6)).join('')
    );

    VIZ['erupt-websocket'] = wrap(
        Ln(76, 52, 164, 52) + Ln(76, 68, 164, 68) +
        Dot(76, 52, 88, 0, 0, C) + Dot(76, 52, 88, 0, .7, C) +
        Dot(164, 68, -88, 0, .35, P) + Dot(164, 68, -88, 0, 1.05, P) +
        Win(12, 34, 64, 52) + T(44, 68, 'web', 8) +
        R(164, 34, 64, 52, W) + Ph(172, 50, 220, .1) + Ph(172, 60, 220, .2) + T(196, 78, 'server', 7) +
        Pth('M124 36 L112 62 L122 62 L114 84 L132 54 L122 54 L130 36 Z', Y, 'ap', .4)
    );

    // database table → generator → Java entity classes (comments become titles, foreign keys become references)
    VIZ['erupt-generator'] = wrap(
        Pth('M14 34 V84 A22 8 0 0 0 58 84 V34', W, 'ap', 0) +
        Pth('M14 50 A22 8 0 0 0 58 50', 'none', 'ad', .2) + Pth('M14 66 A22 8 0 0 0 58 66', 'none', 'ad', .3) +
        `<ellipse cx="36" cy="34" rx="22" ry="8" fill="${C}" class="ap"/>` + T(36, 37, 'table', 7) +
        L(58, 60, 78, 60, .3) + Dot(58, 60, 20, 0, .6) +
        spin(104, 60, 90, .4,
            Array.from({length: 8}, (_, k) => `<rect x="100" y="34" width="8" height="10" fill="${V}" transform="rotate(${k * 45} 104 60)"/>`).join('') +
            Ci(104, 60, 20, V) + Ci(104, 60, 7, W)) +
        L(130, 60, 150, 60, .7) + Dot(130, 60, 20, 0, .9) +
        [['User.java', 14], ['Order.java', 46], ['Dept.java', 78]].map((f, i) =>
            Pth(`M154 ${f[1]} H200 L210 ${f[1] + 8} V${f[1] + 28} H154 Z`, W, 'ap', 1 + i * .2) +
            R(158, f[1] + 5, 22, 7, Y, 'ap', 1.1 + i * .2) + T(169, f[1] + 10.5, '@Erupt', 4.5) +
            T(182, f[1] + 23, f[0], 6)).join('')
    );

    VIZ['erupt-tpl'] = wrap(
        R(28, 12, 184, 96, W) +
        R(28, 12, 184, 16, C, 'ap', 0) + T(120, 23.5, '&lt;header/&gt;', 7) +
        R(28, 28, 44, 80, V, 'ap', .2) + T(50, 71, 'nav', 7) +
        R(80, 36, 124, 30, G, 'ap', .4) + T(142, 55, '{{ slot }}', 8) +
        R(80, 72, 58, 28, Y, 'ap', .6) + T(109, 90, '{{ a }}', 7) +
        R(146, 72, 58, 28, P, 'ap', .7) + T(175, 90, '{{ b }}', 7)
    );

    VIZ['erupt-report'] = wrap(
        R(12, 18, 64, 20, Y, 'ap', 0) + T(44, 32, 'SELECT', 8) +
        Pth('M44 38 V60 H96', 'none', 'ad', .3) + Pth('M92 55 L100 60 L92 65 Z', I, 'ap', .8) +
        L(104, 100, 228, 100, .4) + L(104, 100, 104, 20, .4) +
        [[112, 40, C], [136, 62, G], [160, 30, V], [184, 76, P], [208, 52, Y]].map((b, i) =>
            R(b[0], 100 - b[1], 16, b[1], b[2], 'ar', .6 + i * .12)).join('') +
        Pth('M120 66 L144 46 L168 74 L192 30 L216 52', 'none', 'ad', 1.2, 'stroke-width="3"')
    );

    // ═══ Data sources ════════════════════════════════════════
    VIZ['erupt-data-mongodb'] = bind(
        Pth('M45 20 C18 40 20 82 45 100 C70 82 72 40 45 20 Z', G, 'ap', 0) +
        Pth('M45 34 Q41 60 45 98', 'none', 'ad', .4)
    );
    VIZ['erupt-data-jdbc'] = bind(
        Pth('M19 34 V84 A26 8 0 0 0 71 84 V34', W, 'ap', 0) +
        Pth('M19 50 A26 8 0 0 0 71 50', 'none', 'ad', .3) + Pth('M19 66 A26 8 0 0 0 71 66', 'none', 'ad', .45) +
        `<ellipse cx="45" cy="34" rx="26" ry="8" fill="${C}" class="ap"/>` + T(45, 37, 'JDBC', 7)
    );
    VIZ['erupt-data-es'] = bind(
        Ln(55, 67, 74, 88, 'stroke-width="7"') +
        Ci(40, 52, 20, C, 'ap', 0) + Ci(40, 52, 11, W) + Ci(40, 52, 3.5, I, 'ab', .5)
    );
    VIZ['erupt-data-redis'] = bind(
        [2, 1, 0].map(i => Pth(`M45 ${26 + i * 16} L75 ${38 + i * 16} L45 ${50 + i * 16} L15 ${38 + i * 16} Z`, P, 'ap', (2 - i) * .15)).join('')
    );
    VIZ['erupt-data-http'] = bind(
        Ci(45, 60, 28, C, 'ap', 0) +
        `<ellipse cx="45" cy="60" rx="12" ry="28" fill="none"/>` + Ln(17, 60, 73, 60) +
        Pth('M22 46 Q45 54 68 46', 'none', 'ad', .3) + Pth('M22 74 Q45 66 68 74', 'none', 'ad', .3) +
        R(28, 20, 34, 14, Y, 'ap', .5) + T(45, 30.5, 'GET', 7)
    );
    VIZ['erupt-data-file'] = bind(
        Pth('M20 20 H58 L70 32 V100 H20 Z', W, 'ap', 0) + Pth('M58 20 V32 H70', 'none') +
        Ph(28, 46, 62, .3) + Ph(28, 58, 56, .4) + Ph(28, 70, 62, .5) +
        R(30, 80, 30, 12, G, 'ap', .7) + T(45, 89, 'CSV', 7)
    );
    VIZ['erupt-data-memory'] = bind(
        Array.from({length: 6}, (_, i) => R(24 + i * 8, 28, 4, 8, I) + R(24 + i * 8, 84, 4, 8, I)).join('') +
        R(20, 36, 50, 48, G, 'ap', 0) + R(30, 48, 30, 24, W) + T(45, 63.5, 'RAM', 8) +
        Ci(64, 42, 2.5, Y, 'ab', .4)
    );
    VIZ['erupt-data-ldap'] = bind(
        L(45, 38, 45, 48, .2) + L(20, 48, 70, 48, .3) + L(20, 48, 20, 58, .4) + L(70, 48, 70, 58, .4) + L(70, 74, 70, 84, .8) +
        R(33, 22, 24, 16, V, 'ap', 0) + T(45, 33, 'ou', 7) +
        R(8, 58, 24, 16, C, 'ap', .6) + T(20, 69, 'cn', 7) + R(58, 58, 24, 16, C, 'ap', .7) + T(70, 69, 'cn', 7) +
        R(58, 84, 24, 16, G, 'ap', 1) + T(70, 95, 'uid', 6)
    );
    VIZ['erupt-data-k8s'] = bind(
        spin(45, 60, 51, .1,
            Ci(45, 60, 28, C) +
            Array.from({length: 7}, (_, k) => {
                const a = k * 2 * Math.PI / 7 - Math.PI / 2;
                return Ln(45, 60, (45 + 28 * Math.cos(a)).toFixed(1), (60 + 28 * Math.sin(a)).toFixed(1));
            }).join('') + Ci(45, 60, 7, W))
    );
    VIZ['erupt-data-s3'] = bind(
        Pth('M18 34 H72 L65 98 H25 Z', Y, 'ap', 0) +
        [[33, 56, C], [50, 56, G], [42, 72, V]].map((o, i) =>
            `<g class="ax" style="--d:${.4 + i * .25}s;--fx:0px;--fy:-42px;--fo:0">` + R(o[0] - 6, o[1] - 6, 12, 12, o[2]) + `</g>`).join('') +
        `<ellipse cx="45" cy="34" rx="27" ry="7" fill="${W}"/>`
    );
    VIZ['erupt-data-feishu'] = bind(
        R(16, 28, 58, 64, W) + R(16, 28, 58, 16, C, 'ap', 0) + T(45, 39.5, 'bitable', 7) +
        Ln(35, 44, 35, 92) + Ln(55, 44, 55, 92) +
        L(16, 60, 74, 60, .3) + L(16, 76, 74, 76, .4) +
        R(36, 45, 18, 14, G, 'ap', .6) + R(56, 61, 17, 14, V, 'ap', .8) + R(17, 77, 17, 14, Y, 'ap', 1)
    );
    VIZ['erupt-data-notion'] = bind(
        R(20, 20, 50, 80, W, 'ap', 0) + T(45, 72, 'N', 34, I, 'middle', 'class="ap" style="--d:.2s"') +
        Ph(28, 86, 62, .5)
    );
    VIZ['erupt-data-dingtalk'] = bind(
        R(16, 28, 58, 64, W) + R(16, 28, 58, 16, P, 'ap', 0) + T(45, 39.5, 'notable', 7) +
        Ln(35, 44, 35, 92) + Ln(55, 44, 55, 92) +
        L(16, 60, 74, 60, .3) + L(16, 76, 74, 76, .4) +
        R(17, 45, 17, 14, C, 'ap', .6) + R(36, 61, 18, 14, Y, 'ap', .8) + R(56, 77, 17, 14, G, 'ap', 1)
    );
    // a base: several tables fanned as cards, the front one showing its grid
    VIZ['erupt-data-airtable'] = bind(
        [P, C, Y].map((c, i) => R(14 + i * 8, 18 + i * 10, 48, 46, W, 'ap', i * .15) + R(14 + i * 8, 18 + i * 10, 48, 10, c, 'ap', i * .15)).join('') +
        Ln(54, 48, 54, 84) + L(30, 60, 78, 60, .5) + L(30, 72, 78, 72, .6) +
        R(31, 49, 22, 10, G, 'ap', .8) + R(55, 73, 22, 10, V, 'ap', 1) +
        R(38, 88, 32, 12, W, 'ap', 1.1) + T(54, 97, 'base', 7)
    );

    // ═══ Commercial ══════════════════════════════════════════
    VIZ['erupt-flow'] = wrap(
        Ci(22, 60, 10, G, 'ap', 0) + L(32, 60, 50, 60, .2) +
        R(50, 48, 40, 24, W, 'ap', .35) + T(70, 64, 'task', 8) + L(90, 60, 108, 60, .5) +
        Pth('M130 40 L152 60 L130 80 L108 60 Z', Y, 'ap', .65) + T(130, 64, '?', 11) +
        Pth('M152 60 H166 V30 H180', 'none', 'ad', .9) + Pth('M152 60 H166 V90 H180', 'none', 'ad', .9) +
        R(180, 18, 46, 24, C, 'ap', 1.3) + T(203, 34, '✓ pass', 7) +
        R(180, 78, 46, 24, P, 'ap', 1.4) + T(203, 94, '✗ reject', 7)
    );

    VIZ['erupt-tenant'] = wrap(
        R(56, 20, 128, 88, W) +
        [['A', C], ['B', G], ['C', V]].map((t, i) => R(64, 28 + i * 22, 112, 16, t[1], 'ap', .2 + i * .2) + T(120, 39.5 + i * 22, 'tenant ' + t[0], 7)).join('') +
        R(56, 94, 128, 14, I) + T(120, 104, 'erupt core', 7, K)
    );

    // policies on the left → the shield → a table with one column masked (field) and rows filtered (row)
    VIZ['erupt-iam'] = wrap(
        [['password', C], ['MFA', G], ['passkey', V]].map((t, i) => R(10, 22 + i * 26, 62, 18, t[1], 'ap', .1 + i * .15) + T(41, 34.5 + i * 26, t[0], 7)).join('') +
        L(72, 60, 92, 60, .5) + Dot(72, 60, 20, 0, .7) +
        Pth('M120 22 L146 32 L146 62 Q146 88 120 100 Q94 88 94 62 L94 32 Z', Y, 'ap', .6) +
        R(113, 58, 14, 12, I, 'ap', .9) + Pth('M116 58 L116 52 Q120 46 124 52 L124 58', 'none', 'ad', .9) +
        L(148, 60, 162, 60, 1.1) + Dot(148, 60, 14, 0, 1.3) +
        R(162, 20, 68, 80, W) + R(162, 20, 68, 14, C) +
        Ln(185, 34, 185, 100, `stroke-opacity=".25"`) + Ln(208, 34, 208, 100, `stroke-opacity=".25"`) +
        [0, 1, 2, 3].map(i => Ph(166, 46 + i * 14, 204, 1.3 + i * .1)).join('') +
        [0, 1, 2, 3].map(i => R(211, 41 + i * 14, 15, 9, F, 'ap', 1.6 + i * .08, 'stroke="none"')).join('') +
        R(163, 67, 66, 13, P, 'ap', 2, 'fill-opacity=".35" stroke="none"')
    );

    VIZ['erupt-cube'] = wrap(
        Pth('M120 16 L164 38 L120 60 L76 38 Z', C, 'ap', 0) +
        Pth('M76 38 L120 60 L120 104 L76 82 Z', V, 'ap', .2) +
        Pth('M120 60 L164 38 L164 82 L120 104 Z', G, 'ap', .4) +
        T(120, 41, 'CUBE', 8) +
        [['SUM', 20], ['AVG', 48], ['COUNT', 76]].map((m, i) => R(180, m[1], 48, 18, Y, 'ap', .7 + i * .2) + T(204, m[1] + 13, m[0], 7)).join('') +
        [['dim', 20], ['fact', 48], ['sql', 76]].map((m, i) => R(12, m[1], 48, 18, W, 'ap', .8 + i * .2) + T(36, m[1] + 13, m[0], 7)).join('')
    );

    window.VIZ = VIZ;
})();
