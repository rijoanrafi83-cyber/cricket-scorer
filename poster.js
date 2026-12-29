(() => {
  'use strict';

  const THEMES = {
    emerald: {
      bgTop: '#0b4a2e',
      bgMid: '#073220',
      bgBot: '#03170e',
      glowA: 'rgba(245, 194, 66, 0.24)',
      glowB: 'rgba(28, 184, 114, 0.22)',
      accent: '#f5c242',
      accentSoft: 'rgba(245, 194, 66, 0.16)',
      accentBorder: 'rgba(245, 194, 66, 0.48)',
      panel: 'rgba(255, 255, 255, 0.065)',
      panelBorder: 'rgba(255, 255, 255, 0.13)',
      crestA: ['#147d4e', '#083b24'],
      crestB: ['#b91c2c', '#600c14'],
      pitchLine: 'rgba(134, 239, 172, 0.07)'
    },
    gold: {
      bgTop: '#362308',
      bgMid: '#1f1406',
      bgBot: '#0c0803',
      glowA: 'rgba(250, 204, 21, 0.30)',
      glowB: 'rgba(217, 119, 6, 0.18)',
      accent: '#fde047',
      accentSoft: 'rgba(250, 204, 21, 0.16)',
      accentBorder: 'rgba(250, 204, 21, 0.55)',
      panel: 'rgba(255, 245, 210, 0.06)',
      panelBorder: 'rgba(250, 204, 21, 0.20)',
      crestA: ['#c28b16', '#5e4007'],
      crestB: ['#991b1b', '#450a0a'],
      pitchLine: 'rgba(253, 224, 71, 0.06)'
    },
    blue: {
      bgTop: '#0d2b57',
      bgMid: '#081b38',
      bgBot: '#030b19',
      glowA: 'rgba(56, 189, 248, 0.25)',
      glowB: 'rgba(245, 194, 66, 0.16)',
      accent: '#38bdf8',
      accentSoft: 'rgba(56, 189, 248, 0.16)',
      accentBorder: 'rgba(56, 189, 248, 0.48)',
      panel: 'rgba(224, 242, 254, 0.065)',
      panelBorder: 'rgba(125, 211, 252, 0.16)',
      crestA: ['#0284c7', '#082f49'],
      crestB: ['#e11d48', '#4c0519'],
      pitchLine: 'rgba(125, 211, 252, 0.07)'
    }
  };

  function roundRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function fitText(ctx, text, maxWidth) {
    const s = String(text || '');
    if (ctx.measureText(s).width <= maxWidth) return s;
    let out = s;
    while (out.length > 1 && ctx.measureText(out + '…').width > maxWidth) {
      out = out.slice(0, -1);
    }
    return out + '…';
  }

  function getTeamInitials(name) {
    const clean = String(name || 'T').trim();
    if (!clean) return 'T';
    // Use Array.from so Bengali grapheme clusters don't split awkwardly
    const words = clean.split(/\s+/).filter(Boolean);
    if (words.length >= 2) {
      const a = Array.from(words[0])[0] || '';
      const b = Array.from(words[1])[0] || '';
      return (a + b).toUpperCase();
    }
    return Array.from(clean).slice(0, 2).join('').toUpperCase();
  }

  function formatOvers(legalBalls) {
    return `${Math.floor((legalBalls || 0) / 6)}.${(legalBalls || 0) % 6}`;
  }

  function drawCricketBallIcon(ctx, cx, cy, r) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    const grad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
    grad.addColorStop(0, '#ee4b4b');
    grad.addColorStop(0.55, '#b21720');
    grad.addColorStop(1, '#5a090e');
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.clip();

    ctx.translate(cx, cy);
    ctx.rotate(-0.72);
    ctx.strokeStyle = '#f3cd72';
    ctx.lineWidth = Math.max(1.5, r * 0.11);
    ctx.setLineDash([r * 0.18, r * 0.14]);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-r * 1.1, -r * 0.18);
    ctx.quadraticCurveTo(0, -r * 0.42, r * 1.1, -r * 0.18);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-r * 1.1, r * 0.18);
    ctx.quadraticCurveTo(0, -r * 0.06, r * 1.1, r * 0.18);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = '#52080d';
    ctx.lineWidth = Math.max(1.2, r * 0.08);
    ctx.beginPath();
    ctx.moveTo(-r * 1.1, 0);
    ctx.quadraticCurveTo(0, -r * 0.24, r * 1.1, 0);
    ctx.stroke();
    ctx.restore();
  }

  function drawTeamCrest(ctx, cx, cy, r, teamName, colors, isWinner, accent) {
    ctx.save();
    // Winner outer golden halo
    if (isWinner) {
      const halo = ctx.createRadialGradient(cx, cy, r * 0.85, cx, cy, r * 1.48);
      halo.addColorStop(0, 'rgba(250, 204, 21, 0.52)');
      halo.addColorStop(1, 'rgba(250, 204, 21, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.48, 0, Math.PI * 2);
      ctx.fill();
    }

    // Drop shadow
    ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 8;

    const grad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    grad.addColorStop(0, colors[0]);
    grad.addColorStop(1, colors[1]);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowColor = 'transparent';
    ctx.lineWidth = isWinner ? 5 : 3;
    ctx.strokeStyle = isWinner ? '#fde047' : 'rgba(255,255,255,0.28)';
    ctx.stroke();

    // Inner subtle ring
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.beginPath();
    ctx.arc(cx, cy, r - 9, 0, Math.PI * 2);
    ctx.stroke();

    // Initials
    const initials = getTeamInitials(teamName);
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 ${Math.round(r * 0.64)}px "Noto Sans Bengali", "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(initials, cx, cy + 2);

    // Winner crown badge at top-right of crest
    if (isWinner) {
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(cx + r * 0.72, cy - r * 0.72, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#3b2404';
      ctx.stroke();
      ctx.fillStyle = '#3b2404';
      ctx.font = '800 21px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('★', cx + r * 0.72, cy - r * 0.70);
    }

    ctx.restore();
  }

  function getTopPerformers(inn) {
    if (!inn) return { batters: [], bowlers: [] };
    const batters = [...(inn.batters || [])]
      .filter((b) => (b.runs || 0) > 0 || (b.balls || 0) > 0)
      .sort((a, b) => (b.runs || 0) - (a.runs || 0) || (a.balls || 0) - (b.balls || 0))
      .slice(0, 2);
    const bowlers = [...(inn.bowlers || [])]
      .filter((bw) => (bw.legalBalls || 0) > 0 || (bw.wickets || 0) > 0)
      .sort((a, b) => (b.wickets || 0) - (a.wickets || 0) || (a.runs || 0) - (b.runs || 0))
      .slice(0, 2);
    return { batters, bowlers };
  }

  async function generateMatchPoster(opts) {
    // opts: { match, theme, lang, resultText, motm, motmPills, labels }
    const { match, theme = 'emerald', lang = 'bn', resultText = '', motm = null, motmPills = [], labels = {} } = opts;
    if (!match) return null;

    if (document.fonts && document.fonts.ready) {
      try {
        await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 900))]);
      } catch (_) {}
    }

    const W = 1080;
    const H = 1350;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const th = THEMES[theme] || THEMES.emerald;
    const FONT = '"Noto Sans Bengali", "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
    const FONT_NUM = '"Plus Jakarta Sans", "Noto Sans Bengali", system-ui, sans-serif';

    // 1. Rich Broadcast Stadium Background
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, th.bgTop);
    bgGrad.addColorStop(0.45, th.bgMid);
    bgGrad.addColorStop(1, th.bgBot);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Floodlight glows
    const g1 = ctx.createRadialGradient(W * 0.5, 90, 20, W * 0.5, 110, 620);
    g1.addColorStop(0, th.glowA);
    g1.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    const g2 = ctx.createRadialGradient(W * 0.14, H * 0.88, 20, W * 0.14, H * 0.88, 520);
    g2.addColorStop(0, th.glowB);
    g2.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);

    // Subtle geometric stadium field arcs (minimal & classy)
    ctx.save();
    ctx.strokeStyle = th.pitchLine;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(W / 2, 410, 460, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(W / 2, 410, 620, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Outer subtle gold hairline frame
    ctx.save();
    roundRect(ctx, 28, 28, W - 56, H - 56, 36);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.11)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // 2. Top Header Badge + Meta
    const isCompleted = match.status === 'completed';
    const badgeTxt = isCompleted
      ? (lang === 'bn' ? 'ম্যাচ ফলাফল' : 'MATCH RESULT')
      : (lang === 'bn' ? 'লাইভ ম্যাচ' : 'LIVE MATCH');

    ctx.save();
    ctx.font = `800 22px ${FONT}`;
    const bw = ctx.measureText(badgeTxt).width + 54;
    roundRect(ctx, (W - bw) / 2, 66, bw, 46, 23);
    ctx.fillStyle = th.accentSoft;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = th.accentBorder;
    ctx.stroke();

    ctx.fillStyle = th.accent;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(badgeTxt, W / 2, 90);
    ctx.restore();

    const dt = new Date(match.createdAt || Date.now());
    const dateStr = dt.toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    const oversTxt = lang === 'bn'
      ? `${match.overs} ওভার`
      : (match.overs === 1 ? '1 Over' : `${match.overs} Overs`);
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.font = `600 22px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${oversTxt}  •  ${dateStr}`, W / 2, 144);

    // 3. Determine Primary Innings Pair (regular innings 0 & 1, plus Super Over strip if played)
    const inn1 = match.innings[0] || null;
    const inn2 = match.innings[1] || null;
    const hasSuperOver = match.innings.length >= 4;
    const lastInnA = match.innings.length >= 2 ? match.innings[match.innings.length - 2] : null;
    const lastInnB = match.innings.length >= 2 ? match.innings[match.innings.length - 1] : null;
    let winnerIdx = null;
    if (isCompleted && lastInnA && lastInnB) {
      if (lastInnB.runs > lastInnA.runs) winnerIdx = lastInnB.battingTeamIdx;
      else if (lastInnA.runs > lastInnB.runs) winnerIdx = lastInnA.battingTeamIdx;
    }

    const leftTeamIdx = inn1 ? inn1.battingTeamIdx : 0;
    const rightTeamIdx = inn2 ? inn2.battingTeamIdx : (1 - leftTeamIdx);
    const leftTeamName = match.teams[leftTeamIdx] || 'Team A';
    const rightTeamName = match.teams[rightTeamIdx] || 'Team B';

    // 4. Head-to-Head Hero Card
    const heroX = 62;
    const heroY = 186;
    const heroW = W - 124;
    const heroH = hasSuperOver ? 378 : 344;

    ctx.save();
    roundRect(ctx, heroX, heroY, heroW, heroH, 32);
    ctx.fillStyle = th.panel;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = th.panelBorder;
    ctx.stroke();
    ctx.restore();

    const leftCX = heroX + 225;
    const rightCX = heroX + heroW - 225;
    const crestY = heroY + 102;

    drawTeamCrest(ctx, leftCX, crestY, 68, leftTeamName, th.crestA, winnerIdx === leftTeamIdx, th.accent);
    drawTeamCrest(ctx, rightCX, crestY, 68, rightTeamName, th.crestB, winnerIdx === rightTeamIdx, th.accent);

    // Center VS badge
    ctx.save();
    ctx.beginPath();
    ctx.arc(W / 2, crestY, 34, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = th.accentBorder;
    ctx.stroke();
    ctx.fillStyle = th.accent;
    ctx.font = `800 22px ${FONT_NUM}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('VS', W / 2, crestY + 1);
    ctx.restore();

    // Team Names
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 32px ${FONT}`;
    ctx.fillText(fitText(ctx, leftTeamName, 340), leftCX, heroY + 206);
    ctx.fillText(fitText(ctx, rightTeamName, 340), rightCX, heroY + 206);

    // Big Scores
    ctx.font = `800 58px ${FONT_NUM}`;
    const leftScore = inn1 ? `${inn1.runs}/${inn1.wickets}` : '—';
    const rightScore = inn2 ? `${inn2.runs}/${inn2.wickets}` : '—';
    ctx.fillStyle = winnerIdx === leftTeamIdx ? '#fde047' : '#ffffff';
    ctx.fillText(leftScore, leftCX, heroY + 264);
    ctx.fillStyle = winnerIdx === rightTeamIdx ? '#fde047' : '#ffffff';
    ctx.fillText(rightScore, rightCX, heroY + 264);

    // Overs subtext
    ctx.font = `600 22px ${FONT_NUM}`;
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    const leftOv = inn1 ? `(${formatOvers(inn1.legalBalls)} ov)` : '';
    const rightOv = inn2 ? `(${formatOvers(inn2.legalBalls)} ov)` : (lang === 'bn' ? '(ব্যাট বাকি)' : '(Yet to bat)');
    ctx.fillText(leftOv, leftCX, heroY + 308);
    ctx.fillText(rightOv, rightCX, heroY + 308);

    // Optional Super Over strip
    if (hasSuperOver && lastInnA && lastInnB) {
      const soTxt = `SUPER OVER:  ${match.teams[lastInnA.battingTeamIdx]} ${lastInnA.runs}/${lastInnA.wickets} (${formatOvers(lastInnA.legalBalls)})  •  ${match.teams[lastInnB.battingTeamIdx]} ${lastInnB.runs}/${lastInnB.wickets} (${formatOvers(lastInnB.legalBalls)})`;
      ctx.save();
      roundRect(ctx, heroX + 42, heroY + 332, heroW - 84, 34, 17);
      ctx.fillStyle = 'rgba(250, 204, 21, 0.16)';
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.font = `700 17px ${FONT}`;
      ctx.fillText(fitText(ctx, soTxt, heroW - 110), W / 2, heroY + 350);
      ctx.restore();
    }

    // 5. Result Ribbon
    const resY = heroY + heroH + 26;
    const resH = 66;
    const displayResult = resultText || (inn2 && inn1 && !isCompleted
      ? `${match.teams[inn2.battingTeamIdx]} • ${lang === 'bn' ? 'টার্গেট' : 'Target'} ${inn1.runs + 1}`
      : (lang === 'bn' ? 'ম্যাচ চলমান...' : 'Match in progress...'));

    ctx.save();
    roundRect(ctx, 62, resY, W - 124, resH, 33);
    const resGrad = ctx.createLinearGradient(62, resY, W - 62, resY);
    resGrad.addColorStop(0, '#c89219');
    resGrad.addColorStop(0.5, '#facc15');
    resGrad.addColorStop(1, '#c89219');
    ctx.fillStyle = resGrad;
    ctx.fill();
    ctx.shadowColor = 'rgba(250, 204, 21, 0.30)';
    ctx.shadowBlur = 24;
    ctx.fillStyle = '#2d1a03';
    ctx.font = `800 30px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(fitText(ctx, displayResult, W - 180), W / 2, resY + resH / 2 + 1);
    ctx.restore();

    // 6. Top Performers Two-Column Grid (Both Teams)
    const perfY = resY + resH + 30;
    const perfH = motm ? 276 : 470;
    const gap = 24;
    const colW = (W - 124 - gap) / 2;

    const drawInningsPanel = (x, inn, teamName, panelColors) => {
      ctx.save();
      roundRect(ctx, x, perfY, colW, perfH, 26);
      ctx.fillStyle = th.panel;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = th.panelBorder;
      ctx.stroke();

      // Panel header strip
      roundRect(ctx, x + 2, perfY + 2, colW - 4, 54, 24);
      const hGrad = ctx.createLinearGradient(x, perfY, x + colW, perfY);
      hGrad.addColorStop(0, panelColors[0]);
      hGrad.addColorStop(1, panelColors[1]);
      ctx.fillStyle = hGrad;
      ctx.globalAlpha = 0.85;
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.fillStyle = '#ffffff';
      ctx.font = `800 23px ${FONT}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(fitText(ctx, teamName, colW - 46), x + 22, perfY + 30);

      const { batters, bowlers } = getTopPerformers(inn);
      let cy = perfY + 86;

      // Top Batters label
      ctx.fillStyle = th.accent;
      ctx.font = `700 16px ${FONT}`;
      ctx.fillText(lang === 'bn' ? 'শীর্ষ ব্যাটিং' : 'TOP BATTERS', x + 22, cy);
      cy += 32;

      if (batters.length === 0) {
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.font = `600 20px ${FONT}`;
        ctx.fillText('—', x + 22, cy);
        cy += 38;
      } else {
        batters.forEach((b) => {
          const stat = `${b.runs}${b.isOut ? '' : '*'}(${b.balls})`;
          ctx.fillStyle = '#ffffff';
          ctx.font = `700 21px ${FONT}`;
          ctx.textAlign = 'left';
          ctx.fillText(fitText(ctx, b.name, colW - 155), x + 22, cy);
          ctx.fillStyle = '#fde68a';
          ctx.font = `800 21px ${FONT_NUM}`;
          ctx.textAlign = 'right';
          ctx.fillText(stat, x + colW - 22, cy);
          cy += 36;
        });
      }

      cy += 12;
      ctx.strokeStyle = 'rgba(255,255,255,0.10)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x + 22, cy - 18);
      ctx.lineTo(x + colW - 22, cy - 18);
      ctx.stroke();

      // Best Bowlers label
      ctx.textAlign = 'left';
      ctx.fillStyle = th.accent;
      ctx.font = `700 16px ${FONT}`;
      ctx.fillText(lang === 'bn' ? 'শীর্ষ বোলিং' : 'TOP BOWLERS', x + 22, cy);
      cy += 32;

      if (bowlers.length === 0) {
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.font = `600 20px ${FONT}`;
        ctx.fillText('—', x + 22, cy);
      } else {
        bowlers.forEach((bw) => {
          const stat = `${bw.wickets}/${bw.runs} (${formatOvers(bw.legalBalls)})`;
          ctx.fillStyle = '#ffffff';
          ctx.font = `700 20px ${FONT}`;
          ctx.textAlign = 'left';
          ctx.fillText(fitText(ctx, bw.name, colW - 180), x + 22, cy);
          ctx.fillStyle = '#93c5fd';
          ctx.font = `800 20px ${FONT_NUM}`;
          ctx.textAlign = 'right';
          ctx.fillText(stat, x + colW - 22, cy);
          cy += 34;
        });
      }
      ctx.restore();
    };

    drawInningsPanel(62, inn1, leftTeamName, th.crestA);
    drawInningsPanel(62 + colW + gap, inn2, rightTeamName, th.crestB);

    // 7. Golden Player of the Match Showcase Card
    if (motm && motm.player) {
      const p = motm.player;
      const my = perfY + perfH + 28;
      const mh = 232;

      ctx.save();
      roundRect(ctx, 62, my, W - 124, mh, 30);
      const mGrad = ctx.createLinearGradient(62, my, W - 62, my + mh);
      mGrad.addColorStop(0, '#472a05');
      mGrad.addColorStop(0.5, '#7c4a08');
      mGrad.addColorStop(1, '#3d2404');
      ctx.fillStyle = mGrad;
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.78)';
      ctx.stroke();

      // Soft highlight glow inside MOTM card
      const mg = ctx.createRadialGradient(W - 160, my + 40, 10, W - 160, my + 40, 320);
      mg.addColorStop(0, 'rgba(254, 240, 138, 0.25)');
      mg.addColorStop(1, 'rgba(254, 240, 138, 0)');
      ctx.fillStyle = mg;
      ctx.fill();

      // Trophy Emblem Box
      roundRect(ctx, 98, my + 56, 114, 114, 28);
      const tGrad = ctx.createLinearGradient(98, my + 56, 212, my + 170);
      tGrad.addColorStop(0, '#fde047');
      tGrad.addColorStop(1, '#ca8a04');
      ctx.fillStyle = tGrad;
      ctx.fill();
      ctx.font = '60px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🏆', 155, my + 116);

      // MOTM Text
      const tx = 240;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#fde047';
      ctx.font = `800 20px ${FONT}`;
      ctx.fillText(`★ ${labels.motmLabel || (lang === 'bn' ? 'ম্যান অফ দ্য ম্যাচ' : 'PLAYER OF THE MATCH')}`, tx, my + 62);

      ctx.fillStyle = '#ffffff';
      ctx.font = `800 44px ${FONT}`;
      ctx.fillText(fitText(ctx, p.name, W - tx - 220), tx, my + 112);

      ctx.fillStyle = 'rgba(254, 240, 138, 0.90)';
      ctx.font = `600 22px ${FONT}`;
      ctx.fillText(fitText(ctx, p.teamName, 440), tx, my + 152);

      // Impact badge on right
      roundRect(ctx, W - 224, my + 48, 126, 68, 18);
      ctx.fillStyle = 'rgba(0,0,0,0.32)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fde047';
      ctx.font = `800 26px ${FONT_NUM}`;
      ctx.fillText(String(p.finalScore), W - 161, my + 74);
      ctx.fillStyle = 'rgba(255,255,255,0.72)';
      ctx.font = `700 14px ${FONT}`;
      ctx.fillText(labels.motmImpact || (lang === 'bn' ? 'ইমপ্যাক্ট' : 'IMPACT'), W - 161, my + 100);

      // Stat Pills row
      let px = tx;
      const py = my + 188;
      ctx.textAlign = 'left';
      ctx.font = `700 19px ${FONT_NUM}`;
      (motmPills || []).slice(0, 3).forEach((pill) => {
        const cleanPill = String(pill).replace(/[🏏🎯🧤⚡]/g, '').trim();
        const pw = ctx.measureText(cleanPill).width + 30;
        if (px + pw > W - 90) return;
        roundRect(ctx, px, py - 18, pw, 36, 18);
        ctx.fillStyle = 'rgba(0,0,0,0.34)';
        ctx.fill();
        ctx.fillStyle = '#fff9e6';
        ctx.fillText(cleanPill, px + 15, py + 1);
        px += pw + 10;
      });
      ctx.restore();
    }

    // 8. Brand Footer (mathematically centered with zero overlap)
    const fy = H - 84;
    const brandName = lang === 'bn' ? 'ক্রিকেট স্কোরার' : 'Cricket Scorer';
    const subTag = '•  MATCH SUMMARY';
    const ballR = 18;
    const gap1 = 14;
    const gap2 = 16;

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = `800 24px ${FONT}`;
    const brandW = ctx.measureText(brandName).width;
    ctx.font = `600 18px ${FONT_NUM}`;
    const subW = ctx.measureText(subTag).width;
    const totalFooterW = ballR * 2 + gap1 + brandW + gap2 + subW;
    const startX = (W - totalFooterW) / 2;

    drawCricketBallIcon(ctx, startX + ballR, fy, ballR);
    ctx.fillStyle = 'rgba(255,255,255,0.90)';
    ctx.font = `800 24px ${FONT}`;
    ctx.fillText(brandName, startX + ballR * 2 + gap1, fy + 1);
    ctx.fillStyle = 'rgba(255,255,255,0.52)';
    ctx.font = `600 18px ${FONT_NUM}`;
    ctx.fillText(subTag, startX + ballR * 2 + gap1 + brandW + gap2, fy + 1);

    const slug = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const sA = slug(match.teams[0]);
    const sB = slug(match.teams[1]);
    const dateStamp = new Date(match.createdAt || Date.now()).toISOString().slice(0, 10);
    const filename = (sA && sB)
      ? `cricket-match-${sA}-vs-${sB}-${dateStamp}.png`
      : `cricket-match-${dateStamp}.png`;

    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        resolve({
          blob,
          dataUrl: canvas.toDataURL('image/png'),
          filename
        });
      }, 'image/png', 0.95);
    });
  }

  window.CricketPoster = {
    generateMatchPoster,
    THEMES: Object.keys(THEMES)
  };
})();
