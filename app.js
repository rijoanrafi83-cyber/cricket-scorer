(() => {
  'use strict';

  const STORAGE_KEY = 'cricket_scorer_state_v1';
  const HISTORY_KEY = 'cricket_scorer_history_v1';
  const PREFS_KEY = 'cricket_scorer_prefs_v1';
  const MAX_UNDO = 40;

  // --- Localization ---
  const I18N = {
    bn: {
      appTitle: 'ক্রিকেট স্কোরার',
      setupBadge: 'লাইভ ক্রিকেট স্কোরবোর্ড',
      setupHeading: 'নতুন ম্যাচ শুরু করুন',
      setupDesc: 'টিম, ওভার ও খেলোয়াড় সংখ্যা দিয়ে সাথে সাথেই স্কোর গোনা শুরু করুন।',
      teamA: 'টিম ১ এর নাম',
      teamB: 'টিম ২ এর নাম',
      teamAPh: 'যেমন: টাইগার্স',
      teamBPh: 'যেমন: লায়ন্স',
      defaultTeamA: 'টিম এ',
      defaultTeamB: 'টিম বি',
      overs: 'মোট ওভার (প্রতি ইনিংস)',
      players: 'প্রতি দলে খেলোয়াড়',
      tossWinner: 'টস জিতেছে',
      tossDecision: 'সিদ্ধান্ত',
      bat: 'ব্যাট',
      bowl: 'বল',
      advanced: 'অতিরিক্ত নিয়ম ও ওপেনারদের নাম (ঐচ্ছিক)',
      openStriker: 'স্ট্রাইকার ব্যাটার',
      openNonStriker: 'নন-স্ট্রাইকার',
      openBowler: 'ওপেনিং বোলার',
      batterPrefix: 'ব্যাটার',
      bowlerPrefix: 'বোলার',
      wideRun: 'ওয়াইড রান',
      nbRun: 'নো-বল রান',
      freeHitRule: 'নো-বলে ফ্রি হিট চালু',
      lastManRule: 'লাস্ট ম্যান স্ট্যান্ডিং (একা ব্যাট)',
      reballExtras: 'ওয়াইড/নো-বলে অতিরিক্ত বল',
      startMatch: 'ম্যাচ শুরু করুন',
      resumeMatch: 'চলমান ম্যাচে ফিরে যান',
      recentMatches: 'আগের ম্যাচগুলো',
      viewAll: 'সব দেখুন',
      innings1: '১ম ইনিংস',
      innings2: '২য় ইনিংস',
      superOver: 'সুপার ওভার',
      wonTossBat: 'টস জিতে ব্যাট',
      wonTossBowl: 'টস জিতে বল',
      partnership: 'জুটি',
      extras: 'এক্সট্রা',
      projected: 'আনুমানিক',
      needToWin: (runs, balls, team) => `জয়ের জন্য ${team}-এর দরকার ${runs} রান (${balls} বলে)`,
      targetLabel: (t) => `টার্গেট ${t}`,
      batter: 'ব্যাটার',
      change: 'বদল',
      thisOver: 'এই ওভার',
      overWord: 'ওভার',
      runWord: 'রান',
      waitingFirstBall: 'প্রথম বলের অপেক্ষায়...',
      padWd: 'ওয়াইড',
      padNb: 'নো-বল',
      padB: 'বাই',
      padLb: 'লেগ বাই',
      padPlus: '৫/অন্য',
      padOut: 'উইকেট',
      padUndo: 'আনডু',
      padSwap: 'স্ট্রাইক',
      padRetire: 'রিটায়ার',
      scorecard: 'স্কোরকার্ড',
      share: 'শেয়ার',
      shareCopy: 'স্কোর শেয়ার / কপি',
      newMatch: 'নতুন ম্যাচ',
      endInnings: 'ইনিংস শেষ করুন',
      manhattan: 'ওভার প্রতি রান',
      wicketDot: '● উইকেট',
      historyHeading: 'ম্যাচের ইতিহাস',
      navLive: 'লাইভ',
      navScorecard: 'স্কোরকার্ড',
      navOvers: 'ওভার লগ',
      navHistory: 'ইতিহাস',
      notOut: 'নট আউট',
      retiredHurt: 'রিটায়ার্ড হার্ট',
      didNotBat: 'ব্যাট করেননি',
      total: 'মোট',
      fallOfWickets: 'উইকেট পতন',
      bowling: 'বোলিং',
      noOversYet: 'এখনো কোনো বল হয়নি।',
      noHistory: 'এখনো কোনো সংরক্ষিত ম্যাচ নেই।',
      wonByRuns: (t, r) => `🏆 ${t} জয়ী (${r} রানে)`,
      wonByWkts: (t, w) => `🏆 ${t} জয়ী (${w} উইকেটে)`,
      matchTied: 'ম্যাচ টাই হয়েছে!',
      inningsEnded: (t, r, w, o) => `${t}-এর ইনিংস শেষ: ${r}/${w} (${o} ওভার)`,
      startSecondInnings: '২য় ইনিংস শুরু করুন',
      startSuperOver: 'সুপার ওভার খেলুন',
      openingBowlerTitle: '২য় ইনিংসের ওপেনাররা',
      saveStart: 'শুরু করুন',
      nextBowlerTitle: 'পরবর্তী ওভারের বোলার',
      enterBowlerName: 'বোলারের নাম লিখুন',
      orPickPrev: 'অথবা আগের বোলার বেছে নিন:',
      confirm: 'নিশ্চিত করুন',
      cancel: 'বাতিল',
      wicketTitle: 'উইকেট!',
      freeHitWarn: '⚠️ এটি ফ্রি হিট বল! সাধারণত শুধু রান আউট হয়।',
      dismissalType: 'আউটের ধরন',
      whoOut: 'কে আউট হলেন?',
      fielderOpt: 'ফিল্ডার / উইকেটকিপারের নাম (ঐচ্ছিক)',
      runsCompleted: 'আউটের আগে নেওয়া রান',
      ballType: 'বলের ধরন',
      ballLegal: 'সাধারণ বল',
      ballWide: 'ওয়াইড',
      ballNoBall: 'নো-বল',
      newBatterName: 'নতুন ব্যাটারের নাম',
      lastManNotice: 'লাস্ট ম্যান স্ট্যান্ডিং: শেষ ব্যাটার একা ব্যাট করবেন।',
      inningsAllOutNotice: 'এই উইকেটেই ইনিংস শেষ হবে।',
      wideTitle: 'ওয়াইড বল (Wide)',
      wideHint: 'বেস ওয়াইড রানের সাথে অতিরিক্ত দৌড়ে নেওয়া রান বেছে নিন:',
      nbTitle: 'নো-বল (No Ball)',
      nbRunsKind: 'অতিরিক্ত রান কীভাবে হয়েছে?',
      nbOffBat: 'ব্যাট থেকে রান',
      nbBye: 'বাই / লেগ-বাই',
      byeTitle: 'বাই রান (Bye)',
      legByeTitle: 'লেগ-বাই রান (Leg Bye)',
      customRunTitle: 'কাস্টম রান যোগ করুন',
      editNameTitle: 'নাম পরিবর্তন করুন',
      retireTitle: 'ব্যাটার রিটায়ার / পরিবর্তন',
      retireType: 'কারণ',
      retireHurtOpt: 'রিটায়ার্ড হার্ট (আউট নয়)',
      retireOutOpt: 'রিটায়ার্ড আউট (উইকেট)',
      whichBatter: 'কোন ব্যাটার?',
      undoDone: 'আগের বল ফিরিয়ে আনা হয়েছে',
      nothingToUndo: 'আনডু করার মতো কিছু নেই',
      strikeSwapped: 'স্ট্রাইক বদলানো হয়েছে',
      copiedToast: 'স্কোর সামারি কপি করা হয়েছে!',
      menuTitle: 'ম্যাচ অপশন',
      menuEndInnings: 'চলমান ইনিংস ডিক্লেয়ার / শেষ করুন',
      menuSaveFinish: 'ম্যাচ শেষ ও সেভ করুন',
      menuEditTeams: 'টিম / ওভার সেটিংস পরিবর্তন',
      menuShare: 'স্কোর শেয়ার / কপি করুন',
      menuHaptic: 'হ্যাপটিক ভাইব্রেশন',
      menuSound: 'বাউন্ডারি / উইকেট সাউন্ড',
      menuNewMatch: 'নতুন ম্যাচ শুরু করুন',
      menuDiscard: 'চলমান ম্যাচ বাতিল করুন',
      confirmEndInnings: 'এই ইনিংস শেষ করতে চান?',
      confirmNewMatch: 'চলমান ম্যাচ বাদ দিয়ে নতুন ম্যাচ শুরু করবেন?',
      confirmDeleteHistory: 'এই ম্যাচটি ইতিহাস থেকে মুছে ফেলবেন?',
      yes: 'হ্যাঁ',
      no: 'না',
      delete: 'মুছুন',
      viewScore: 'স্কোর দেখুন',
      bowlerNoteSame: 'একই বোলার পরপর দুই ওভার বল করতে পারেন না (গলি ক্রিকেটে চাইলে নিতে পারেন)।',
      dismissals: {
        bowled: 'বোল্ড',
        caught: 'ক্যাচ',
        lbw: 'এলবিডব্লিউ',
        runout: 'রান আউট',
        stumped: 'স্টাম্পড',
        hitwicket: 'হিট উইকেট',
        other: 'অন্যান্য'
      },
      maiden: 'মেডেন',
      targetReached: 'টার্গেট পূরণ!'
    },
    en: {
      appTitle: 'Cricket Scorer',
      setupBadge: 'Live Cricket Scoreboard',
      setupHeading: 'Start New Match',
      setupDesc: 'Set teams, overs & players to start counting every run and wicket.',
      teamA: 'Team 1 Name',
      teamB: 'Team 2 Name',
      teamAPh: 'e.g. Tigers',
      teamBPh: 'e.g. Lions',
      defaultTeamA: 'Team A',
      defaultTeamB: 'Team B',
      overs: 'Total Overs (per innings)',
      players: 'Players per Side',
      tossWinner: 'Toss Winner',
      tossDecision: 'Decision',
      bat: 'Bat',
      bowl: 'Bowl',
      advanced: 'Extra rules & opener names (optional)',
      openStriker: 'Opening Striker',
      openNonStriker: 'Non-Striker',
      openBowler: 'Opening Bowler',
      batterPrefix: 'Batter',
      bowlerPrefix: 'Bowler',
      wideRun: 'Wide Runs',
      nbRun: 'No-Ball Runs',
      freeHitRule: 'Free Hit on No-Ball',
      lastManRule: 'Last Man Standing (bat solo)',
      reballExtras: 'Extra ball on Wide/No-Ball',
      startMatch: 'Start Match',
      resumeMatch: 'Resume Live Match',
      recentMatches: 'Recent Matches',
      viewAll: 'View All',
      innings1: '1st Inn',
      innings2: '2nd Inn',
      superOver: 'Super Over',
      wonTossBat: 'won toss, chose bat',
      wonTossBowl: 'won toss, chose bowl',
      partnership: 'Pship',
      extras: 'Extras',
      projected: 'Proj',
      needToWin: (runs, balls, team) => `${team} need ${runs} runs in ${balls} balls`,
      targetLabel: (t) => `Target ${t}`,
      batter: 'Batter',
      change: 'Swap',
      thisOver: 'This Over',
      overWord: 'Over',
      runWord: 'runs',
      waitingFirstBall: 'Waiting for first ball...',
      padWd: 'Wide',
      padNb: 'No Ball',
      padB: 'Bye',
      padLb: 'Leg Bye',
      padPlus: '5/More',
      padOut: 'Wicket',
      padUndo: 'Undo',
      padSwap: 'Strike',
      padRetire: 'Retire',
      scorecard: 'Scorecard',
      share: 'Share',
      shareCopy: 'Share / Copy Score',
      newMatch: 'New Match',
      endInnings: 'End Innings',
      manhattan: 'Runs Per Over',
      wicketDot: '● Wicket',
      historyHeading: 'Match History',
      navLive: 'Live',
      navScorecard: 'Scorecard',
      navOvers: 'Overs',
      navHistory: 'History',
      notOut: 'not out',
      retiredHurt: 'retired hurt',
      didNotBat: 'Did not bat',
      total: 'Total',
      fallOfWickets: 'Fall of Wickets',
      bowling: 'Bowling',
      noOversYet: 'No balls bowled yet.',
      noHistory: 'No saved matches yet.',
      wonByRuns: (t, r) => `🏆 ${t} won by ${r} runs`,
      wonByWkts: (t, w) => `🏆 ${t} won by ${w} wickets`,
      matchTied: 'Match Tied!',
      inningsEnded: (t, r, w, o) => `${t} innings complete: ${r}/${w} (${o} ov)`,
      startSecondInnings: 'Start 2nd Innings',
      startSuperOver: 'Play Super Over',
      openingBowlerTitle: '2nd Innings Openers',
      saveStart: 'Start',
      nextBowlerTitle: 'Next Over Bowler',
      enterBowlerName: 'Enter bowler name',
      orPickPrev: 'Or pick a previous bowler:',
      confirm: 'Confirm',
      cancel: 'Cancel',
      wicketTitle: 'Wicket!',
      freeHitWarn: '⚠️ Free Hit delivery! Usually only Run Out applies.',
      dismissalType: 'Dismissal Type',
      whoOut: 'Who got out?',
      fielderOpt: 'Fielder / Keeper name (optional)',
      runsCompleted: 'Runs completed before out',
      ballType: 'Ball Type',
      ballLegal: 'Legal Ball',
      ballWide: 'Wide',
      ballNoBall: 'No-Ball',
      newBatterName: 'New Batter Name',
      lastManNotice: 'Last Man Standing: final batter bats alone.',
      inningsAllOutNotice: 'This wicket will end the innings.',
      wideTitle: 'Wide Ball',
      wideHint: 'Choose additional runs run on top of base wide:',
      nbTitle: 'No Ball',
      nbRunsKind: 'How were extra runs scored?',
      nbOffBat: 'Off the bat',
      nbBye: 'Bye / Leg-Bye',
      byeTitle: 'Bye Runs',
      legByeTitle: 'Leg-Bye Runs',
      customRunTitle: 'Add Custom Runs',
      editNameTitle: 'Edit Name',
      retireTitle: 'Retire / Change Batter',
      retireType: 'Reason',
      retireHurtOpt: 'Retired Hurt (not out)',
      retireOutOpt: 'Retired Out (wicket)',
      whichBatter: 'Which batter?',
      undoDone: 'Last ball undone',
      nothingToUndo: 'Nothing to undo',
      strikeSwapped: 'Strike swapped',
      copiedToast: 'Score summary copied!',
      menuTitle: 'Match Options',
      menuEndInnings: 'Declare / End current innings',
      menuSaveFinish: 'Finish & Save Match',
      menuEditTeams: 'Edit Team / Overs Settings',
      menuShare: 'Share / Copy Score',
      menuHaptic: 'Haptic Vibration',
      menuSound: 'Boundary / Wicket Sounds',
      menuNewMatch: 'Start New Match',
      menuDiscard: 'Discard Current Match',
      confirmEndInnings: 'End the current innings now?',
      confirmNewMatch: 'Leave current match and start a new one?',
      confirmDeleteHistory: 'Delete this match from history?',
      yes: 'Yes',
      no: 'No',
      delete: 'Delete',
      viewScore: 'View',
      bowlerNoteSame: 'Note: same bowler bowled the previous over.',
      dismissals: {
        bowled: 'Bowled',
        caught: 'Caught',
        lbw: 'LBW',
        runout: 'Run Out',
        stumped: 'Stumped',
        hitwicket: 'Hit Wicket',
        other: 'Other'
      },
      maiden: 'Maiden',
      targetReached: 'Target chased!'
    }
  };

  // --- App State ---
  let prefs = {
    lang: 'bn',
    theme: 'light',
    haptic: true,
    sound: false
  };

  let state = {
    match: null,
    undoStack: [],
    activeTab: 'live', // 'setup' | 'live' | 'scorecard' | 'overs' | 'history'
    scorecardInningsIdx: 0,
    oversInningsIdx: 0,
    viewingHistoryMatch: null
  };

  let historyList = [];
  let toastTimer = null;
  let audioCtx = null;

  // --- Helpers ---
  const $ = (id) => document.getElementById(id);
  const t = () => I18N[prefs.lang] || I18N.bn;
  const uid = () => 'p' + Math.random().toString(36).slice(2, 9);

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function formatOvers(legalBalls) {
    const o = Math.floor(legalBalls / 6);
    const b = legalBalls % 6;
    return `${o}.${b}`;
  }

  function calcRate(runs, legalBalls) {
    if (!legalBalls) return '0.00';
    return ((runs * 6) / legalBalls).toFixed(2);
  }

  function calcSR(runs, balls) {
    if (!balls) return '0.0';
    return ((runs * 100) / balls).toFixed(1);
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2200);
  }

  function feedback(kind = 'tap') {
    if (prefs.haptic && navigator.vibrate) {
      if (kind === 'wicket') navigator.vibrate([45, 30, 70]);
      else if (kind === 'boundary') navigator.vibrate([25, 25, 35]);
      else navigator.vibrate(14);
    }
    if (prefs.sound) {
      playTone(kind);
    }
  }

  function playTone(kind) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const notes = kind === 'six' ? [523, 659, 784]
        : kind === 'four' ? [523, 659]
        : kind === 'wicket' ? [300, 200]
        : [440];
      notes.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = kind === 'wicket' ? 'sawtooth' : 'triangle';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.14);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.15);
      });
    } catch (_) {
      // Audio optional
    }
  }

  // --- Persistence ---
  function loadStorage() {
    try {
      const savedPrefs = JSON.parse(localStorage.getItem(PREFS_KEY) || 'null');
      if (savedPrefs) prefs = { ...prefs, ...savedPrefs };
    } catch (_) {}
    try {
      historyList = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]') || [];
    } catch (_) { historyList = []; }
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (saved && saved.match) {
        state.match = saved.match;
        state.undoStack = Array.isArray(saved.undoStack) ? saved.undoStack : [];
        state.scorecardInningsIdx = state.match.currentInningsIdx || 0;
        state.oversInningsIdx = state.match.currentInningsIdx || 0;
        state.activeTab = 'live';
      } else {
        state.activeTab = 'setup';
      }
    } catch (_) {
      state.activeTab = 'setup';
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        match: state.match,
        undoStack: state.undoStack.slice(-20)
      }));
    } catch (_) {}
  }

  function savePrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch (_) {}
  }

  function saveHistory() {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(historyList.slice(0, 60)));
    } catch (_) {}
  }

  function pushUndo() {
    if (!state.match) return;
    state.undoStack.push(deepClone(state.match));
    if (state.undoStack.length > MAX_UNDO) {
      state.undoStack.shift();
    }
  }

  // --- Cricket Model Builders ---
  function createBatter(name) {
    return {
      id: uid(),
      name: name.trim(),
      runs: 0,
      balls: 0,
      fours: 0,
      sixes: 0,
      isOut: false,
      retiredHurt: false,
      dismissalText: ''
    };
  }

  function createBowler(name) {
    return {
      id: uid(),
      name: name.trim(),
      legalBalls: 0,
      maidens: 0,
      runs: 0,
      wickets: 0,
      wides: 0,
      noBalls: 0
    };
  }

  function createInnings(battingTeamIdx, bowlingTeamIdx, maxOvers, strikerName, nonStrikerName, bowlerName, target = null, isSuperOver = false) {
    const b1 = createBatter(strikerName || `${t().batterPrefix} 1`);
    const b2 = createBatter(nonStrikerName || `${t().batterPrefix} 2`);
    const bw = createBowler(bowlerName || `${t().bowlerPrefix} 1`);
    return {
      battingTeamIdx,
      bowlingTeamIdx,
      maxOvers,
      target,
      isSuperOver,
      runs: 0,
      wickets: 0,
      legalBalls: 0,
      extras: { wd: 0, nb: 0, b: 0, lb: 0 },
      batters: [b1, b2],
      bowlers: [bw],
      strikerId: b1.id,
      nonStrikerId: b2.id,
      bowlerId: bw.id,
      lastOverBowlerId: null,
      partnership: { runs: 0, balls: 0 },
      freeHit: false,
      fow: [],
      overs: [], // array of { num, bowlerId, bowlerName, balls: [...], runs, bowlerRuns, wickets, maiden }
      currentOver: { num: 1, bowlerId: bw.id, bowlerName: bw.name, balls: [], runs: 0, bowlerRuns: 0, wickets: 0, legalBalls: 0 },
      completed: false
    };
  }

  function getActiveMatchForView() {
    return state.viewingHistoryMatch || state.match;
  }

  function getCurrentInnings(match = state.match) {
    if (!match) return null;
    return match.innings[match.currentInningsIdx];
  }

  function findBatter(inn, id) {
    return inn.batters.find((b) => b.id === id) || null;
  }

  function findBowler(inn, id) {
    return inn.bowlers.find((b) => b.id === id) || null;
  }

  function getMaxWickets(match, inn) {
    if (inn.isSuperOver) return 2;
    return match.rules.lastManStanding ? match.playersPerSide : match.playersPerSide - 1;
  }

  function swapStrike(inn) {
    if (!inn.nonStrikerId) return; // Last man standing
    const tmp = inn.strikerId;
    inn.strikerId = inn.nonStrikerId;
    inn.nonStrikerId = tmp;
  }

  // --- Match Actions ---
  function startNewMatchFromForm(e) {
    e.preventDefault();
    const teamA = $('input-team-a').value.trim() || t().defaultTeamA;
    const teamB = $('input-team-b').value.trim() || t().defaultTeamB;
    const overs = Math.max(1, Math.min(100, parseInt($('input-overs').value, 10) || 6));
    const players = Math.max(2, Math.min(15, parseInt($('input-players').value, 10) || 11));
    const tossWinnerIdx = Number(document.querySelector('#toss-winner-seg .seg.active')?.dataset.val || 0);
    const tossDecision = document.querySelector('#toss-decision-seg .seg.active')?.dataset.val || 'bat';
    const batFirstIdx = tossDecision === 'bat' ? tossWinnerIdx : (1 - tossWinnerIdx);
    const bowlFirstIdx = 1 - batFirstIdx;

    const rules = {
      wideRuns: Math.max(0, parseInt($('input-wide-run').value, 10) || 0),
      noBallRuns: Math.max(0, parseInt($('input-nb-run').value, 10) || 0),
      freeHit: $('chk-free-hit').checked,
      lastManStanding: $('chk-last-man').checked,
      reballExtras: $('chk-reball-extras').checked
    };

    const sName = $('input-striker').value.trim() || `${t().batterPrefix} 1`;
    const nsName = $('input-non-striker').value.trim() || `${t().batterPrefix} 2`;
    const bwName = $('input-bowler').value.trim() || `${t().bowlerPrefix} 1`;

    state.match = {
      id: 'm' + Date.now(),
      createdAt: new Date().toISOString(),
      teams: [teamA, teamB],
      overs,
      playersPerSide: players,
      tossWinnerIdx,
      tossDecision,
      rules,
      innings: [createInnings(batFirstIdx, bowlFirstIdx, overs, sName, nsName, bwName, null, false)],
      currentInningsIdx: 0,
      status: 'live', // 'live' | 'break' | 'completed'
      resultText: '',
      savedToHistory: false
    };
    state.undoStack = [];
    state.viewingHistoryMatch = null;
    state.scorecardInningsIdx = 0;
    state.oversInningsIdx = 0;
    state.activeTab = 'live';
    saveState();
    render();
    feedback('boundary');
  }

  function recordDelivery(opts) {
    // opts: { type: 'normal'|'wide'|'noball'|'bye'|'legbye', batRuns: 0, extraRuns: 0, nbKind: 'bat'|'bye', wicket: null|{...} }
    const match = state.match;
    if (!match || match.status !== 'live') return;
    const inn = getCurrentInnings(match);
    if (!inn || inn.completed) return;

    pushUndo();

    const striker = findBatter(inn, inn.strikerId);
    const bowler = findBowler(inn, inn.bowlerId);
    const type = opts.type || 'normal';
    const batRuns = opts.batRuns || 0;
    const extraRuns = opts.extraRuns || 0;
    const wicket = opts.wicket || null;
    const rules = match.rules;

    let totalBallRuns = 0;
    let bowlerChargedRuns = 0;
    let isLegal = true;
    let countBatterBall = true;
    let label = '';
    let cssClass = 'ball-dot-r';
    let rotationRuns = 0;

    if (type === 'normal') {
      totalBallRuns = batRuns;
      bowlerChargedRuns = batRuns;
      striker.runs += batRuns;
      if (batRuns === 4 && !wicket) striker.fours += 1;
      if (batRuns === 6 && !wicket) striker.sixes += 1;
      rotationRuns = batRuns;
      label = String(batRuns);
      cssClass = batRuns === 0 ? 'ball-dot-r' : batRuns === 4 ? 'ball-four' : batRuns === 6 ? 'ball-six' : 'ball-run';
      inn.freeHit = false;
    } else if (type === 'wide') {
      const wdTotal = rules.wideRuns + extraRuns;
      totalBallRuns = wdTotal;
      bowlerChargedRuns = wdTotal;
      inn.extras.wd += wdTotal;
      bowler.wides += 1;
      isLegal = !rules.reballExtras;
      countBatterBall = false;
      rotationRuns = extraRuns;
      label = extraRuns > 0 ? `${extraRuns}WD` : 'WD';
      cssClass = 'ball-extra';
    } else if (type === 'noball') {
      const nbBase = rules.noBallRuns;
      totalBallRuns = nbBase + batRuns + extraRuns;
      if (opts.nbKind === 'bye') {
        bowlerChargedRuns = nbBase;
        inn.extras.nb += nbBase;
        inn.extras.b += extraRuns;
        rotationRuns = extraRuns;
        label = extraRuns > 0 ? `${extraRuns}NB` : 'NB';
      } else {
        bowlerChargedRuns = nbBase + batRuns;
        inn.extras.nb += nbBase;
        striker.runs += batRuns;
        if (batRuns === 4) striker.fours += 1;
        if (batRuns === 6) striker.sixes += 1;
        rotationRuns = batRuns;
        label = batRuns > 0 ? `${batRuns}NB` : 'NB';
      }
      bowler.noBalls += 1;
      isLegal = !rules.reballExtras;
      countBatterBall = true;
      cssClass = 'ball-extra';
      if (rules.freeHit) inn.freeHit = true;
    } else if (type === 'bye') {
      totalBallRuns = extraRuns;
      bowlerChargedRuns = 0;
      inn.extras.b += extraRuns;
      rotationRuns = extraRuns;
      label = `${extraRuns}B`;
      cssClass = 'ball-extra';
      inn.freeHit = false;
    } else if (type === 'legbye') {
      totalBallRuns = extraRuns;
      bowlerChargedRuns = 0;
      inn.extras.lb += extraRuns;
      rotationRuns = extraRuns;
      label = `${extraRuns}LB`;
      cssClass = 'ball-extra';
      inn.freeHit = false;
    }

    // Apply stats
    inn.runs += totalBallRuns;
    bowler.runs += bowlerChargedRuns;
    if (countBatterBall) striker.balls += 1;
    if (isLegal) {
      inn.legalBalls += 1;
      bowler.legalBalls += 1;
      inn.partnership.balls += 1;
    }
    inn.partnership.runs += totalBallRuns;

    // Handle current over tracking
    if (inn.currentOver.bowlerId !== bowler.id) {
      inn.currentOver.bowlerId = bowler.id;
      inn.currentOver.bowlerName = bowler.name;
    }
    inn.currentOver.runs += totalBallRuns;
    inn.currentOver.bowlerRuns += bowlerChargedRuns;
    if (isLegal) inn.currentOver.legalBalls += 1;

    // Wicket handling
    let inningsOver = false;
    let promptNextBowler = false;

    if (wicket) {
      inn.wickets += 1;
      inn.currentOver.wickets += 1;
      const outBatter = findBatter(inn, wicket.outBatterId) || striker;
      outBatter.isOut = true;
      outBatter.retiredHurt = false;
      outBatter.dismissalText = formatDismissal(wicket, bowler.name);
      if (wicket.kind !== 'runout' && wicket.kind !== 'other') {
        bowler.wickets += 1;
      }
      inn.fow.push({
        wicketNum: inn.wickets,
        runs: inn.runs,
        over: formatOvers(inn.legalBalls),
        batterName: outBatter.name
      });
      inn.partnership = { runs: 0, balls: 0 };

      if (type === 'wide') label = extraRuns > 0 ? `W+${extraRuns}WD` : 'W+WD';
      else if (type === 'noball') label = batRuns > 0 ? `W+${batRuns}NB` : 'W+NB';
      else if (totalBallRuns > 0) label = `W+${totalBallRuns}`;
      else label = 'W';
      cssClass = 'ball-wicket';

      const maxWkts = getMaxWickets(match, inn);
      if (inn.wickets >= maxWkts) {
        inningsOver = true;
      } else if (match.rules.lastManStanding && inn.wickets === match.playersPerSide - 1 && !inn.isSuperOver) {
        // Last batter bats solo
        const survivorId = outBatter.id === inn.strikerId ? inn.nonStrikerId : inn.strikerId;
        inn.strikerId = survivorId;
        inn.nonStrikerId = null;
      } else {
        const nextBat = createBatter(wicket.newBatterName || `${t().batterPrefix} ${inn.batters.length + 1}`);
        inn.batters.push(nextBat);
        if (outBatter.id === inn.strikerId) {
          inn.strikerId = nextBat.id;
        } else {
          inn.nonStrikerId = nextBat.id;
        }
        // If runs crossed were odd on a runout, swap strike AFTER placing new batter
        if (rotationRuns % 2 === 1) {
          swapStrike(inn);
        }
      }
      feedback('wicket');
    } else {
      if (rotationRuns % 2 === 1) {
        swapStrike(inn);
      }
      if (batRuns === 6) feedback('six');
      else if (batRuns === 4) feedback('four');
      else feedback('tap');
    }

    // Push ball bubble to current over
    inn.currentOver.balls.push({
      label,
      cssClass,
      type,
      runs: totalBallRuns,
      wicket: Boolean(wicket)
    });

    // Check target chase in 2nd innings / super over chase
    if (inn.target !== null && inn.runs >= inn.target) {
      inningsOver = true;
    }

    // Check end of over
    const overComplete = isLegal && inn.currentOver.legalBalls >= 6;
    if (overComplete) {
      const isMaiden = inn.currentOver.bowlerRuns === 0;
      if (isMaiden) bowler.maidens += 1;
      inn.overs.push({
        num: inn.currentOver.num,
        bowlerId: inn.currentOver.bowlerId,
        bowlerName: inn.currentOver.bowlerName,
        balls: inn.currentOver.balls,
        runs: inn.currentOver.runs,
        bowlerRuns: inn.currentOver.bowlerRuns,
        wickets: inn.currentOver.wickets,
        maiden: isMaiden
      });
      inn.lastOverBowlerId = bowler.id;
      inn.currentOver = {
        num: inn.currentOver.num + 1,
        bowlerId: bowler.id,
        bowlerName: bowler.name,
        balls: [],
        runs: 0,
        bowlerRuns: 0,
        wickets: 0,
        legalBalls: 0
      };

      if (inn.legalBalls >= inn.maxOvers * 6) {
        inningsOver = true;
      } else if (!inningsOver) {
        swapStrike(inn);
        promptNextBowler = true;
      }
    }

    if (inningsOver) {
      completeCurrentInnings();
    } else {
      saveState();
      render();
      if (promptNextBowler) {
        setTimeout(() => openBowlerModal(true), 180);
      }
    }
  }

  function formatDismissal(wicket, bowlerName) {
    const d = t().dismissals;
    const f = (wicket.fielder || '').trim();
    switch (wicket.kind) {
      case 'bowled': return `${d.bowled} ${bowlerName}`;
      case 'caught': return f ? `c ${f} b ${bowlerName}` : `c & b ${bowlerName}`;
      case 'lbw': return `${d.lbw} ${bowlerName}`;
      case 'stumped': return f ? `st ${f} b ${bowlerName}` : `${d.stumped} ${bowlerName}`;
      case 'runout': return f ? `${d.runout} (${f})` : d.runout;
      case 'hitwicket': return `${d.hitwicket} ${bowlerName}`;
      default: return f ? `${d.other} (${f})` : d.other;
    }
  }

  function completeCurrentInnings() {
    const match = state.match;
    const inn = getCurrentInnings(match);
    inn.completed = true;

    // Flush partial current over into overs list if it has balls
    if (inn.currentOver && inn.currentOver.balls.length > 0) {
      inn.overs.push({
        num: inn.currentOver.num,
        bowlerId: inn.currentOver.bowlerId,
        bowlerName: inn.currentOver.bowlerName,
        balls: inn.currentOver.balls,
        runs: inn.currentOver.runs,
        bowlerRuns: inn.currentOver.bowlerRuns,
        wickets: inn.currentOver.wickets,
        maiden: false
      });
      inn.currentOver = { num: inn.currentOver.num + 1, bowlerId: inn.bowlerId, bowlerName: '', balls: [], runs: 0, bowlerRuns: 0, wickets: 0, legalBalls: 0 };
    }

    const isSecondInningsOfPair = match.currentInningsIdx % 2 === 1;

    if (!isSecondInningsOfPair) {
      match.status = 'break';
      saveState();
      render();
      openInningsBreakModal();
    } else {
      // Match or Super Over finished
      const innA = match.innings[match.currentInningsIdx - 1];
      const innB = inn;
      const teamA = match.teams[innA.battingTeamIdx];
      const teamB = match.teams[innB.battingTeamIdx];
      const maxWktsB = getMaxWickets(match, innB);

      if (innB.runs > innA.runs) {
        const wLeft = Math.max(1, maxWktsB - innB.wickets);
        match.resultText = t().wonByWkts(teamB, wLeft);
      } else if (innA.runs > innB.runs) {
        match.resultText = t().wonByRuns(teamA, innA.runs - innB.runs);
      } else {
        match.resultText = t().matchTied;
      }
      match.status = 'completed';
      archiveMatchIfNeeded(match);
      saveState();
      render();
    }
  }

  function archiveMatchIfNeeded(match) {
    if (!match || match.savedToHistory) return;
    match.savedToHistory = true;
    const copy = deepClone(match);
    historyList = historyList.filter((m) => m.id !== copy.id);
    historyList.unshift(copy);
    saveHistory();
  }

  function undoLastAction() {
    if (!state.undoStack.length) {
      showToast(t().nothingToUndo);
      return;
    }
    state.match = state.undoStack.pop();
    state.scorecardInningsIdx = state.match.currentInningsIdx;
    state.oversInningsIdx = state.match.currentInningsIdx;
    saveState();
    render();
    feedback('tap');
    showToast(t().undoDone);
  }

  function buildShareSummary(match) {
    if (!match) return '';
    const lines = [];
    lines.push(`🏏 ${match.teams[0]} vs ${match.teams[1]} (${match.overs} ov)`);
    match.innings.forEach((inn, idx) => {
      const tag = inn.isSuperOver ? 'Super Over' : (idx === 0 ? '1st Inn' : '2nd Inn');
      lines.push(`\n${tag} — ${match.teams[inn.battingTeamIdx]}: ${inn.runs}/${inn.wickets} (${formatOvers(inn.legalBalls)} ov)`);
      const topBat = [...inn.batters].sort((a, b) => b.runs - a.runs).slice(0, 3);
      topBat.forEach((b) => {
        if (b.balls > 0 || b.runs > 0) {
          lines.push(`  • ${b.name}${b.isOut ? '' : '*'} ${b.runs}(${b.balls}) [${b.fours}×4, ${b.sixes}×6]`);
        }
      });
      const topBowl = [...inn.bowlers].sort((a, b) => b.wickets - a.wickets || a.runs - b.runs).slice(0, 2);
      if (topBowl.some((bw) => bw.legalBalls > 0 || bw.wickets > 0)) {
        lines.push('  Bowling:');
        topBowl.forEach((bw) => {
          if (bw.legalBalls > 0 || bw.wickets > 0) {
            lines.push(`  • ${bw.name}: ${formatOvers(bw.legalBalls)}-${bw.maidens}-${bw.runs}-${bw.wickets}`);
          }
        });
      }
    });
    if (match.resultText) lines.push(`\n${match.resultText}`);
    return lines.join('\n');
  }

  async function shareMatchSummary(match) {
    const text = buildShareSummary(match);
    if (!text) return;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${match.teams[0]} vs ${match.teams[1]}`, text });
        return;
      } catch (_) {}
    }
    try {
      await navigator.clipboard.writeText(text);
      showToast(t().copiedToast);
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(t().copiedToast);
    }
  }

  // --- Modals ---
  function openModal(title, htmlContent, onMount) {
    $('modal-title').textContent = title;
    const body = $('modal-body');
    body.innerHTML = htmlContent;
    $('modal-backdrop').classList.remove('hidden');
    if (onMount) onMount(body);
  }

  function closeModal() {
    $('modal-backdrop').classList.add('hidden');
    $('modal-body').innerHTML = '';
  }

  function openExtrasModal(kind) {
    const match = state.match;
    if (!match || match.status !== 'live') return;
    const str = t();
    if (kind === 'wide') {
      openModal(str.wideTitle, `
        <div class="over-log-meta">${str.wideHint}</div>
        <div class="option-grid">
          ${[0, 1, 2, 3, 4].map((r) => `<button type="button" class="opt-btn" data-val="${r}">WD${r > 0 ? ' + ' + r : ''} <br><small>(${match.rules.wideRuns + r})</small></button>`).join('')}
        </div>
      `, (body) => {
        body.querySelectorAll('.opt-btn').forEach((btn) => {
          btn.onclick = () => {
            const extraRuns = Number(btn.dataset.val);
            closeModal();
            recordDelivery({ type: 'wide', extraRuns });
          };
        });
      });
    } else if (kind === 'noball') {
      let nbKind = 'bat';
      openModal(str.nbTitle, `
        <div class="field">
          <label>${str.nbRunsKind}</label>
          <div class="seg-control" id="nb-kind-seg">
            <button type="button" class="seg active" data-kind="bat">${str.nbOffBat}</button>
            <button type="button" class="seg" data-kind="bye">${str.nbBye}</button>
          </div>
        </div>
        <div class="option-grid">
          ${[0, 1, 2, 3, 4, 6].map((r) => `<button type="button" class="opt-btn" data-val="${r}">NB${r > 0 ? ' + ' + r : ''} <br><small>(${match.rules.noBallRuns + r})</small></button>`).join('')}
        </div>
      `, (body) => {
        body.querySelectorAll('#nb-kind-seg .seg').forEach((seg) => {
          seg.onclick = () => {
            body.querySelectorAll('#nb-kind-seg .seg').forEach((s) => s.classList.remove('active'));
            seg.classList.add('active');
            nbKind = seg.dataset.kind;
          };
        });
        body.querySelectorAll('.opt-btn').forEach((btn) => {
          btn.onclick = () => {
            const r = Number(btn.dataset.val);
            closeModal();
            if (nbKind === 'bye') recordDelivery({ type: 'noball', nbKind: 'bye', extraRuns: r });
            else recordDelivery({ type: 'noball', nbKind: 'bat', batRuns: r });
          };
        });
      });
    } else if (kind === 'bye' || kind === 'legbye') {
      const title = kind === 'bye' ? str.byeTitle : str.legByeTitle;
      openModal(title, `
        <div class="option-grid">
          ${[1, 2, 3, 4, 5].map((r) => `<button type="button" class="opt-btn" data-val="${r}">${r} ${kind === 'bye' ? 'B' : 'LB'}</button>`).join('')}
        </div>
      `, (body) => {
        body.querySelectorAll('.opt-btn').forEach((btn) => {
          btn.onclick = () => {
            const extraRuns = Number(btn.dataset.val);
            closeModal();
            recordDelivery({ type: kind, extraRuns });
          };
        });
      });
    } else if (kind === 'custom') {
      openModal(str.customRunTitle, `
        <div class="option-grid">
          ${[5, 7, 8, 9, 10, 12].map((r) => `<button type="button" class="opt-btn" data-val="${r}">+${r}</button>`).join('')}
        </div>
        <div class="field">
          <input id="custom-run-input" type="number" min="0" max="36" value="5" inputmode="numeric" />
        </div>
        <button type="button" class="btn-primary" id="btn-custom-save">${str.confirm}</button>
      `, (body) => {
        body.querySelectorAll('.opt-btn').forEach((btn) => {
          btn.onclick = () => {
            const r = Number(btn.dataset.val);
            closeModal();
            recordDelivery({ type: 'normal', batRuns: r });
          };
        });
        body.querySelector('#btn-custom-save').onclick = () => {
          const r = Math.max(0, parseInt(body.querySelector('#custom-run-input').value, 10) || 0);
          closeModal();
          recordDelivery({ type: 'normal', batRuns: r });
        };
      });
    }
  }

  function openWicketModal() {
    const match = state.match;
    if (!match || match.status !== 'live') return;
    const inn = getCurrentInnings(match);
    const striker = findBatter(inn, inn.strikerId);
    const nonStriker = findBatter(inn, inn.nonStrikerId);
    const str = t();
    const d = str.dismissals;
    const isFreeHit = inn.freeHit;
    const willBeAllOut = inn.wickets + 1 >= getMaxWickets(match, inn);
    const willBeLastMan = match.rules.lastManStanding && !inn.isSuperOver && inn.wickets + 1 === match.playersPerSide - 1;

    let selectedKind = isFreeHit ? 'runout' : 'bowled';
    let selectedOutId = striker.id;
    let selectedBallType = 'normal';
    let selectedRuns = 0;

    const kinds = ['bowled', 'caught', 'runout', 'lbw', 'stumped', 'hitwicket', 'other'];

    openModal(str.wicketTitle, `
      ${isFreeHit ? `<div class="result-banner" style="padding:7px 10px;font-size:12.5px;margin:0">${str.freeHitWarn}</div>` : ''}
      <div class="field">
        <label>${str.dismissalType}</label>
        <div class="option-grid" id="wkt-kinds">
          ${kinds.map((k) => `<button type="button" class="opt-btn danger ${k === selectedKind ? 'selected' : ''}" data-kind="${k}">${d[k]}</button>`).join('')}
        </div>
      </div>
      ${nonStriker ? `
      <div class="field">
        <label>${str.whoOut}</label>
        <div class="option-grid-2" id="wkt-who">
          <button type="button" class="opt-btn selected" data-id="${striker.id}">★ ${escapeHtml(striker.name)}</button>
          <button type="button" class="opt-btn" data-id="${nonStriker.id}">${escapeHtml(nonStriker.name)}</button>
        </div>
      </div>` : ''}
      <div class="field">
        <label>${str.ballType}</label>
        <div class="seg-control" id="wkt-ball-type">
          <button type="button" class="seg active" data-bt="normal">${str.ballLegal}</button>
          <button type="button" class="seg" data-bt="wide">${str.ballWide}</button>
          <button type="button" class="seg" data-bt="noball">${str.ballNoBall}</button>
        </div>
      </div>
      <div class="field">
        <label>${str.runsCompleted}</label>
        <div class="chip-row" id="wkt-runs">
          ${[0, 1, 2, 3].map((r) => `<button type="button" class="chip ${r === 0 ? 'active' : ''}" data-r="${r}">${r}</button>`).join('')}
        </div>
      </div>
      <div class="field">
        <label>${str.fielderOpt}</label>
        <input id="wkt-fielder" type="text" placeholder="${str.fielderOpt}" maxlength="24" />
      </div>
      ${willBeAllOut
        ? `<div class="over-log-meta" style="color:var(--wicket);font-weight:700">${str.inningsAllOutNotice}</div>`
        : willBeLastMan
        ? `<div class="over-log-meta" style="color:var(--primary);font-weight:700">${str.lastManNotice}</div>`
        : `<div class="field">
            <label>${str.newBatterName}</label>
            <input id="wkt-new-batter" type="text" placeholder="${str.batterPrefix} ${inn.batters.length + 1}" maxlength="24" />
          </div>`}
      <button type="button" class="btn-danger" id="btn-wkt-confirm">${str.confirm} ${str.padOut}</button>
    `, (body) => {
      body.querySelectorAll('#wkt-kinds .opt-btn').forEach((b) => {
        b.onclick = () => {
          body.querySelectorAll('#wkt-kinds .opt-btn').forEach((x) => x.classList.remove('selected'));
          b.classList.add('selected');
          selectedKind = b.dataset.kind;
        };
      });
      body.querySelectorAll('#wkt-who .opt-btn').forEach((b) => {
        b.onclick = () => {
          body.querySelectorAll('#wkt-who .opt-btn').forEach((x) => x.classList.remove('selected'));
          b.classList.add('selected');
          selectedOutId = b.dataset.id;
        };
      });
      body.querySelectorAll('#wkt-ball-type .seg').forEach((s) => {
        s.onclick = () => {
          body.querySelectorAll('#wkt-ball-type .seg').forEach((x) => x.classList.remove('active'));
          s.classList.add('active');
          selectedBallType = s.dataset.bt;
        };
      });
      body.querySelectorAll('#wkt-runs .chip').forEach((c) => {
        c.onclick = () => {
          body.querySelectorAll('#wkt-runs .chip').forEach((x) => x.classList.remove('active'));
          c.classList.add('active');
          selectedRuns = Number(c.dataset.r);
        };
      });
      body.querySelector('#btn-wkt-confirm').onclick = () => {
        const fielder = body.querySelector('#wkt-fielder')?.value.trim() || '';
        const newBatterName = body.querySelector('#wkt-new-batter')?.value.trim() || `${str.batterPrefix} ${inn.batters.length + 1}`;
        closeModal();
        const opts = {
          type: selectedBallType,
          batRuns: selectedBallType === 'normal' || selectedBallType === 'noball' ? selectedRuns : 0,
          extraRuns: selectedBallType === 'wide' ? selectedRuns : 0,
          wicket: {
            kind: selectedKind,
            outBatterId: selectedOutId,
            fielder,
            newBatterName
          }
        };
        recordDelivery(opts);
      };
    });
  }

  function openBowlerModal(isNewOver = false) {
    const match = state.match;
    if (!match || match.status !== 'live') return;
    const inn = getCurrentInnings(match);
    const str = t();
    const prevBowlers = inn.bowlers.filter((b) => b.id !== inn.lastOverBowlerId || inn.bowlers.length === 1);
    const noteSame = isNewOver && inn.lastOverBowlerId ? `<div class="over-log-meta">${str.bowlerNoteSame}</div>` : '';

    openModal(isNewOver ? str.nextBowlerTitle : str.change + ' ' + str.bowling, `
      <div class="field">
        <label>${str.enterBowlerName}</label>
        <input id="bowler-name-input" type="text" placeholder="${str.bowlerPrefix} ${inn.bowlers.length + 1}" maxlength="24" />
      </div>
      ${prevBowlers.length ? `
        <div class="field">
          <label>${str.orPickPrev}</label>
          <div class="option-grid-2">
            ${inn.bowlers.map((bw) => `
              <button type="button" class="opt-btn" data-id="${bw.id}">
                ${escapeHtml(bw.name)}<br>
                <small style="font-weight:600;opacity:0.78">${formatOvers(bw.legalBalls)}-${bw.runs}-${bw.wickets}</small>
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}
      ${noteSame}
      <button type="button" class="btn-primary" id="btn-bowler-confirm">${str.confirm}</button>
    `, (body) => {
      body.querySelectorAll('.opt-btn').forEach((btn) => {
        btn.onclick = () => {
          const id = btn.dataset.id;
          const bw = findBowler(inn, id);
          if (bw) {
            inn.bowlerId = bw.id;
            inn.currentOver.bowlerId = bw.id;
            inn.currentOver.bowlerName = bw.name;
            saveState();
            render();
          }
          closeModal();
        };
      });
      body.querySelector('#btn-bowler-confirm').onclick = () => {
        const name = body.querySelector('#bowler-name-input').value.trim();
        if (!name) {
          closeModal();
          return;
        }
        const existing = inn.bowlers.find((b) => b.name.toLowerCase() === name.toLowerCase());
        if (existing) {
          inn.bowlerId = existing.id;
        } else {
          const nb = createBowler(name);
          inn.bowlers.push(nb);
          inn.bowlerId = nb.id;
        }
        inn.currentOver.bowlerId = inn.bowlerId;
        inn.currentOver.bowlerName = findBowler(inn, inn.bowlerId).name;
        saveState();
        render();
        closeModal();
      };
    });
  }

  function openEditNameModal(type, playerId) {
    const match = state.match;
    if (!match) return;
    const inn = getCurrentInnings(match);
    const entity = type === 'batter' ? findBatter(inn, playerId) : findBowler(inn, playerId);
    if (!entity) return;
    const str = t();
    openModal(str.editNameTitle, `
      <div class="field">
        <input id="edit-name-input" type="text" value="${escapeHtml(entity.name)}" maxlength="24" />
      </div>
      <button type="button" class="btn-primary" id="btn-name-save">${str.confirm}</button>
    `, (body) => {
      const inp = body.querySelector('#edit-name-input');
      setTimeout(() => { inp.focus(); inp.select(); }, 80);
      body.querySelector('#btn-name-save').onclick = () => {
        const val = inp.value.trim();
        if (val) {
          entity.name = val;
          if (type === 'bowler' && inn.currentOver.bowlerId === entity.id) {
            inn.currentOver.bowlerName = val;
          }
          inn.overs.forEach((ov) => {
            if (type === 'bowler' && ov.bowlerId === entity.id) ov.bowlerName = val;
          });
          saveState();
          render();
        }
        closeModal();
      };
    });
  }

  function openRetireModal() {
    const match = state.match;
    if (!match || match.status !== 'live') return;
    const inn = getCurrentInnings(match);
    const striker = findBatter(inn, inn.strikerId);
    const nonStriker = findBatter(inn, inn.nonStrikerId);
    const str = t();
    let chosenId = striker.id;
    let isOut = false;

    openModal(str.retireTitle, `
      <div class="field">
        <label>${str.whichBatter}</label>
        <div class="option-grid-2" id="ret-who">
          <button type="button" class="opt-btn selected" data-id="${striker.id}">★ ${escapeHtml(striker.name)}</button>
          ${nonStriker ? `<button type="button" class="opt-btn" data-id="${nonStriker.id}">${escapeHtml(nonStriker.name)}</button>` : ''}
        </div>
      </div>
      <div class="field">
        <label>${str.retireType}</label>
        <div class="seg-control" id="ret-kind">
          <button type="button" class="seg active" data-out="0">${str.retireHurtOpt}</button>
          <button type="button" class="seg" data-out="1">${str.retireOutOpt}</button>
        </div>
      </div>
      <div class="field">
        <label>${str.newBatterName}</label>
        <input id="ret-new-name" type="text" placeholder="${str.batterPrefix} ${inn.batters.length + 1}" maxlength="24" />
      </div>
      <button type="button" class="btn-primary" id="btn-ret-confirm">${str.confirm}</button>
    `, (body) => {
      body.querySelectorAll('#ret-who .opt-btn').forEach((b) => {
        b.onclick = () => {
          body.querySelectorAll('#ret-who .opt-btn').forEach((x) => x.classList.remove('selected'));
          b.classList.add('selected');
          chosenId = b.dataset.id;
        };
      });
      body.querySelectorAll('#ret-kind .seg').forEach((s) => {
        s.onclick = () => {
          body.querySelectorAll('#ret-kind .seg').forEach((x) => x.classList.remove('active'));
          s.classList.add('active');
          isOut = s.dataset.out === '1';
        };
      });
      body.querySelector('#btn-ret-confirm').onclick = () => {
        pushUndo();
        const bat = findBatter(inn, chosenId);
        const newName = body.querySelector('#ret-new-name').value.trim() || `${str.batterPrefix} ${inn.batters.length + 1}`;
        if (isOut) {
          bat.isOut = true;
          bat.dismissalText = str.retireOutOpt;
          inn.wickets += 1;
          inn.fow.push({ wicketNum: inn.wickets, runs: inn.runs, over: formatOvers(inn.legalBalls), batterName: bat.name });
        } else {
          bat.retiredHurt = true;
          bat.dismissalText = str.retiredHurt;
        }
        const nextBat = createBatter(newName);
        inn.batters.push(nextBat);
        if (chosenId === inn.strikerId) inn.strikerId = nextBat.id;
        else inn.nonStrikerId = nextBat.id;

        if (isOut && inn.wickets >= getMaxWickets(match, inn)) {
          completeCurrentInnings();
        } else {
          saveState();
          render();
        }
        closeModal();
      };
    });
  }

  function openInningsBreakModal() {
    const match = state.match;
    if (!match) return;
    const prev = match.innings[match.currentInningsIdx];
    const target = prev.runs + 1;
    const nextBatIdx = prev.bowlingTeamIdx;
    const nextBowlIdx = prev.battingTeamIdx;
    const str = t();

    openModal(str.openingBowlerTitle, `
      <div class="result-banner" style="margin:0">
        <div class="result-title" style="margin-bottom:2px">${str.inningsEnded(match.teams[prev.battingTeamIdx], prev.runs, prev.wickets, formatOvers(prev.legalBalls))}</div>
        <div style="font-size:13.5px;font-weight:700">${str.targetLabel(target)} (${prev.maxOvers} ${str.overWord})</div>
      </div>
      <div class="grid-2">
        <div class="field">
          <label>${str.openStriker}</label>
          <input id="inn2-striker" type="text" placeholder="${str.batterPrefix} 1" maxlength="24" />
        </div>
        <div class="field">
          <label>${str.openNonStriker}</label>
          <input id="inn2-nonstriker" type="text" placeholder="${str.batterPrefix} 2" maxlength="24" />
        </div>
      </div>
      <div class="field">
        <label>${str.openBowler}</label>
        <input id="inn2-bowler" type="text" placeholder="${str.bowlerPrefix} 1" maxlength="24" />
      </div>
      <button type="button" class="btn-primary" id="btn-start-inn2">${str.startSecondInnings}</button>
    `, (body) => {
      body.querySelector('#btn-start-inn2').onclick = () => {
        const s1 = body.querySelector('#inn2-striker').value.trim() || `${str.batterPrefix} 1`;
        const s2 = body.querySelector('#inn2-nonstriker').value.trim() || `${str.batterPrefix} 2`;
        const bw = body.querySelector('#inn2-bowler').value.trim() || `${str.bowlerPrefix} 1`;
        const newInn = createInnings(nextBatIdx, nextBowlIdx, prev.maxOvers, s1, s2, bw, target, prev.isSuperOver);
        match.innings.push(newInn);
        match.currentInningsIdx = match.innings.length - 1;
        match.status = 'live';
        state.scorecardInningsIdx = match.currentInningsIdx;
        state.oversInningsIdx = match.currentInningsIdx;
        saveState();
        closeModal();
        render();
      };
    });
  }

  function startSuperOver() {
    const match = state.match;
    if (!match) return;
    const lastInn = match.innings[match.innings.length - 1];
    // In Super Over, team batting second bats first
    const batFirst = lastInn.battingTeamIdx;
    const bowlFirst = lastInn.bowlingTeamIdx;
    const str = t();
    const newInn = createInnings(batFirst, bowlFirst, 1, `${str.batterPrefix} 1`, `${str.batterPrefix} 2`, `${str.bowlerPrefix} 1`, null, true);
    match.innings.push(newInn);
    match.currentInningsIdx = match.innings.length - 1;
    match.status = 'live';
    match.resultText = '';
    match.savedToHistory = false;
    state.scorecardInningsIdx = match.currentInningsIdx;
    state.oversInningsIdx = match.currentInningsIdx;
    state.activeTab = 'live';
    saveState();
    render();
    showToast(str.superOver + '!');
  }

  function openMenuModal() {
    const str = t();
    const hasMatch = Boolean(state.match);
    openModal(str.menuTitle, `
      <div class="menu-list">
        ${hasMatch ? `<button type="button" class="menu-item" id="m-share">${str.menuShare} <span>↗</span></button>` : ''}
        ${hasMatch && state.match.status === 'live' ? `<button type="button" class="menu-item" id="m-end-inn">${str.menuEndInnings} <span>⇥</span></button>` : ''}
        ${hasMatch && state.match.status === 'break' ? `<button type="button" class="menu-item" id="m-start-inn2">${str.startSecondInnings} <span>▶</span></button>` : ''}
        ${hasMatch ? `<button type="button" class="menu-item" id="m-edit-overs">${str.menuEditTeams} <span>✎</span></button>` : ''}
        <label class="menu-item" style="cursor:pointer">
          <span>${str.menuHaptic}</span>
          <input type="checkbox" id="m-haptic" ${prefs.haptic ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--primary)"/>
        </label>
        <label class="menu-item" style="cursor:pointer">
          <span>${str.menuSound}</span>
          <input type="checkbox" id="m-sound" ${prefs.sound ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--primary)"/>
        </label>
        <button type="button" class="menu-item" id="m-new">${str.menuNewMatch} <span>+</span></button>
        ${hasMatch ? `<button type="button" class="menu-item danger" id="m-discard">${str.menuDiscard} <span>✕</span></button>` : ''}
      </div>
    `, (body) => {
      body.querySelector('#m-share')?.addEventListener('click', () => {
        closeModal();
        shareMatchSummary(getActiveMatchForView());
      });
      body.querySelector('#m-end-inn')?.addEventListener('click', () => {
        closeModal();
        if (confirm(str.confirmEndInnings)) {
          pushUndo();
          completeCurrentInnings();
        }
      });
      body.querySelector('#m-start-inn2')?.addEventListener('click', () => {
        closeModal();
        openInningsBreakModal();
      });
      body.querySelector('#m-edit-overs')?.addEventListener('click', () => {
        closeModal();
        openEditMatchSettingsModal();
      });
      body.querySelector('#m-haptic').addEventListener('change', (e) => {
        prefs.haptic = e.target.checked;
        savePrefs();
      });
      body.querySelector('#m-sound').addEventListener('change', (e) => {
        prefs.sound = e.target.checked;
        savePrefs();
      });
      body.querySelector('#m-new').addEventListener('click', () => {
        closeModal();
        if (!hasMatch || state.match.status === 'completed' || confirm(str.confirmNewMatch)) {
          state.viewingHistoryMatch = null;
          state.activeTab = 'setup';
          render();
        }
      });
      body.querySelector('#m-discard')?.addEventListener('click', () => {
        closeModal();
        if (confirm(str.confirmNewMatch)) {
          state.match = null;
          state.undoStack = [];
          state.viewingHistoryMatch = null;
          state.activeTab = 'setup';
          saveState();
          render();
        }
      });
    });
  }

  function openEditMatchSettingsModal() {
    const match = state.match;
    if (!match) return;
    const str = t();
    openModal(str.menuEditTeams, `
      <div class="grid-2">
        <div class="field">
          <label>${str.teamA}</label>
          <input id="ed-team-a" type="text" value="${escapeHtml(match.teams[0])}" maxlength="24" />
        </div>
        <div class="field">
          <label>${str.teamB}</label>
          <input id="ed-team-b" type="text" value="${escapeHtml(match.teams[1])}" maxlength="24" />
        </div>
      </div>
      <div class="grid-2">
        <div class="field">
          <label>${str.overs}</label>
          <input id="ed-overs" type="number" min="1" max="100" value="${match.overs}" inputmode="numeric" />
        </div>
        <div class="field">
          <label>${str.players}</label>
          <input id="ed-players" type="number" min="2" max="15" value="${match.playersPerSide}" inputmode="numeric" />
        </div>
      </div>
      <button type="button" class="btn-primary" id="btn-ed-save">${str.confirm}</button>
    `, (body) => {
      body.querySelector('#btn-ed-save').onclick = () => {
        match.teams[0] = body.querySelector('#ed-team-a').value.trim() || match.teams[0];
        match.teams[1] = body.querySelector('#ed-team-b').value.trim() || match.teams[1];
        const newOvers = Math.max(1, Math.min(100, parseInt(body.querySelector('#ed-overs').value, 10) || match.overs));
        const newPlayers = Math.max(2, Math.min(15, parseInt(body.querySelector('#ed-players').value, 10) || match.playersPerSide));
        match.overs = newOvers;
        match.playersPerSide = newPlayers;
        match.innings.forEach((inn) => {
          if (!inn.isSuperOver) inn.maxOvers = newOvers;
        });
        saveState();
        closeModal();
        render();
      };
    });
  }

  // --- Rendering ---
  function applyStaticLabels() {
    const str = t();
    document.documentElement.lang = prefs.lang;
    document.documentElement.setAttribute('data-theme', prefs.theme);
    $('icon-moon').classList.toggle('hidden', prefs.theme === 'dark');
    $('icon-sun').classList.toggle('hidden', prefs.theme !== 'dark');
    $('btn-lang').textContent = prefs.lang === 'bn' ? 'EN' : 'বাংলা';

    $('app-title').textContent = str.appTitle;
    $('setup-badge').textContent = str.setupBadge;
    $('setup-heading').textContent = str.setupHeading;
    $('setup-desc').textContent = str.setupDesc;
    $('lbl-team-a').textContent = str.teamA;
    $('lbl-team-b').textContent = str.teamB;
    $('input-team-a').placeholder = str.teamAPh;
    $('input-team-b').placeholder = str.teamBPh;
    $('lbl-overs').textContent = str.overs;
    $('lbl-players').textContent = str.players;
    $('lbl-toss-winner').textContent = str.tossWinner;
    $('lbl-toss-decision').textContent = str.tossDecision;
    $('seg-bat').textContent = str.bat;
    $('seg-bowl').textContent = str.bowl;
    $('lbl-advanced').textContent = str.advanced;
    $('lbl-open-striker').textContent = str.openStriker;
    $('lbl-open-nonstriker').textContent = str.openNonStriker;
    $('lbl-open-bowler').textContent = str.openBowler;
    $('lbl-wide-run').textContent = str.wideRun;
    $('lbl-nb-run').textContent = str.nbRun;
    $('lbl-free-hit').textContent = str.freeHitRule;
    $('lbl-last-man').textContent = str.lastManRule;
    $('lbl-reball-extras').textContent = str.reballExtras;
    $('btn-start-match').textContent = str.startMatch;
    $('btn-resume-match').textContent = str.resumeMatch;
    $('lbl-recent-matches').textContent = str.recentMatches;
    $('btn-view-all-history').textContent = str.viewAll;

    $('th-batter').textContent = str.batter;
    $('btn-change-bowler').textContent = str.change;
    $('lbl-this-over').textContent = str.thisOver;
    const emptyOverHint = $('empty-over-hint');
    if (emptyOverHint) emptyOverHint.textContent = str.waitingFirstBall;
    $('lbl-pad-wd').textContent = str.padWd;
    $('lbl-pad-nb').textContent = str.padNb;
    $('lbl-pad-b').textContent = str.padB;
    $('lbl-pad-lb').textContent = str.padLb;
    $('lbl-pad-plus').textContent = str.padPlus;
    $('lbl-pad-out').textContent = str.padOut;
    $('lbl-pad-undo').textContent = str.padUndo;
    $('lbl-pad-swap').textContent = str.padSwap;
    $('lbl-pad-retire').textContent = str.padRetire;

    if ($('btn-result-scorecard')) $('btn-result-scorecard').textContent = str.scorecard;
    if ($('btn-result-share')) $('btn-result-share').textContent = str.share;
    if ($('btn-result-rematch')) $('btn-result-rematch').textContent = str.newMatch;
    $('btn-share-scorecard').textContent = str.shareCopy;
    $('btn-declare-innings').textContent = str.endInnings;
    $('lbl-manhattan').textContent = str.manhattan;
    $('lbl-wicket-dot').textContent = str.wicketDot;
    $('lbl-history-heading').textContent = str.historyHeading;
    $('btn-new-from-history').textContent = '+ ' + str.newMatch;

    $('nav-live').textContent = str.navLive;
    $('nav-scorecard').textContent = str.navScorecard;
    $('nav-overs').textContent = str.navOvers;
    $('nav-history').textContent = str.navHistory;

    syncTossTeamNames();
  }

  function syncTossTeamNames() {
    const a = $('input-team-a').value.trim() || t().defaultTeamA;
    const b = $('input-team-b').value.trim() || t().defaultTeamB;
    $('seg-toss-a').textContent = a;
    $('seg-toss-b').textContent = b;
  }

  function render() {
    applyStaticLabels();

    const views = ['setup', 'live', 'scorecard', 'overs', 'history'];
    views.forEach((v) => $(`view-${v}`).classList.toggle('hidden', state.activeTab !== v));

    const showNav = state.activeTab !== 'setup' && (state.match || state.viewingHistoryMatch || historyList.length > 0);
    $('bottom-nav').classList.toggle('hidden', !showNav);

    document.querySelectorAll('#bottom-nav .nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === state.activeTab);
    });

    const m = getActiveMatchForView();
    $('match-subtitle').textContent = m && state.activeTab !== 'setup'
      ? `${m.teams[0]} vs ${m.teams[1]} • ${m.overs} ov`
      : '';

    if (state.activeTab === 'setup') renderSetup();
    else if (state.activeTab === 'live') renderLive();
    else if (state.activeTab === 'scorecard') renderScorecard();
    else if (state.activeTab === 'overs') renderOvers();
    else if (state.activeTab === 'history') renderHistory();
  }

  function renderSetup() {
    $('btn-resume-match').classList.toggle('hidden', !state.match);
    const wrap = $('setup-history-shortcut');
    if (historyList.length > 0) {
      wrap.classList.remove('hidden');
      $('setup-history-list').innerHTML = historyList.slice(0, 3).map((m) => {
        const scoreSummary = m.innings.slice(-2).map((inn) => `${m.teams[inn.battingTeamIdx]} ${inn.runs}/${inn.wickets}`).join(' vs ');
        return `<div class="mini-history-item" data-mid="${m.id}">
          <span><strong>${escapeHtml(scoreSummary)}</strong><br><small style="color:var(--text-muted)">${escapeHtml(m.resultText || '')}</small></span>
          <span style="color:var(--primary);font-weight:700">→</span>
        </div>`;
      }).join('');
      $('setup-history-list').querySelectorAll('.mini-history-item').forEach((el) => {
        el.onclick = () => {
          const found = historyList.find((x) => x.id === el.dataset.mid);
          if (found) {
            state.viewingHistoryMatch = found;
            state.scorecardInningsIdx = 0;
            state.oversInningsIdx = 0;
            state.activeTab = 'scorecard';
            render();
          }
        };
      });
    } else {
      wrap.classList.add('hidden');
    }
  }

  function renderLive() {
    const match = state.match;
    if (!match) {
      state.activeTab = 'setup';
      renderSetup();
      return;
    }
    state.viewingHistoryMatch = null;
    const str = t();
    const inn = getCurrentInnings(match);
    const striker = findBatter(inn, inn.strikerId);
    const nonStriker = findBatter(inn, inn.nonStrikerId);
    const bowler = findBowler(inn, inn.bowlerId);

    $('live-team-name').textContent = match.teams[inn.battingTeamIdx];
    $('live-innings-tag').textContent = inn.isSuperOver
      ? str.superOver
      : (match.currentInningsIdx % 2 === 0 ? str.innings1 : str.innings2);
    $('live-dot').classList.toggle('ended', match.status !== 'live');
    $('free-hit-badge').classList.toggle('hidden', !inn.freeHit || match.status !== 'live');

    const tossTeam = match.teams[match.tossWinnerIdx];
    $('live-toss-info').textContent = `${tossTeam} ${match.tossDecision === 'bat' ? str.wonTossBat : str.wonTossBowl}`;

    $('live-runs').textContent = inn.runs;
    $('live-wickets').textContent = inn.wickets;
    $('live-overs').textContent = formatOvers(inn.legalBalls);
    $('live-max-overs').textContent = inn.maxOvers;
    const crr = calcRate(inn.runs, inn.legalBalls);
    $('live-crr').textContent = crr;

    // Target / RRR
    const targetBanner = $('target-banner');
    const rrrWrap = $('rrr-wrap');
    if (inn.target !== null && match.status === 'live') {
      const needRuns = Math.max(0, inn.target - inn.runs);
      const remBalls = Math.max(0, inn.maxOvers * 6 - inn.legalBalls);
      rrrWrap.classList.remove('hidden');
      $('live-rrr').textContent = remBalls > 0 ? ((needRuns * 6) / remBalls).toFixed(2) : '0.00';
      targetBanner.classList.remove('hidden');
      targetBanner.textContent = needRuns > 0 ? str.needToWin(needRuns, remBalls, match.teams[inn.battingTeamIdx]) : str.targetReached;
    } else if (inn.target !== null) {
      rrrWrap.classList.add('hidden');
      targetBanner.classList.remove('hidden');
      targetBanner.textContent = str.targetLabel(inn.target);
    } else {
      rrrWrap.classList.add('hidden');
      targetBanner.classList.add('hidden');
    }

    const totalExtras = inn.extras.wd + inn.extras.nb + inn.extras.b + inn.extras.lb;
    const proj = inn.legalBalls > 0 ? Math.round((inn.runs / inn.legalBalls) * inn.maxOvers * 6) : 0;
    $('live-partnership').textContent = `${str.partnership}: ${inn.partnership.runs} (${inn.partnership.balls})`;
    $('live-extras-mini').textContent = `${str.extras}: ${totalExtras}`;
    $('live-proj').textContent = inn.target !== null ? str.targetLabel(inn.target) : `${str.projected}: ${proj}`;

    // Result / Break Banner
    const resBanner = $('match-result-banner');
    if (match.status === 'completed') {
      resBanner.classList.remove('hidden');
      const lastInnA = match.innings[match.currentInningsIdx - 1];
      const lastInnB = match.innings[match.currentInningsIdx];
      const isTie = Boolean(lastInnA && lastInnB && lastInnA.runs === lastInnB.runs);
      $('match-result-text').textContent = match.resultText;
      let actionsHtml = `
        <button type="button" class="btn-primary btn-sm" id="btn-result-scorecard">${str.scorecard}</button>
        <button type="button" class="btn-secondary btn-sm" id="btn-result-share">${str.share}</button>
        ${isTie ? `<button type="button" class="btn-danger btn-sm" id="btn-result-superover">${str.startSuperOver}</button>` : ''}
        <button type="button" class="btn-outline btn-sm" id="btn-result-rematch">${str.newMatch}</button>
      `;
      resBanner.querySelector('.result-actions').innerHTML = actionsHtml;
      resBanner.querySelector('#btn-result-scorecard').onclick = () => { state.activeTab = 'scorecard'; render(); };
      resBanner.querySelector('#btn-result-share').onclick = () => shareMatchSummary(match);
      resBanner.querySelector('#btn-result-rematch').onclick = () => { state.activeTab = 'setup'; render(); };
      resBanner.querySelector('#btn-result-superover')?.addEventListener('click', startSuperOver);
    } else if (match.status === 'break') {
      resBanner.classList.remove('hidden');
      $('match-result-text').textContent = str.inningsEnded(match.teams[inn.battingTeamIdx], inn.runs, inn.wickets, formatOvers(inn.legalBalls));
      resBanner.querySelector('.result-actions').innerHTML = `
        <button type="button" class="btn-primary btn-sm" id="btn-break-start">${str.startSecondInnings}</button>
        <button type="button" class="btn-secondary btn-sm" id="btn-break-sc">${str.scorecard}</button>
      `;
      resBanner.querySelector('#btn-break-start').onclick = openInningsBreakModal;
      resBanner.querySelector('#btn-break-sc').onclick = () => { state.activeTab = 'scorecard'; render(); };
    } else {
      resBanner.classList.add('hidden');
    }

    // Batters rows
    const activeBatters = [striker, nonStriker].filter(Boolean);
    $('live-batters-rows').innerHTML = activeBatters.map((b) => {
      const isOnStrike = b.id === inn.strikerId;
      return `<div class="batter-row ${isOnStrike ? 'on-strike' : ''}">
        <button type="button" class="batter-name-btn" data-edit-bat="${b.id}">
          ${isOnStrike ? '<span class="strike-star">★</span>' : ''}
          <span class="name-txt">${escapeHtml(b.name)}</span>
          <span class="edit-hint">✎</span>
        </button>
        <span class="stat-cell"><span class="stat-runs">${b.runs}</span> <span class="stat-balls">(${b.balls})</span></span>
        <span class="stat-cell">${b.fours}</span>
        <span class="stat-cell">${b.sixes}</span>
        <span class="stat-cell">${calcSR(b.runs, b.balls)}</span>
      </div>`;
    }).join('');
    $('live-batters-rows').querySelectorAll('[data-edit-bat]').forEach((el) => {
      el.onclick = () => openEditNameModal('batter', el.dataset.editBat);
    });

    // Bowler row
    $('live-bowler-name').textContent = bowler ? bowler.name : '-';
    $('live-bowler-figures').textContent = bowler ? `${formatOvers(bowler.legalBalls)}-${bowler.maidens}-${bowler.runs}-${bowler.wickets}` : '0.0-0-0-0';
    $('live-bowler-econ').textContent = bowler ? calcRate(bowler.runs, bowler.legalBalls) : '0.00';

    // This Over strip
    const displayOver = inn.currentOver && inn.currentOver.balls.length > 0
      ? inn.currentOver
      : (inn.overs.length > 0 ? inn.overs[inn.overs.length - 1] : inn.currentOver);

    $('lbl-this-over').textContent = displayOver && displayOver !== inn.currentOver
      ? `${str.overWord} ${displayOver.num} (${escapeHtml(displayOver.bowlerName || '')})`
      : `${str.thisOver} (#${inn.currentOver.num})`;
    $('this-over-runs').textContent = `${displayOver ? displayOver.runs : 0} ${str.runWord}`;

    const track = $('this-over-balls');
    if (!displayOver || displayOver.balls.length === 0) {
      track.innerHTML = `<span class="empty-over-hint">${str.waitingFirstBall}</span>`;
    } else {
      track.innerHTML = displayOver.balls.map((bl) =>
        `<span class="ball-bubble ${bl.cssClass}">${escapeHtml(bl.label)}</span>`
      ).join('');
      track.scrollLeft = track.scrollWidth;
    }

    // Pad disabled state when match paused/ended
    const padActive = match.status === 'live';
    $('scoring-pad').querySelectorAll('.pad-btn').forEach((btn) => {
      if (btn.dataset.action === 'undo') {
        btn.disabled = state.undoStack.length === 0;
      } else {
        btn.disabled = !padActive;
      }
    });
  }

  function renderInningsTabs(containerId, match, selectedIdx, onSelect) {
    const el = $(containerId);
    if (!match || match.innings.length <= 1) {
      el.classList.add('hidden');
      return;
    }
    el.classList.remove('hidden');
    el.innerHTML = match.innings.map((inn, idx) => {
      const label = `${match.teams[inn.battingTeamIdx]} ${inn.isSuperOver ? '(SO)' : ''}`;
      return `<button type="button" class="seg ${idx === selectedIdx ? 'active' : ''}" data-idx="${idx}">${escapeHtml(label)}</button>`;
    }).join('');
    el.querySelectorAll('.seg').forEach((btn) => {
      btn.onclick = () => onSelect(Number(btn.dataset.idx));
    });
  }

  function renderScorecard() {
    const match = getActiveMatchForView();
    const str = t();
    if (!match) {
      $('scorecard-content').innerHTML = `<div class="card empty-state">${str.noOversYet}</div>`;
      return;
    }
    const idx = Math.min(state.scorecardInningsIdx, match.innings.length - 1);
    renderInningsTabs('scorecard-innings-tabs', match, idx, (i) => {
      state.scorecardInningsIdx = i;
      renderScorecard();
    });

    const inn = match.innings[idx];
    const totalExtras = inn.extras.wd + inn.extras.nb + inn.extras.b + inn.extras.lb;
    const fowText = inn.fow.map((f) => `${f.wicketNum}-${f.runs} (${escapeHtml(f.batterName)}, ${f.over})`).join(', ');

    $('scorecard-content').innerHTML = `
      <div class="card">
        <div class="sc-header">
          <strong>${escapeHtml(match.teams[inn.battingTeamIdx])} ${inn.isSuperOver ? `(${str.superOver})` : ''}</strong>
          <span>${inn.runs}/${inn.wickets} <small style="font-weight:600;opacity:0.85">(${formatOvers(inn.legalBalls)})</small></span>
        </div>
        <table class="sc-table">
          <thead>
            <tr>
              <th>${str.batter}</th>
              <th>R</th>
              <th>B</th>
              <th>4s</th>
              <th>6s</th>
              <th>SR</th>
            </tr>
          </thead>
          <tbody>
            ${inn.batters.map((b) => `
              <tr>
                <td>
                  <div class="sc-player-name">${escapeHtml(b.name)}${!b.isOut && !b.retiredHurt && (b.id === inn.strikerId || b.id === inn.nonStrikerId) && !inn.completed ? ' ★' : ''}</div>
                  <div class="sc-dismissal ${!b.isOut && !b.retiredHurt ? 'sc-notout' : ''}">${escapeHtml(b.isOut || b.retiredHurt ? b.dismissalText : str.notOut)}</div>
                </td>
                <td><strong>${b.runs}</strong></td>
                <td>${b.balls}</td>
                <td>${b.fours}</td>
                <td>${b.sixes}</td>
                <td>${calcSR(b.runs, b.balls)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <div class="sc-summary-row">
          <span><strong>${str.extras}</strong> (wd ${inn.extras.wd}, nb ${inn.extras.nb}, b ${inn.extras.b}, lb ${inn.extras.lb})</span>
          <strong>${totalExtras}</strong>
        </div>
        <div class="sc-summary-row">
          <span><strong>${str.total}</strong> (${formatOvers(inn.legalBalls)}/${inn.maxOvers} ov, CRR ${calcRate(inn.runs, inn.legalBalls)})</span>
          <strong>${inn.runs}/${inn.wickets}</strong>
        </div>
        ${fowText ? `<div class="fow-wrap"><strong>${str.fallOfWickets}:</strong> ${fowText}</div>` : ''}
      </div>

      <div class="card mt-6">
        <div class="row-between mb-6">
          <strong>${str.bowling} — ${escapeHtml(match.teams[inn.bowlingTeamIdx])}</strong>
        </div>
        <table class="sc-table">
          <thead>
            <tr>
              <th>${str.bowling}</th>
              <th>O</th>
              <th>M</th>
              <th>R</th>
              <th>W</th>
              <th>EC</th>
            </tr>
          </thead>
          <tbody>
            ${inn.bowlers.map((bw) => `
              <tr>
                <td>
                  <div class="sc-player-name">${escapeHtml(bw.name)}</div>
                  <div class="sc-dismissal">WD: ${bw.wides} • NB: ${bw.noBalls}</div>
                </td>
                <td>${formatOvers(bw.legalBalls)}</td>
                <td>${bw.maidens}</td>
                <td>${bw.runs}</td>
                <td><strong>${bw.wickets}</strong></td>
                <td>${calcRate(bw.runs, bw.legalBalls)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

    $('btn-declare-innings').classList.toggle('hidden', Boolean(state.viewingHistoryMatch) || match.status !== 'live');
  }

  function renderOvers() {
    const match = getActiveMatchForView();
    const str = t();
    if (!match) {
      $('overs-list').innerHTML = `<div class="card empty-state">${str.noOversYet}</div>`;
      $('manhattan-chart').classList.add('hidden');
      return;
    }
    const idx = Math.min(state.oversInningsIdx, match.innings.length - 1);
    renderInningsTabs('overs-innings-tabs', match, idx, (i) => {
      state.oversInningsIdx = i;
      renderOvers();
    });

    const inn = match.innings[idx];
    const allOvers = [...inn.overs];
    if (inn.currentOver && inn.currentOver.balls.length > 0) {
      allOvers.push(inn.currentOver);
    }

    if (allOvers.length === 0) {
      $('manhattan-chart').classList.add('hidden');
      $('overs-list').innerHTML = `<div class="card empty-state">${str.noOversYet}</div>`;
      return;
    }

    // Manhattan Chart
    $('manhattan-chart').classList.remove('hidden');
    const maxRun = Math.max(6, ...allOvers.map((o) => o.runs));
    $('manhattan-bars').innerHTML = allOvers.map((o) => {
      const h = Math.max(6, Math.round((o.runs / maxRun) * 68));
      const dots = Array.from({ length: o.wickets }).map(() => '<span class="bar-wkt-dot"></span>').join('');
      return `<div class="bar-col">
        <div class="bar-wkts">${dots}</div>
        <span class="bar-val">${o.runs}</span>
        <div class="bar-fill" style="height:${h}px"></div>
        <span class="bar-lbl">${o.num}</span>
      </div>`;
    }).join('');

    // Reverse chronological list
    $('overs-list').innerHTML = [...allOvers].reverse().map((o) => `
      <div class="card over-log-card">
        <div class="over-log-head">
          <strong>${str.overWord} ${o.num} — ${escapeHtml(o.bowlerName || '')}</strong>
          <span class="over-runs-badge">${o.runs} ${str.runWord}${o.wickets ? `, ${o.wickets} W` : ''}${o.maiden ? ` • ${str.maiden}` : ''}</span>
        </div>
        <div class="ball-track">
          ${o.balls.map((bl) => `<span class="ball-bubble ${bl.cssClass}">${escapeHtml(bl.label)}</span>`).join('')}
        </div>
      </div>
    `).join('');
  }

  function renderHistory() {
    const str = t();
    if (!historyList.length) {
      $('history-list').innerHTML = `<div class="card empty-state">${str.noHistory}</div>`;
      return;
    }
    $('history-list').innerHTML = historyList.map((m) => {
      const dt = new Date(m.createdAt || Date.now());
      const dateStr = dt.toLocaleDateString(prefs.lang === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
      const scoresHtml = m.innings.map((inn, i) => `
        <div class="history-score-row">
          <span>${escapeHtml(m.teams[inn.battingTeamIdx])} ${inn.isSuperOver ? '(SO)' : ''}</span>
          <span style="font-family:var(--font-num)">${inn.runs}/${inn.wickets} <small style="color:var(--text-muted)">(${formatOvers(inn.legalBalls)})</small></span>
        </div>
      `).join('');
      return `<div class="card history-card">
        <div class="history-date">${dateStr} • ${m.overs} ${str.overWord}</div>
        ${scoresHtml}
        <div class="history-result">${escapeHtml(m.resultText || '')}</div>
        <div class="history-actions">
          <button type="button" class="btn-secondary btn-xs" data-view="${m.id}">${str.viewScore}</button>
          <button type="button" class="btn-outline btn-xs" data-share="${m.id}">${str.share}</button>
          <button type="button" class="btn-outline btn-xs" style="color:var(--wicket)" data-del="${m.id}">${str.delete}</button>
        </div>
      </div>`;
    }).join('');

    $('history-list').querySelectorAll('[data-view]').forEach((btn) => {
      btn.onclick = () => {
        const found = historyList.find((x) => x.id === btn.dataset.view);
        if (found) {
          state.viewingHistoryMatch = found;
          state.scorecardInningsIdx = 0;
          state.oversInningsIdx = 0;
          state.activeTab = 'scorecard';
          render();
        }
      };
    });
    $('history-list').querySelectorAll('[data-share]').forEach((btn) => {
      btn.onclick = () => {
        const found = historyList.find((x) => x.id === btn.dataset.share);
        if (found) shareMatchSummary(found);
      };
    });
    $('history-list').querySelectorAll('[data-del]').forEach((btn) => {
      btn.onclick = () => {
        if (confirm(str.confirmDeleteHistory)) {
          historyList = historyList.filter((x) => x.id !== btn.dataset.del);
          saveHistory();
          renderHistory();
        }
      };
    });
  }

  // --- Event Binding ---
  function bindEvents() {
    // Top bar
    $('btn-lang').onclick = () => {
      prefs.lang = prefs.lang === 'bn' ? 'en' : 'bn';
      savePrefs();
      render();
    };
    $('btn-theme').onclick = () => {
      prefs.theme = prefs.theme === 'light' ? 'dark' : 'light';
      savePrefs();
      applyStaticLabels();
    };
    $('btn-menu').onclick = openMenuModal;
    $('modal-close').onclick = closeModal;
    $('modal-backdrop').onclick = (e) => {
      if (e.target === $('modal-backdrop')) closeModal();
    };

    // Setup form
    $('setup-form').onsubmit = startNewMatchFromForm;
    $('input-team-a').oninput = syncTossTeamNames;
    $('input-team-b').oninput = syncTossTeamNames;

    $('overs-chips').querySelectorAll('.chip').forEach((chip) => {
      chip.onclick = () => {
        $('overs-chips').querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        $('input-overs').value = chip.dataset.overs;
      };
    });
    $('input-overs').oninput = () => {
      const val = $('input-overs').value;
      $('overs-chips').querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c.dataset.overs === val));
    };

    $('players-chips').querySelectorAll('.chip').forEach((chip) => {
      chip.onclick = () => {
        $('players-chips').querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        $('input-players').value = chip.dataset.players;
      };
    });
    $('input-players').oninput = () => {
      const val = $('input-players').value;
      $('players-chips').querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c.dataset.players === val));
    };

    document.querySelectorAll('#toss-winner-seg .seg').forEach((seg) => {
      seg.onclick = () => {
        document.querySelectorAll('#toss-winner-seg .seg').forEach((s) => s.classList.remove('active'));
        seg.classList.add('active');
      };
    });
    document.querySelectorAll('#toss-decision-seg .seg').forEach((seg) => {
      seg.onclick = () => {
        document.querySelectorAll('#toss-decision-seg .seg').forEach((s) => s.classList.remove('active'));
        seg.classList.add('active');
      };
    });

    $('btn-resume-match').onclick = () => {
      state.viewingHistoryMatch = null;
      state.activeTab = 'live';
      render();
    };
    $('btn-view-all-history').onclick = () => {
      state.activeTab = 'history';
      render();
    };

    // Live scoring pad
    $('scoring-pad').querySelectorAll('[data-run]').forEach((btn) => {
      btn.onclick = () => recordDelivery({ type: 'normal', batRuns: Number(btn.dataset.run) });
    });
    $('scoring-pad').querySelectorAll('[data-action]').forEach((btn) => {
      btn.onclick = () => {
        const act = btn.dataset.action;
        if (act === 'wide' || act === 'noball' || act === 'bye' || act === 'legbye' || act === 'custom') {
          openExtrasModal(act);
        } else if (act === 'wicket') {
          openWicketModal();
        } else if (act === 'undo') {
          undoLastAction();
        } else if (act === 'swap') {
          if (state.match && state.match.status === 'live') {
            pushUndo();
            swapStrike(getCurrentInnings());
            saveState();
            renderLive();
            showToast(t().strikeSwapped);
          }
        } else if (act === 'retire') {
          openRetireModal();
        }
      };
    });

    $('btn-edit-bowler').onclick = () => {
      if (!state.match) return;
      openEditNameModal('bowler', getCurrentInnings().bowlerId);
    };
    $('btn-change-bowler').onclick = () => openBowlerModal(false);

    // Scorecard actions
    $('btn-share-scorecard').onclick = () => shareMatchSummary(getActiveMatchForView());
    $('btn-declare-innings').onclick = () => {
      if (state.match && state.match.status === 'live' && confirm(t().confirmEndInnings)) {
        pushUndo();
        completeCurrentInnings();
      }
    };
    $('btn-new-from-history').onclick = () => {
      state.viewingHistoryMatch = null;
      state.activeTab = 'setup';
      render();
    };

    // Bottom navigation
    document.querySelectorAll('#bottom-nav .nav-btn').forEach((btn) => {
      btn.onclick = () => {
        const tab = btn.dataset.tab;
        if (tab === 'live' && !state.match) {
          state.activeTab = 'setup';
        } else {
          if (tab === 'live') state.viewingHistoryMatch = null;
          state.activeTab = tab;
        }
        render();
      };
    });
  }

  // --- Service Worker ---
  function registerSW() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  // --- Init ---
  loadStorage();
  bindEvents();
  render();
  registerSW();
})();
