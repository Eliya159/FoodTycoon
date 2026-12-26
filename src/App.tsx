import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Gift, Globe2, Settings, Sparkles, Target, Trophy, Volume2, VolumeX } from 'lucide-react';
import {
  CUSTOMERS,
  FEVER_MAX_CHARGE,
  MUSHROOM_CART_WAIT_SECONDS,
  MUSHROOM_INTERVAL_SECONDS,
  PETS,
  ROBOT_HATS,
  SAVE_STORAGE_KEY,
  TROPHIES,
  VIP_INTERVAL_SECONDS,
  WORLDS,
} from './game/config';
import {
  activateDiamondBoost,
  activatePizzaFever,
  applyBakeClick,
  applyMushroomGameResult,
  applyPassiveTick,
  buyDecor,
  buyOrUpgradePet,
  buyRecipe,
  buyRobot,
  buyRobotHat,
  calculateOfflineEarnings,
  canActivatePizzaFever,
  canClaimDailyChest,
  canCuddlePet,
  canSpinWheelFree,
  claimDailyChest,
  claimMissionReward,
  claimTrophyReward,
  completeVipOrder,
  createInitialGameState,
  createVipOrder,
  cuddleActivePet,
  decodeSaveCode,
  equipRobotHat,
  formatNumber,
  getBakeCoinValue,
  getComboMultiplier,
  getComboWindowMs,
  getPassiveCps,
  getUnlockableWorldsCount,
  getUnlockedRecipesForWorld,
  getWorldDef,
  hydrateAndValidateState,
  isFeverActive,
  selectActivePet,
  selectChefTitle,
  spinLuckyWheel,
  switchWorld,
  syncCalendarDay,
  unlockWorld,
  upgradeBranch,
} from './game/engine';
import {
  DailyChestReward,
  DecorId,
  GameScreenState,
  GameState,
  MushroomGameResult,
  OfflineEarningsReport,
  PetId,
  RecipeId,
  RobotHatId,
  RobotId,
  ShopTab,
  VipOrderState,
  WheelSpinResult,
  WorldId,
} from './game/types';
import {
  ConfettiPiece,
  FloatingCoinPopup,
  PizzeriaStage,
} from './components/PizzeriaStage';
import { ShopPanel } from './components/ShopPanel';
import {
  CollectionModal,
  DailyGiftModal,
  MissionsModal,
  OfflineEarningsModal,
  SettingsModal,
} from './components/RetentionModals';
import { MushroomMiniGameModal } from './components/MushroomMiniGame';
import { LuckyWheelModal } from './components/LuckyWheelModal';
import { WorldMapModal } from './components/WorldMapModal';
import { TitleScreen } from './components/TitleScreen';
import { CoinIcon, DiamondIcon, FlameIcon } from './components/svg/PizzaIcons';
import { soundEngine } from './utils/sound';

type ActiveModal =
  | 'none'
  | 'world_map'
  | 'daily'
  | 'wheel'
  | 'missions'
  | 'collection'
  | 'settings'
  | 'mushroom';

function loadSavedGame(): {
  state: GameState;
  hasExistingProgress: boolean;
  offlineReport: OfflineEarningsReport | null;
} {
  const now = Date.now();
  try {
    const raw = localStorage.getItem(SAVE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<GameState>;
      const hydrated = hydrateAndValidateState(parsed, now);
      if (hydrated) {
        const offlineReport = calculateOfflineEarnings(hydrated, now);
        const hasProgress =
          hydrated.totalPizzasBaked > 0 ||
          hydrated.coins > 0 ||
          Object.values(hydrated.robots).some((v) => v > 0);
        return { state: hydrated, hasExistingProgress: hasProgress, offlineReport };
      }
    }
  } catch {
    // Fallback cleanly to a fresh save
  }
  return {
    state: createInitialGameState(now),
    hasExistingProgress: false,
    offlineReport: null,
  };
}

function persistState(state: GameState) {
  try {
    const toSave: GameState = { ...state, lastSavedAt: Date.now() };
    localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(toSave));
  } catch {
    // Storage full or unavailable
  }
}

export default function App() {
  const initialLoad = useMemo(() => loadSavedGame(), []);
  const urlParams = useMemo(() => {
    if (typeof window === 'undefined') return new URLSearchParams();
    return new URLSearchParams(window.location.search);
  }, []);

  const shouldAutostart = urlParams.get('autostart') === '1';
  const startWithMushroomCart = urlParams.get('mushroom') === '1';

  const [screen, setScreen] = useState<GameScreenState>(
    shouldAutostart ? 'playing' : 'title'
  );
  const [state, setState] = useState<GameState>(initialLoad.state);
  const [offlineReport, setOfflineReport] = useState<OfflineEarningsReport | null>(
    initialLoad.offlineReport
  );
  const [activeTab, setActiveTab] = useState<ShopTab>('robots');
  const [activeModal, setActiveModal] = useState<ActiveModal>('none');
  const [justClaimedDaily, setJustClaimedDaily] = useState<DailyChestReward | null>(null);

  // Active gameplay UI feedback state
  const [comboStreak, setComboStreak] = useState(0);
  const [comboTimerMs, setComboTimerMs] = useState(0);
  const [customerIdx, setCustomerIdx] = useState(0);
  const [wantedRecipe, setWantedRecipe] = useState<RecipeId>(() => {
    const worldUnlocked = getUnlockedRecipesForWorld(
      initialLoad.state,
      initialLoad.state.activeWorldId
    );
    return worldUnlocked[worldUnlocked.length - 1] || 'margherita';
  });
  const [customerJoyKey, setCustomerJoyKey] = useState(0);
  const [petJoyKey, setPetJoyKey] = useState(0);
  const [ovenFlash, setOvenFlash] = useState(false);
  const [floatingPopups, setFloatingPopups] = useState<FloatingCoinPopup[]>([]);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const [vipOrder, setVipOrder] = useState<VipOrderState | null>(null);
  const [mushroomCartEndsAt, setMushroomCartEndsAt] = useState<number>(() =>
    startWithMushroomCart ? Date.now() + MUSHROOM_CART_WAIT_SECONDS * 1000 : 0
  );
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [toastText, setToastText] = useState<string | null>(null);

  const stateRef = useRef(state);
  stateRef.current = state;
  const activeModalRef = useRef(activeModal);
  activeModalRef.current = activeModal;
  const popupIdRef = useRef(1);
  const vipTimerRef = useRef(VIP_INTERVAL_SECONDS);
  const mushroomTimerRef = useRef(MUSHROOM_INTERVAL_SECONDS);
  const ovenFlashTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const unlockedTrophyIdsRef = useRef<Set<string>>(
    new Set(TROPHIES.filter((t) => t.check(initialLoad.state)).map((t) => t.id))
  );

  // Mirror screen state on body for testability & accessibility
  useEffect(() => {
    document.body.dataset.state = screen;
  }, [screen]);

  // Sync mute state to Web Audio engine
  useEffect(() => {
    soundEngine.setMuted(state.muted);
  }, [state.muted]);

  const showToast = useCallback((text: string) => {
    setToastText(text);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastText(null), 3000);
  }, []);

  // Watch for newly unlocked achievements to celebrate live
  useEffect(() => {
    if (screen !== 'playing') return;
    for (const trophy of TROPHIES) {
      if (!unlockedTrophyIdsRef.current.has(trophy.id) && trophy.check(state)) {
        unlockedTrophyIdsRef.current.add(trophy.id);
        soundEngine.playUpgrade();
        showToast(`🏆 הישג חדש נפתח: ${trophy.title}! אספו +${trophy.rewardDiamonds} 💎 בגביעים`);
      }
    }
  }, [screen, showToast, state]);

  const triggerConfetti = useCallback(() => {
    const colors = ['#E53935', '#FACC15', '#22C55E', '#38BDF8', '#A855F7', '#FB923C'];
    const baseId = Date.now();
    const pieces: ConfettiPiece[] = Array.from({ length: 28 }).map((_, idx) => ({
      id: baseId + idx,
      left: 5 + Math.random() * 90,
      color: colors[idx % colors.length],
      delay: Math.random() * 0.3,
    }));
    setConfetti(pieces);
    window.setTimeout(() => {
      setConfetti((prev) => (prev.length && prev[0].id === baseId ? [] : prev));
    }, 2000);
  }, []);

  const spawnFloatingCoin = useCallback((text: string, isGolden = false) => {
    const id = popupIdRef.current++;
    const xPercent = 30 + Math.random() * 40;
    const yPercent = 36 + Math.random() * 24;
    setFloatingPopups((prev) => [...prev.slice(-10), { id, text, xPercent, yPercent, isGolden }]);
    window.setTimeout(() => {
      setFloatingPopups((prev) => prev.filter((p) => p.id !== id));
    }, 950);
  }, []);

  const pickNextCustomerOrder = useCallback((snapshot: GameState) => {
    setCustomerIdx(
      (prev) => (prev + 1 + Math.floor(Math.random() * (CUSTOMERS.length - 1))) % CUSTOMERS.length
    );
    const pool = getUnlockedRecipesForWorld(snapshot, snapshot.activeWorldId);
    const highest = pool[pool.length - 1];
    const chosen = Math.random() < 0.65 ? highest : pool[Math.floor(Math.random() * pool.length)];
    setWantedRecipe(chosen);
  }, []);

  // Periodic Autosave every 3 seconds
  useEffect(() => {
    const id = window.setInterval(() => {
      persistState(stateRef.current);
    }, 3000);
    const onBeforeUnload = () => persistState(stateRef.current);
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => {
      window.clearInterval(id);
      window.removeEventListener('beforeunload', onBeforeUnload);
    };
  }, []);

  // Main 4Hz simulation tick (passive income, combo decay, VIP spawn, Mushroom Cart arrival)
  useEffect(() => {
    if (screen !== 'playing') return;

    let lastTick = Date.now();
    let passivePopupAccum = 0;

    const timer = window.setInterval(() => {
      const now = Date.now();
      const dt = Math.min((now - lastTick) / 1000, 0.5);
      lastTick = now;
      setNowMs(now);

      // Passive income
      setState((prev) => {
        const synced = syncCalendarDay(prev, now);
        const { nextState, earnedCoins } = applyPassiveTick(synced, dt, now);
        if (earnedCoins > 0) {
          passivePopupAccum += earnedCoins;
          if (passivePopupAccum >= Math.max(1, getPassiveCps(prev, now) * 1.6)) {
            const shown = Math.floor(passivePopupAccum);
            passivePopupAccum -= shown;
            if (shown > 0) {
              spawnFloatingCoin(`+${formatNumber(shown)}`);
            }
          }
        }
        return nextState;
      });

      // Combo decay
      setComboTimerMs((prev) => {
        if (prev <= 0) return 0;
        const next = Math.max(0, prev - dt * 1000);
        if (next === 0) {
          setComboStreak(0);
        }
        return next;
      });

      // VIP countdown & spawning (~90s interval)
      setVipOrder((currentVip) => {
        if (currentVip) {
          if (now >= currentVip.endsAt) {
            vipTimerRef.current = VIP_INTERVAL_SECONDS;
            showToast('לקוח ה-VIP עזב – הוא יחזור בקרוב!');
            return null;
          }
          return currentVip;
        }
        if (activeModalRef.current === 'mushroom') return null;
        vipTimerRef.current -= dt;
        if (vipTimerRef.current <= 0) {
          vipTimerRef.current = VIP_INTERVAL_SECONDS;
          const nextVip = createVipOrder(stateRef.current, now);
          soundEngine.playVipArrive();
          showToast(`⭐ ${nextVip.name} הגיע לפיצרייה!`);
          return nextVip;
        }
        return null;
      });

      // Bonus Mushroom Cart arrival (~2.25 minutes interval)
      setMushroomCartEndsAt((currentEnds) => {
        if (activeModalRef.current === 'mushroom') return 0;
        if (currentEnds > 0) {
          if (now >= currentEnds) {
            mushroomTimerRef.current = MUSHROOM_INTERVAL_SECONDS;
            return 0;
          }
          return currentEnds;
        }
        mushroomTimerRef.current -= dt;
        if (mushroomTimerRef.current <= 0) {
          mushroomTimerRef.current = MUSHROOM_INTERVAL_SECONDS;
          soundEngine.playVipArrive();
          showToast('🍄 עגלת הפטריות הקופצות הגיעה! לחצו עליה לבונוס יהלומים!');
          return now + MUSHROOM_CART_WAIT_SECONDS * 1000;
        }
        return 0;
      });
    }, 250);

    return () => window.clearInterval(timer);
  }, [screen, showToast, spawnFloatingCoin]);

  const handleBakePizza = useCallback(() => {
    const now = Date.now();
    const prevComboMult = getComboMultiplier(comboStreak);
    const nextStreak = Math.min(30, comboStreak + 1);
    const nextComboMult = getComboMultiplier(nextStreak);

    setComboStreak(nextStreak);
    setComboTimerMs(getComboWindowMs(stateRef.current));

    if (nextComboMult > prevComboMult) {
      soundEngine.playComboUp();
    }

    setOvenFlash(true);
    if (ovenFlashTimerRef.current) window.clearTimeout(ovenFlashTimerRef.current);
    ovenFlashTimerRef.current = window.setTimeout(() => setOvenFlash(false), 160);
    setCustomerJoyKey((k) => k + 1);

    if (vipOrder) {
      const nextDone = vipOrder.clicksDone + 1;
      if (nextDone >= vipOrder.clicksRequired) {
        const completedVip = vipOrder;
        setVipOrder(null);
        vipTimerRef.current = VIP_INTERVAL_SECONDS;
        setState((prev) => {
          const updated = completeVipOrder(prev, completedVip, now);
          persistState(updated);
          return updated;
        });
        soundEngine.playCelebration();
        triggerConfetti();
        spawnFloatingCoin(`+${formatNumber(completedVip.rewardCoins)} 👑`, true);
        showToast(
          `🎉 ${completedVip.name} מאושר! קיבלת +${formatNumber(completedVip.rewardCoins)} 🪙 ו-+${completedVip.rewardDiamonds} 💎!`
        );
        return;
      } else {
        setVipOrder({ ...vipOrder, clicksDone: nextDone });
      }
    }

    setState((prev) => {
      const { nextState, earnedCoins, comboMultiplier, isGoldenBurst } = applyBakeClick(
        prev,
        nextStreak,
        now
      );

      if (isGoldenBurst) {
        soundEngine.playGoldenBake();
        spawnFloatingCoin(`+${formatNumber(earnedCoins)} 🌟`, true);
      } else {
        soundEngine.playBake(comboMultiplier);
        spawnFloatingCoin(
          comboMultiplier > 1
            ? `+${formatNumber(earnedCoins)} 🔥x${comboMultiplier}`
            : `+${formatNumber(earnedCoins)}`
        );
      }

      if (nextState.totalPizzasBaked % 3 === 0) {
        pickNextCustomerOrder(nextState);
      }

      return nextState;
    });
  }, [comboStreak, pickNextCustomerOrder, showToast, spawnFloatingCoin, triggerConfetti, vipOrder]);

  // Keyboard shortcuts during gameplay (Space = Bake, M = Mute)
  useEffect(() => {
    if (screen !== 'playing') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.code === 'Space' && activeModal === 'none' && !offlineReport) {
        e.preventDefault();
        if (!e.repeat) {
          handleBakePizza();
        }
      } else if (e.key === 'm' || e.key === 'M' || e.key === 'צ') {
        setState((prev) => {
          const next = { ...prev, muted: !prev.muted };
          persistState(next);
          return next;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, handleBakePizza, offlineReport, screen]);

  const handleBuyRobot = useCallback((robotId: RobotId) => {
    setState((prev) => {
      const next = buyRobot(prev, robotId);
      if (!next) return prev;
      persistState(next);
      soundEngine.playUpgrade();
      return next;
    });
  }, []);

  const handleBuyRecipe = useCallback(
    (recipeId: RecipeId) => {
      setState((prev) => {
        const next = buyRecipe(prev, recipeId);
        if (!next) return prev;
        persistState(next);
        setWantedRecipe(recipeId);
        soundEngine.playCelebration();
        triggerConfetti();
        showToast('🍕 מתכון חדש נפתח! הפיצות שלך שוות עכשיו הרבה יותר!');
        return next;
      });
    },
    [showToast, triggerConfetti]
  );

  const handleBuyDecor = useCallback(
    (decorId: DecorId) => {
      setState((prev) => {
        const next = buyDecor(prev, decorId);
        if (!next) return prev;
        persistState(next);
        soundEngine.playUpgrade();
        showToast('✨ העיצוב החדש הוצב בפיצרייה!');
        return next;
      });
    },
    [showToast]
  );

  const handleUpgradeBranch = useCallback(() => {
    setState((prev) => {
      const next = upgradeBranch(prev);
      if (!next) return prev;
      persistState(next);
      soundEngine.playCelebration();
      triggerConfetti();
      showToast(`🚀 מזל טוב! שדרגת את הפיצרייה לרמה ${next.branchLevel}!`);
      return next;
    });
  }, [showToast, triggerConfetti]);

  const handleUnlockWorld = useCallback(
    (worldId: WorldId) => {
      setState((prev) => {
        const next = unlockWorld(prev, worldId);
        if (!next) return prev;
        persistState(next);
        const wDef = getWorldDef(worldId);
        setWantedRecipe(wDef.starterRecipeId);
        soundEngine.playWorldUnlock();
        triggerConfetti();
        showToast(
          `🎉 פתחת את ${wDef.emoji} ${wDef.name}! קיבלת מתכון פתיחה + ${wDef.empireBonusPercent}% בונוס לכל האימפריה!`
        );
        return next;
      });
    },
    [showToast, triggerConfetti]
  );

  const handleSwitchWorld = useCallback(
    (worldId: WorldId) => {
      setState((prev) => {
        const next = switchWorld(prev, worldId);
        if (!next) return prev;
        persistState(next);
        const wDef = getWorldDef(worldId);
        const worldUnlocked = getUnlockedRecipesForWorld(next, worldId);
        setWantedRecipe(worldUnlocked[worldUnlocked.length - 1] || wDef.starterRecipeId);
        soundEngine.playWorldSwitch();
        showToast(`🚀 הגעת אל ${wDef.emoji} ${wDef.name}! כל המסעדות ממשיכות להרוויח ברקע`);
        return next;
      });
    },
    [showToast]
  );

  const handleActivateBoost = useCallback(() => {
    setState((prev) => {
      const next = activateDiamondBoost(prev, Date.now());
      if (!next) return prev;
      persistState(next);
      soundEngine.playCelebration();
      showToast('⚡ בוסט טורבו x2 הופעל ל-2 דקות!');
      return next;
    });
  }, [showToast]);

  const handleBuyOrUpgradePet = useCallback(
    (petId: PetId) => {
      setState((prev) => {
        const wasOwned = (prev.ownedPets[petId] || 0) > 0;
        const next = buyOrUpgradePet(prev, petId);
        if (!next) return prev;
        persistState(next);
        const def = PETS.find((p) => p.id === petId);
        if (wasOwned) {
          soundEngine.playUpgrade();
          if (def) showToast(`🐾 ${def.name} "${def.nickname}" עלה לרמה ${next.ownedPets[petId]}!`);
        } else {
          soundEngine.playCelebration();
          triggerConfetti();
          if (def) showToast(`🎉 אימצת את ${def.name} "${def.nickname}"! לחץ עליו על הבמה לליטוף!`);
        }
        return next;
      });
    },
    [showToast, triggerConfetti]
  );

  const handleSelectActivePet = useCallback(
    (petId: PetId) => {
      setState((prev) => {
        const next = selectActivePet(prev, petId);
        if (!next) return prev;
        persistState(next);
        soundEngine.playPop();
        const def = PETS.find((p) => p.id === petId);
        if (def) showToast(`🐾 ${def.name} "${def.nickname}" מתרוצץ עכשיו בפיצרייה!`);
        return next;
      });
    },
    [showToast]
  );

  const handleCuddlePet = useCallback(() => {
    const now = Date.now();
    const res = cuddleActivePet(stateRef.current, now);
    setPetJoyKey((k) => k + 1);
    if (!res) {
      soundEngine.playPop();
      showToast('❤️ חיית המחמד מאושרת! חזור ללטף בעוד כמה שניות לבונוס מטבעות');
      return;
    }
    setState(res.nextState);
    persistState(res.nextState);
    soundEngine.playPetCuddle();
    spawnFloatingCoin(`+${formatNumber(res.bonusCoins)} ❤️`, true);
    showToast(`🐾 ליטוף מתוק! קיבלת +${formatNumber(res.bonusCoins)} 🪙 ומד המסיבה עלה!`);
  }, [showToast, spawnFloatingCoin]);

  const handleBuyRobotHat = useCallback(
    (hatId: RobotHatId) => {
      setState((prev) => {
        const next = buyRobotHat(prev, hatId);
        if (!next) return prev;
        persistState(next);
        soundEngine.playHatEquip();
        triggerConfetti();
        const def = ROBOT_HATS.find((h) => h.id === hatId);
        if (def) showToast(`🎩 כל הרובוטים לובשים עכשיו את ${def.name}!`);
        return next;
      });
    },
    [showToast, triggerConfetti]
  );

  const handleEquipRobotHat = useCallback(
    (hatId: RobotHatId | null) => {
      setState((prev) => {
        const next = equipRobotHat(prev, hatId);
        if (!next) return prev;
        persistState(next);
        soundEngine.playHatEquip();
        if (hatId) {
          const def = ROBOT_HATS.find((h) => h.id === hatId);
          if (def) showToast(`🎩 הצוות לובש כעת: ${def.name}!`);
        } else {
          showToast('הכובע הוסר מצוות הרובוטים');
        }
        return next;
      });
    },
    [showToast]
  );

  const handleActivateFever = useCallback(() => {
    const now = Date.now();
    const res = activatePizzaFever(stateRef.current, now);
    if (!res) return;
    setState(res.nextState);
    persistState(res.nextState);
    soundEngine.playFeverStart();
    triggerConfetti();
    showToast(
      res.awardedTicket
        ? '🎉 מסיבת פיצה x3 החלה! וגם זכית בכרטיס בונוס לגלגל המזל! 🎟️'
        : '🎉 מסיבת פיצה x3 החלה! כל הרווחים משולשים ל-15 שניות!'
    );
  }, [showToast, triggerConfetti]);

  const pendingWheelStateRef = useRef<GameState | null>(null);

  const handleWheelSpin = useCallback((): WheelSpinResult | null => {
    const now = Date.now();
    const outcome = spinLuckyWheel(stateRef.current, now);
    if (!outcome) return null;
    pendingWheelStateRef.current = outcome.nextState;
    return outcome.result;
  }, []);

  const handleWheelSpinFinished = useCallback(
    (result: WheelSpinResult) => {
      const next = pendingWheelStateRef.current;
      pendingWheelStateRef.current = null;
      if (next) {
        setState(next);
        persistState(next);
      }
      if (result.triggeredFever) {
        soundEngine.playFeverStart();
      } else {
        soundEngine.playCelebration();
      }
      triggerConfetti();
      showToast(`🎡 גלגל המזל: ${result.headline}`);
    },
    [showToast, triggerConfetti]
  );

  const handleCollectOffline = useCallback(() => {
    if (!offlineReport) return;
    const earned = offlineReport.coinsEarned;
    setState((prev) => {
      const next: GameState = {
        ...prev,
        coins: prev.coins + earned,
        totalCoinsEarned: prev.totalCoinsEarned + earned,
        lastSavedAt: Date.now(),
      };
      persistState(next);
      return next;
    });
    soundEngine.playCelebration();
    triggerConfetti();
    setOfflineReport(null);
  }, [offlineReport, triggerConfetti]);

  const handleClaimDaily = useCallback(() => {
    const res = claimDailyChest(stateRef.current, Date.now());
    if (!res) return;
    setState(res.nextState);
    persistState(res.nextState);
    setJustClaimedDaily(res.reward);
    soundEngine.playCelebration();
    triggerConfetti();
  }, [triggerConfetti]);

  const handleClaimMission = useCallback(
    (missionId: string) => {
      setState((prev) => {
        const next = claimMissionReward(prev, missionId);
        if (!next) return prev;
        persistState(next);
        soundEngine.playCoin();
        triggerConfetti();
        return next;
      });
    },
    [triggerConfetti]
  );

  const handleClaimTrophy = useCallback(
    (trophyId: string) => {
      setState((prev) => {
        const next = claimTrophyReward(prev, trophyId);
        if (!next) return prev;
        persistState(next);
        soundEngine.playCelebration();
        triggerConfetti();
        return next;
      });
    },
    [triggerConfetti]
  );

  const handleSelectTitle = useCallback(
    (trophyId: string) => {
      setState((prev) => {
        const next = selectChefTitle(prev, trophyId);
        if (!next) return prev;
        persistState(next);
        soundEngine.playPop();
        const def = TROPHIES.find((t) => t.id === trophyId);
        if (def) showToast(`👨‍🍳 התואר החדש שלך: ${def.chefTitle}`);
        return next;
      });
    },
    [showToast]
  );

  const handleStartMushroomGame = useCallback(() => {
    soundEngine.playPop();
    setMushroomCartEndsAt(0);
    mushroomTimerRef.current = MUSHROOM_INTERVAL_SECONDS;
    setActiveModal('mushroom');
  }, []);

  const handleCompleteMushroomGame = useCallback(
    (result: MushroomGameResult) => {
      setActiveModal('none');
      if (result.caughtCount > 0) {
        setState((prev) => {
          const next = applyMushroomGameResult(prev, result, Date.now());
          persistState(next);
          return next;
        });
        soundEngine.playCelebration();
        triggerConfetti();
        showToast(
          `🍄 תפסת ${result.caughtCount} פטריות! זכית ב-+${result.rewardDiamonds} 💎 ו-+${formatNumber(result.rewardCoins)} 🪙!`
        );
      }
    },
    [showToast, triggerConfetti]
  );

  const handleToggleMute = useCallback(() => {
    setState((prev) => {
      const next = { ...prev, muted: !prev.muted };
      persistState(next);
      return next;
    });
  }, []);

  const handleImportCode = useCallback(
    (code: string): boolean => {
      const decoded = decodeSaveCode(code, Date.now());
      if (!decoded) return false;
      setState(decoded);
      persistState(decoded);
      unlockedTrophyIdsRef.current = new Set(
        TROPHIES.filter((t) => t.check(decoded)).map((t) => t.id)
      );
      const worldUnlocked = getUnlockedRecipesForWorld(decoded, decoded.activeWorldId);
      setWantedRecipe(worldUnlocked[worldUnlocked.length - 1] || 'margherita');
      soundEngine.playCelebration();
      triggerConfetti();
      return true;
    },
    [triggerConfetti]
  );

  const handleResetGame = useCallback(() => {
    const fresh = createInitialGameState(Date.now());
    setState(fresh);
    persistState(fresh);
    unlockedTrophyIdsRef.current = new Set();
    setComboStreak(0);
    setComboTimerMs(0);
    setVipOrder(null);
    setMushroomCartEndsAt(0);
    setWantedRecipe('margherita');
    setJustClaimedDaily(null);
    showToast('הפיצרייה אופסה – התחלה חדשה וטעימה!');
  }, [showToast]);

  const currentCustomer = CUSTOMERS[customerIdx % CUSTOMERS.length];
  const passiveCps = getPassiveCps(state, nowMs);
  const comboMult = getComboMultiplier(comboStreak);
  const clickValue = getBakeCoinValue(state, comboMult, nowMs, false);
  const ovenChargeStep = state.totalPizzasBaked % 10;
  const boostSecondsLeft = Math.max(0, Math.ceil((state.boostEndsAt - nowMs) / 1000));
  const feverSecondsLeft = Math.max(0, Math.ceil((state.feverEndsAt - nowMs) / 1000));
  const feverActive = isFeverActive(state, nowMs);
  const feverReady = canActivatePizzaFever(state, nowMs);
  const canCuddleActivePet = canCuddlePet(state, nowMs);
  const vipSecondsLeft = vipOrder ? Math.max(0, Math.ceil((vipOrder.endsAt - nowMs) / 1000)) : 0;
  const mushroomCartSecondsLeft =
    mushroomCartEndsAt > nowMs ? Math.ceil((mushroomCartEndsAt - nowMs) / 1000) : 0;

  const activeWorld = getWorldDef(state.activeWorldId);
  const unlockableWorldsCount = getUnlockableWorldsCount(state);
  const dailyReady = canClaimDailyChest(state, nowMs);
  const wheelReady = canSpinWheelFree(state, nowMs) || state.bonusWheelTickets > 0;
  const claimableMissionsCount = state.missions.filter(
    (m) => !m.claimed && m.progress >= m.target
  ).length;
  const claimableTrophiesCount = TROPHIES.filter(
    (t) => t.check(state) && !state.claimedTrophies.includes(t.id)
  ).length;

  return (
    <div className="min-h-[100dvh] lg:h-screen lg:overflow-hidden flex flex-col bg-[#FFF6E5] text-[#2B1B17]">
      {/* Title Screen */}
      {screen === 'title' && (
        <TitleScreen
          state={state}
          hasExistingProgress={initialLoad.hasExistingProgress}
          onStart={() => {
            soundEngine.playPop();
            setScreen('playing');
          }}
        />
      )}

      {/* World-Matched Top Game HUD */}
      <header className="sticky top-0 lg:static shrink-0 bg-[#FFFDF7] border-b-[3px] border-[#2B1B17] px-2.5 sm:px-5 py-1.5 sm:py-2 z-30">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-2 sm:gap-4">
          {/* Currencies Cluster (Right in RTL) */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {/* Coins + CPS */}
            <div
              data-testid="hud-coins"
              className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-2xl bg-[#FEF3C7] border-2 border-[#D97706]"
            >
              <CoinIcon className="w-5 h-5 sm:w-7 sm:h-7 shrink-0" />
              <div className="leading-tight">
                <div className="font-display font-black text-sm sm:text-xl text-[#2B1B17] tabular-nums">
                  {formatNumber(state.coins)}
                </div>
                <div className="text-[10px] sm:text-[11px] font-bold text-[#92400E] tabular-nums whitespace-nowrap">
                  <span dir="ltr">+{formatNumber(passiveCps)}</span>/שנ׳
                </div>
              </div>
            </div>

            {/* Pizza Diamonds */}
            <div
              data-testid="hud-diamonds"
              className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-2xl bg-[#E0F2FE] border-2 border-[#0284C7]"
            >
              <DiamondIcon className="w-4 h-4 sm:w-6 sm:h-6 shrink-0" />
              <span className="font-display font-black text-sm sm:text-lg text-[#0C4A6E] tabular-nums">
                {formatNumber(state.diamonds)}
              </span>
            </div>
          </div>

          {/* Utility & Retention Action Controls (Left in RTL) */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Desktop-only Retention & World Map Buttons (on mobile they live in bottom dock + stage switcher!) */}
            <div className="hidden lg:flex items-center gap-1.5 xl:gap-2">
              <button
                type="button"
                data-testid="desktop-worlds-btn"
                onClick={() => {
                  soundEngine.playPop();
                  setActiveModal('world_map');
                }}
                aria-label="מפת העולמות והמסעדות"
                className={`relative min-h-[44px] px-2.5 xl:px-3 rounded-2xl border-2 font-display font-extrabold text-xs xl:text-sm flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                  unlockableWorldsCount > 0
                    ? 'bg-[#DCFCE7] hover:bg-[#BBF7D0] text-[#14532D] border-[#16A34A]'
                    : 'bg-[#E0F2FE] hover:bg-[#BAE6FD] text-[#0C4A6E] border-[#0284C7]'
                }`}
              >
                <Globe2 className="w-4 h-4 xl:w-5 xl:h-5 text-[#0284C7] shrink-0" />
                <span>
                  עולמות ({state.unlockedWorlds.length}/{WORLDS.length})
                </span>
                {unlockableWorldsCount > 0 && (
                  <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full bg-[#16A34A] text-white text-[11px] font-black tabular-nums">
                    +{unlockableWorldsCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playPop();
                  setJustClaimedDaily(null);
                  setActiveModal('daily');
                }}
                aria-label="תיבת המתנה היומית"
                className={`relative min-h-[44px] px-3 rounded-2xl border-2 font-display font-extrabold text-sm flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                  dailyReady
                    ? 'bg-[#FEF08A] hover:bg-[#FDE047] text-[#2B1B17] border-[#92400E]'
                    : 'bg-[#FFF9EB] hover:bg-[#FFE9C2] text-[#2B1B17] border-[#2B1B17]'
                }`}
              >
                <Gift className="w-5 h-5 text-[#E53935]" />
                <span>מתנה יומית</span>
                {dailyReady && (
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#E53935] text-white text-[11px] font-black">
                    !
                  </span>
                )}
              </button>

              <button
                type="button"
                data-testid="desktop-wheel-btn"
                onClick={() => {
                  soundEngine.playPop();
                  setActiveModal('wheel');
                }}
                aria-label="גלגל המזל היומי"
                className={`relative min-h-[44px] px-3 rounded-2xl border-2 font-display font-extrabold text-sm flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                  wheelReady
                    ? 'bg-[#F3E8FF] hover:bg-[#E9D5FF] text-[#4C1D95] border-[#7C3AED]'
                    : 'bg-[#FFF9EB] hover:bg-[#FFE9C2] text-[#2B1B17] border-[#2B1B17]'
                }`}
              >
                <Sparkles className="w-5 h-5 text-[#9333EA]" />
                <span>גלגל מזל</span>
                {wheelReady && (
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#9333EA] text-white text-[11px] font-black">
                    !
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playPop();
                  setActiveModal('missions');
                }}
                aria-label="משימות יומיות"
                className="relative min-h-[44px] px-3 rounded-2xl bg-[#FFF9EB] hover:bg-[#FFE9C2] text-[#2B1B17] border-2 border-[#2B1B17] font-display font-extrabold text-sm flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <Target className="w-5 h-5 text-[#EA580C]" />
                <span>משימות</span>
                {claimableMissionsCount > 0 && (
                  <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full bg-[#16A34A] text-white text-[11px] font-black tabular-nums">
                    {claimableMissionsCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playPop();
                  setActiveModal('collection');
                }}
                aria-label="גביעים וספר הפיצות"
                className="relative min-h-[44px] px-3 rounded-2xl bg-[#FFF9EB] hover:bg-[#FFE9C2] text-[#2B1B17] border-2 border-[#2B1B17] font-display font-extrabold text-sm flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <Trophy className="w-5 h-5 text-[#D97706]" />
                <span>גביעים ואוסף</span>
                {claimableTrophiesCount > 0 && (
                  <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full bg-[#F59E0B] text-white text-[11px] font-black tabular-nums">
                    {claimableTrophiesCount}
                  </span>
                )}
              </button>
            </div>

            {/* Permanent Mute Toggle */}
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={state.muted ? 'הפעל צלילים' : 'השתק צלילים'}
              title={state.muted ? 'הפעל צלילים' : 'השתק צלילים'}
              className={`w-10 h-10 sm:w-11 sm:h-11 rounded-2xl border-2 flex items-center justify-center cursor-pointer transition-colors ${
                state.muted
                  ? 'bg-[#FEE2E2] text-[#B91C1C] border-[#DC2626]'
                  : 'bg-[#FFF9EB] hover:bg-[#FFE9C2] text-[#2B1B17] border-[#2B1B17]'
              }`}
            >
              {state.muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>

            {/* Settings Gear Button */}
            <button
              type="button"
              onClick={() => {
                soundEngine.playPop();
                setActiveModal('settings');
              }}
              aria-label="הגדרות וקוד שמירה"
              title="הגדרות וקוד שמירה"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#FFF9EB] hover:bg-[#FFE9C2] text-[#2B1B17] border-2 border-[#2B1B17] flex items-center justify-center cursor-pointer transition-colors"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Playfield (extra bottom padding on mobile for fixed thumb dock) */}
      <main className="flex-1 min-h-0 max-w-[1440px] w-full mx-auto p-2.5 sm:p-4 pb-20 lg:pb-4 grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-4">
        {/* PRIMARY STAGE + BAKE DOCK (Right 7 columns in RTL) */}
        <div className="lg:col-span-7 flex flex-col gap-2.5 sm:gap-3 min-h-0">
          {/* Live Pizzeria Visual Stage */}
          <div className="flex-1 min-h-[272px] sm:min-h-[340px]">
            <PizzeriaStage
              state={state}
              currentCustomer={currentCustomer}
              wantedRecipe={wantedRecipe}
              customerJoyKey={customerJoyKey}
              vipOrder={vipOrder}
              vipSecondsLeft={vipSecondsLeft}
              onVipClick={handleBakePizza}
              mushroomCartSecondsLeft={mushroomCartSecondsLeft}
              onStartMushroomGame={handleStartMushroomGame}
              feverSecondsLeft={feverSecondsLeft}
              canCuddleActivePet={canCuddleActivePet}
              petJoyKey={petJoyKey}
              onCuddlePet={handleCuddlePet}
              onOpenWorldMap={() => {
                soundEngine.playPop();
                setActiveModal('world_map');
              }}
              unlockableWorldsCount={unlockableWorldsCount}
              floatingPopups={floatingPopups}
              confetti={confetti}
              ovenFlash={ovenFlash}
            />
          </div>

          {/* Active Baking Dock: Meters + Fever Party CTA + Giant Tactile "אפה פיצה!" Button */}
          <div className="shrink-0 bg-[#FFFDF7] rounded-3xl border-[3px] border-[#2B1B17] p-2.5 sm:p-4 shadow-md space-y-2.5 sm:space-y-3">
            {/* Baking Progress Bar + Combo Flame Meter + Pizza Party Fever Meter */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {/* Oven Heat / Golden Burst Bar */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[10px] sm:text-xs font-display font-extrabold text-[#6B4E42]">
                  <span className="truncate">🔥 זהובה x3</span>
                  <span className="tabular-nums text-[#2B1B17] shrink-0">{ovenChargeStep}/10</span>
                </div>
                <div className="w-full h-3 sm:h-3.5 rounded-full bg-[#F3E5CE] border-2 border-[#2B1B17] overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-l from-[#FACC15] to-[#EA580C] transition-transform duration-150 origin-right"
                    style={{ transform: `scaleX(${Math.max(0.04, ovenChargeStep / 10)})` }}
                  />
                </div>
              </div>

              {/* Combo Streak Meter */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[10px] sm:text-xs font-display font-extrabold">
                  <span className="flex items-center gap-0.5 text-[#2B1B17] truncate">
                    <FlameIcon
                      className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${comboMult > 1 ? 'animate-flame' : 'opacity-60'}`}
                    />
                    <span className="truncate">רצף</span>
                  </span>
                  <span
                    data-testid="combo-multiplier"
                    className={`tabular-nums font-black shrink-0 ${
                      comboMult === 3
                        ? 'text-[#DC2626]'
                        : comboMult === 2
                          ? 'text-[#EA580C]'
                          : 'text-[#6B4E42]'
                    }`}
                  >
                    {comboMult === 3 ? 'x3!' : comboMult === 2 ? 'x2' : 'x1'}
                  </span>
                </div>
                <div className="w-full h-3 sm:h-3.5 rounded-full bg-[#F3E5CE] border-2 border-[#2B1B17] overflow-hidden">
                  <div
                    className={`h-full transition-transform duration-150 origin-right ${
                      comboMult === 3
                        ? 'bg-[#DC2626]'
                        : comboMult === 2
                          ? 'bg-[#F97316]'
                          : 'bg-[#F59E0B]'
                    }`}
                    style={{
                      transform: `scaleX(${comboTimerMs > 0 ? Math.min(1, comboStreak / 12) : 0})`,
                    }}
                  />
                </div>
              </div>

              {/* Pizza Party Fever Meter */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[10px] sm:text-xs font-display font-extrabold">
                  <span className="truncate text-[#6B21A8]">🎉 מסיבה</span>
                  <span
                    data-testid="fever-meter-value"
                    className="tabular-nums font-black text-[#7C3AED] shrink-0"
                  >
                    {feverActive ? `${feverSecondsLeft}שנ׳` : `${state.feverCharge}%`}
                  </span>
                </div>
                <div className="w-full h-3 sm:h-3.5 rounded-full bg-[#F3E8FF] border-2 border-[#2B1B17] overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-l from-[#EC4899] via-[#A855F7] to-[#FACC15] transition-transform duration-150 origin-right"
                    style={{
                      transform: `scaleX(${
                        feverActive
                          ? Math.max(0.05, feverSecondsLeft / 15)
                          : Math.max(0.04, state.feverCharge / FEVER_MAX_CHARGE)
                      })`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Celebratory Fever Launch Button (appears when charged to 100%) */}
            {feverReady && (
              <button
                type="button"
                data-testid="activate-fever-btn"
                onClick={handleActivateFever}
                className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-l from-[#9333EA] via-[#EC4899] to-[#F59E0B] text-white border-[3px] border-[#2B1B17] font-display font-black text-base sm:text-lg btn-tactile cursor-pointer flex items-center justify-center gap-2"
              >
                <span>🎉 מד המסיבה מלא! הפעל {activeWorld.feverTitle}!</span>
              </button>
            )}

            {/* Giant Tactile Cook CTA Button (adapts verb & emoji to active restaurant world!) */}
            <button
              type="button"
              data-testid="bake-pizza-btn"
              onClick={handleBakePizza}
              className={`w-full py-3 sm:py-4 px-5 sm:px-6 rounded-2xl text-white border-[3px] border-[#2B1B17] btn-bake cursor-pointer flex items-center justify-between gap-3 ${
                feverActive
                  ? 'bg-gradient-to-l from-[#9333EA] via-[#E53935] to-[#EA580C]'
                  : 'bg-[#E53935] hover:bg-[#D32F2F]'
              }`}
            >
              <span className="font-display font-black text-xl sm:text-3xl flex items-center gap-2">
                <span>{feverActive ? activeWorld.feverTitle : activeWorld.cookVerb}</span>
                <span aria-hidden="true">{feverActive ? '🎉' : activeWorld.emoji}</span>
              </span>
              <span className="px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-xl bg-[#991B1B]/65 border border-white/30 font-display font-black text-base sm:text-lg tabular-nums flex items-center gap-1.5">
                <span dir="ltr">+{formatNumber(clickValue)}</span>
                <CoinIcon className="w-5 h-5" />
              </span>
            </button>
          </div>
        </div>

        {/* UPGRADES & AUTOMATION SHOP (Left 5 columns in RTL) */}
        <div className="lg:col-span-5 min-h-[380px] lg:min-h-0">
          <ShopPanel
            state={state}
            activeTab={activeTab}
            onSelectTab={(tab) => {
              soundEngine.playPop();
              setActiveTab(tab);
            }}
            onBuyRobot={handleBuyRobot}
            onBuyRecipe={handleBuyRecipe}
            onBuyDecor={handleBuyDecor}
            onUpgradeBranch={handleUpgradeBranch}
            onActivateBoost={handleActivateBoost}
            onBuyOrUpgradePet={handleBuyOrUpgradePet}
            onSelectActivePet={handleSelectActivePet}
            onBuyRobotHat={handleBuyRobotHat}
            onEquipRobotHat={handleEquipRobotHat}
            onOpenWorldMap={() => {
              soundEngine.playPop();
              setActiveModal('world_map');
            }}
            boostSecondsLeft={boostSecondsLeft}
          />
        </div>
      </main>

      {/* NATIVE MOBILE BOTTOM THUMB BAR (< 1024px) — 4 balanced thumb buttons */}
      <nav
        aria-label="תפריט פרסים וגביעים לנייד"
        data-testid="mobile-bottom-bar"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FFFDF7] border-t-[3px] border-[#2B1B17] px-2 py-1.5"
      >
        <div className="grid grid-cols-4 gap-1.5 max-w-md mx-auto">
          <button
            type="button"
            onClick={() => {
              soundEngine.playPop();
              setJustClaimedDaily(null);
              setActiveModal('daily');
            }}
            aria-label="תיבת המתנה היומית"
            className={`relative min-h-[44px] px-1.5 rounded-xl border-2 font-display font-extrabold text-[11px] flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer ${
              dailyReady
                ? 'bg-[#FEF08A] text-[#2B1B17] border-[#92400E]'
                : 'bg-[#FFF9EB] text-[#2B1B17] border-[#2B1B17]'
            }`}
          >
            <Gift className="w-4 h-4 text-[#E53935] shrink-0" />
            <span>מתנה</span>
            {dailyReady && (
              <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#E53935] text-white text-[10px] font-black">
                !
              </span>
            )}
          </button>

          <button
            type="button"
            data-testid="mobile-wheel-btn"
            onClick={() => {
              soundEngine.playPop();
              setActiveModal('wheel');
            }}
            aria-label="גלגל המזל היומי"
            className={`relative min-h-[44px] px-1.5 rounded-xl border-2 font-display font-extrabold text-[11px] flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer ${
              wheelReady
                ? 'bg-[#F3E8FF] text-[#4C1D95] border-[#7C3AED]'
                : 'bg-[#FFF9EB] text-[#2B1B17] border-[#2B1B17]'
            }`}
          >
            <Sparkles className="w-4 h-4 text-[#9333EA] shrink-0" />
            <span>גלגל</span>
            {wheelReady && (
              <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#9333EA] text-white text-[10px] font-black">
                !
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playPop();
              setActiveModal('missions');
            }}
            aria-label="משימות יומיות"
            className="relative min-h-[44px] px-1.5 rounded-xl bg-[#FFF9EB] text-[#2B1B17] border-2 border-[#2B1B17] font-display font-extrabold text-[11px] flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer"
          >
            <Target className="w-4 h-4 text-[#EA580C] shrink-0" />
            <span>משימות</span>
            {claimableMissionsCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[16px] h-4 px-1 rounded-full bg-[#16A34A] text-white text-[10px] font-black tabular-nums">
                {claimableMissionsCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playPop();
              setActiveModal('collection');
            }}
            aria-label="גביעים וספר הפיצות"
            className="relative min-h-[44px] px-1.5 rounded-xl bg-[#FFF9EB] text-[#2B1B17] border-2 border-[#2B1B17] font-display font-extrabold text-[11px] flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer"
          >
            <Trophy className="w-4 h-4 text-[#D97706] shrink-0" />
            <span>גביעים</span>
            {claimableTrophiesCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[16px] h-4 px-1 rounded-full bg-[#F59E0B] text-white text-[10px] font-black tabular-nums">
                {claimableTrophiesCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Cheerful Event Toast Banner */}
      {toastText && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 lg:bottom-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl bg-[#2B1B17] text-[#FEF08A] font-display font-extrabold text-xs sm:text-base shadow-xl border-2 border-[#FACC15] text-center max-w-[92vw]"
        >
          {toastText}
        </div>
      )}

      {/* Retention, Mini-Game & Utility Modals */}
      {screen === 'playing' && offlineReport && (
        <OfflineEarningsModal report={offlineReport} onCollect={handleCollectOffline} />
      )}

      {activeModal === 'world_map' && (
        <WorldMapModal
          state={state}
          onUnlockWorld={handleUnlockWorld}
          onSwitchWorld={handleSwitchWorld}
          onClose={() => setActiveModal('none')}
        />
      )}

      {activeModal === 'mushroom' && (
        <MushroomMiniGameModal state={state} onComplete={handleCompleteMushroomGame} />
      )}

      {activeModal === 'wheel' && (
        <LuckyWheelModal
          state={state}
          onSpin={handleWheelSpin}
          onSpinFinished={handleWheelSpinFinished}
          onClose={() => setActiveModal('none')}
        />
      )}

      {activeModal === 'daily' && (
        <DailyGiftModal
          state={state}
          justClaimedReward={justClaimedDaily}
          onClaim={handleClaimDaily}
          onClose={() => setActiveModal('none')}
        />
      )}

      {activeModal === 'missions' && (
        <MissionsModal
          state={state}
          onClaimMission={handleClaimMission}
          onClose={() => setActiveModal('none')}
        />
      )}

      {activeModal === 'collection' && (
        <CollectionModal
          state={state}
          initialTab="trophies"
          onClaimTrophy={handleClaimTrophy}
          onSelectTitle={handleSelectTitle}
          onClose={() => setActiveModal('none')}
        />
      )}

      {activeModal === 'settings' && (
        <SettingsModal
          state={state}
          onToggleMute={handleToggleMute}
          onImportCode={handleImportCode}
          onResetGame={handleResetGame}
          onClose={() => setActiveModal('none')}
        />
      )}
    </div>
  );
}
