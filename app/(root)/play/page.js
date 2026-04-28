"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { onSnapshot, doc, setDoc } from "firebase/firestore";
import { auth, db } from "../lib/firebase.js";

const SHOP_CARDS = [
  {
    id: "starter",
    name: "Starter Swipe",
    brand: "NeoBank",
    price: 100,
    multiplier: 2,
    cooldown: 3,
    accent: "from-amber-700 via-orange-500 to-stone-900",
    number: "•••• 2418",
    holder: "AroshX3",
    label: "2x Boost",
  },
  {
    id: "silver",
    name: "Silver Pulse",
    brand: "Pulse Card",
    price: 250,
    multiplier: 3,
    cooldown: 4,
    accent: "from-slate-500 via-slate-300 to-slate-800",
    number: "•••• 3802",
    holder: "AroshX3",
    label: "3x Boost",
  },
  {
    id: "gold",
    name: "Gold Horizon",
    brand: "Horizon Bank",
    price: 500,
    multiplier: 4,
    cooldown: 5,
    accent: "from-yellow-700 via-yellow-400 to-amber-900",
    number: "•••• 5910",
    holder: "AroshX3",
    label: "4x Boost",
  },
  {
    id: "platinum",
    name: "Platinum Neon",
    brand: "Neon Credit",
    price: 900,
    multiplier: 5,
    cooldown: 6,
    accent: "from-indigo-900 via-indigo-500 to-slate-950",
    number: "•••• 7744",
    holder: "AroshX3",
    label: "5x Boost",
  },
  {
    id: "bank",
    name: "Bank Credit",
    brand: "Bank Credit",
    price: 2000,
    multiplier: 8,
    cooldown: 8,
    accent: "from-sky-950 via-cyan-600 to-slate-950",
    number: "•••• 0001",
    holder: "AroshX3",
    label: "Final Card",
  },
];

const EVENTS = [
  { text: "Found money in old jeans 💰", value: 25 },
  { text: "Got surprise gift 🎁", value: 40 },
  { text: "Aced a test 📚", value: 60 },
  { text: "Freelance gig paid off 💻", value: 80 },
  { text: "Random cashback win 🤑", value: 30 },
  { text: "Friend treated you 🍔", value: 20 },
  { text: "Sold old stuff online 📦", value: 50 },
  { text: "Won small lottery 🎟️", value: 90 },
  { text: "Salary bonus 💼", value: 100 },
  { text: "Crypto went up 📈", value: 70 },
  { text: "Found discount deal 🏷️", value: 25 },
  { text: "Got free food sample at shop 🥤", value: 15 },
{ text: "Teacher forgot homework today 😌", value: 45 },
{ text: "Phone battery survived the whole day 🔋", value: 25 },
{ text: "Won a game without sweating 🎮", value: 55 },
{ text: "Friend paid back old debt 😎", value: 60 },
{ text: "Got upgraded seat/spot for free ✨", value: 50 },
{ text: "Lucky draw actually worked 🎯", value: 85 },
{ text: "Mom said 'no need to study today' 📖❌", value: 90 },
{ text: "Internet didn’t lag for once 🌐", value: 30 },
{ text: "Found extra fries at bottom of bag 🍟", value: 20 },
{ text: "No school assembly today 😭🔥", value: 70 },
{ text: "Got perfect timing for bus/train 🚌", value: 40 },
{ text: "Old app subscription got refunded 💳", value: 65 },
{ text: "Random kindness from stranger 🤝", value: 75 },
{ text: "Saved money by pure luck 🧠💰", value: 80 },
{ text: "Forgot password but remembered instantly 🧩", value: 35 },
{ text: "Found charger when panic started 🔌", value: 45 },
{ text: "Group project carried by others 😭📊", value: 50 },
{ text: "Got extra time in exam ⏳", value: 95 },
  { text: "Birthday money 🎂", value: 60 },
  { text: "Got scholarship 🎓", value: 120 },
  { text: "Side hustle success 🚀", value: 85 },
  { text: "Refund received 💳", value: 45 },
  { text: "Won a giveaway 🎉", value: 55 },
  { text: "Saved money cooking at home 🍳", value: 20 },
  { text: "Boss appreciated you 🙌", value: 35 },
  { text: "Tax refund surprise 🧾", value: 75 },
  { text: "Investment profit 💹", value: 95 },
  { text: "Phone screen cracked 📱", value: -70 },
  { text: "Lost your wallet 😭", value: -100 },
  { text: "Got scammed online 🧠💀", value: -120 },
  { text: "Unexpected bill 💸", value: -80 },
  { text: "Late fee penalty ⏰", value: -40 },
  { text: "Failed exam 📉", value: -60 },
  { text: "Bike repair needed 🚲", value: -50 },
  { text: "Laptop stopped working 💻", value: -150 },
  { text: "Medical expense 🤕", value: -110 },
  { text: "Friend didn’t pay back 😒", value: -70 },
  { text: "Lost online bet 🎲", value: -90 },
  { text: "Food delivery fail 🍕", value: -30 },
  { text: "Got fined 🚔", value: -100 },
  { text: "Subscription auto-renew 😡", value: -25 },
  { text: "Dropped your phone in water 💧", value: -130 },
  { text: "Stolen headphones 🎧", value: -45 },
  { text: "Missed opportunity 😬", value: -60 },
  { text: "Bad investment 📉", value: -140 },
  { text: "Transport strike 🚫", value: -35 },
  { text: "Power outage ruined work ⚡", value: -50 },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const formatMoney = (num) => {
  const abs = Math.abs(num);

  const formatWithSuffix = (value, suffix) => {
    const rounded = Math.round(value * 10) / 10;
    return `${Number.isInteger(rounded) ? rounded : rounded.toFixed(1)}${suffix}`;
  };

  if (abs >= 1_000_000) return formatWithSuffix(num / 1_000_000, "M");
  if (abs >= 1_000) return formatWithSuffix(num / 1_000, "K");
  return String(num);
};

export default function Page() {
  const [started, setStarted] = useState(false);
  const [dice, setDice] = useState(1);
  const [event, setEvent] = useState("...");
  const [money, setMoney] = useState(0);
  const [displayMoney, setDisplayMoney] = useState(0);
  const [rolling, setRolling] = useState(false);
  const [phase, setPhase] = useState("dice");
  const [round, setRound] = useState(1);
  const [logs, setLogs] = useState([]);
  const router = useRouter();
  const [cards, setCards] = useState(
    SHOP_CARDS.map((card) => ({
      ...card,
      owned: false,
      cooldownLeft: 0,
    })),
  );
  const [activeCardId, setActiveCardId] = useState(null);
  const [activeRoundMultiplier, setActiveRoundMultiplier] = useState(1);
  const [gameWon, setGameWon] = useState(false);
  const [floatingText, setFloatingText] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const [winAmount, setWinAmount] = useState(null);

  const moneyAnimRef = useRef(null);
  const floatingTimeoutRef = useRef(null);
  const sessionRef = useRef(0);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setCurrentUser(u);
    });

    return () => unsub();
  }, []);

  useEffect(() => {
    if (gameWon && currentUser) {
      saveBalance(money);
    }
  }, [gameWon]);

  useEffect(() => {
    if (!currentUser) return;

    const timeout = setTimeout(async () => {
      try {
        await setDoc(
          doc(db, "users", currentUser.uid),
          {
            balance: money,
            email: currentUser.email || "",
            updatedAt: Date.now(),
          },
          { merge: true },
        );
      } catch (err) {
        console.log(err);
      }
    }, 800);

    return () => clearTimeout(timeout);
  }, [money, currentUser]);

  useEffect(() => {
    cancelAnimationFrame(moneyAnimRef.current);

    const from = displayMoney;
    const to = money;
    const duration = 700;
    const start = performance.now();

    const animate = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextValue = Math.round(from + (to - from) * eased);

      setDisplayMoney(nextValue);

      if (progress < 1) {
        moneyAnimRef.current = requestAnimationFrame(animate);
      }
    };

    moneyAnimRef.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(moneyAnimRef.current);
  }, [money, displayMoney]);

  const showFloatingText = (text) => {
    clearTimeout(floatingTimeoutRef.current);
    setFloatingText(text);

    floatingTimeoutRef.current = setTimeout(() => {
      setFloatingText("");
    }, 900);
  };

  const addMoney = (amount, label) => {
    setMoney((prev) => prev + amount);
    setLogs((prev) => [label, ...prev]);
    showFloatingText(amount > 0 ? `+ $${amount}` : `- $${Math.abs(amount)}`);
  };

const saveBalance = async (finalBalance) => {
  if (!currentUser) return;

  await setDoc(
    doc(db, "users", currentUser.uid),
    {
      balance: finalBalance,
      email: currentUser.email || "",
      updatedAt: Date.now(),
    },
    { merge: true },
  );
};

  const buyCard = (card) => {
    if (rolling || gameWon) return;
    if (money < card.price) return;
    if (cards.find((c) => c.id === card.id)?.owned) return;

    setMoney((prev) => prev - card.price);
    setCards((prev) =>
      prev.map((c) => (c.id === card.id ? { ...c, owned: true } : c)),
    );
    setLogs((prev) => [`💳 Bought ${card.name} (-$${card.price})`, ...prev]);
    showFloatingText(`- $${card.price}`);
  };

  const useCard = (card) => {
    if (rolling || gameWon) return;
    if (phase !== "dice") return;
    if (!card.owned || card.cooldownLeft > 0) return;
    if (activeCardId) return;

    setActiveCardId(card.id);
    setActiveRoundMultiplier(card.multiplier);

    setCards((prev) =>
      prev.map((c) =>
        c.id === card.id ? { ...c, cooldownLeft: c.cooldown + 1 } : c,
      ),
    );

    setLogs((prev) => [
      `🃏 Activated ${card.name} — x${card.multiplier} for this round`,
      ...prev,
    ]);
  };

  const rollDice = async () => {
    if (rolling || phase !== "dice" || gameWon) return;

    const session = sessionRef.current;
    setRolling(true);

    let speed = 70;
    const endAt = performance.now() + (1400 + Math.random() * 700);

    while (performance.now() < endAt) {
      if (session !== sessionRef.current) return;

      setDice(Math.floor(Math.random() * 6) + 1);
      await sleep(speed);
      speed = Math.min(170, speed + 10);
    }

    if (session !== sessionRef.current) return;

    const finalRoll = Math.floor(Math.random() * 6) + 1;
    const gain = finalRoll * 10 * activeRoundMultiplier;

    setDice(finalRoll);
    addMoney(
      gain,
      `🎲 Dice: ${finalRoll} → +$${gain}${
        activeRoundMultiplier > 1 ? ` (x${activeRoundMultiplier})` : ""
      }`,
    );

    setRolling(false);
    setPhase("event");
  };

  const rollEvent = async () => {
    if (rolling || phase !== "event" || gameWon) return;

    const session = sessionRef.current;
    setRolling(true);

    let speed = 65;
    const endAt = performance.now() + (1500 + Math.random() * 700);

    while (performance.now() < endAt) {
      if (session !== sessionRef.current) return;

      const rand = EVENTS[Math.floor(Math.random() * EVENTS.length)];
      setEvent(rand.text);
      await sleep(speed);
      speed = Math.min(170, speed + 10);
    }

    if (session !== sessionRef.current) return;

    const finalEvent = EVENTS[Math.floor(Math.random() * EVENTS.length)];
    const finalValue = finalEvent.value * activeRoundMultiplier;
    const nextMoney = money + finalValue;

    setEvent(finalEvent.text);
    addMoney(
      finalValue,
      `⚡ ${finalEvent.text} → ${
        finalValue > 0 ? "+" : ""
      }$${Math.abs(finalValue)}${
        activeRoundMultiplier > 1 ? ` (x${activeRoundMultiplier})` : ""
      }`,
    );

    setLogs((prev) => [`🏁 Round ${round} complete`, ...prev]);

    setCards((prev) =>
      prev.map((card) =>
        card.cooldownLeft > 0
          ? { ...card, cooldownLeft: card.cooldownLeft - 1 }
          : card,
      ),
    );

if (activeCardId === "bank") {
  setGameWon(true);
  setWinAmount(nextMoney);

  if (currentUser) {
    try {
      await saveBalance(money);

      setLogs((prev) => [`🏆 Saved $${nextMoney} to your account`, ...prev]);

      setTimeout(() => {
        router.push("/leaderboard");
      }, 1500);
    } catch (error) {
      console.log(error);
      setLogs((prev) => ["⚠️ Failed to save balance", ...prev]);
    }
  } else {
    setLogs((prev) => ["🔒 Login to save your progress", ...prev]);

    setTimeout(() => {
      router.push("/login");
    }, 1500);
  }
}

    setActiveCardId(null);
    setActiveRoundMultiplier(1);
    setRound((prev) => prev + 1);
    setRolling(false);
    setPhase("dice");
  };

  const resetGame = () => {
    sessionRef.current += 1;
    clearTimeout(floatingTimeoutRef.current);
    cancelAnimationFrame(moneyAnimRef.current);

    setStarted(false);
    setDice(1);
    setEvent("...");
    setMoney(0);
    setDisplayMoney(0);
    setRolling(false);
    setPhase("dice");
    setRound(1);
    setLogs([]);
    setCards(
      SHOP_CARDS.map((card) => ({
        ...card,
        owned: false,
        cooldownLeft: 0,
      })),
    );
    setActiveCardId(null);
    setActiveRoundMultiplier(1);
    setGameWon(false);
    setWinAmount(null);
    setFloatingText("");
  };

  const activeCard = cards.find((c) => c.id === activeCardId);

  return (
    <section className="relative min-h-screen bg-[#1f1f1f] px-4 pt-10 text-white">
      <div className="mx-auto max-w-5xl">
        {floatingText && (
          <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
            <div className="rounded-2xl border border-white/10 bg-black/70 px-6 py-4 text-2xl font-bold tracking-wide shadow-2xl backdrop-blur-sm">
              {floatingText}
            </div>
          </div>
        )}

        {!started && (
          <div className="text-center">
            <h3 className="text-lg font-semibold sm:text-2xl">
              Ready to play?
            </h3>

            <button
              onClick={() => setStarted(true)}
              className="mt-6 border border-yellow-500 px-6 py-3 text-yellow-500 transition hover:bg-yellow-500 hover:text-black"
            >
              Play Round
            </button>
          </div>
        )}

        {started && (
          <>
            {gameWon && (
              <div className="mb-6 rounded-2xl border border-yellow-500/40 bg-yellow-500/10 p-5 text-center">
                <h2 className="text-2xl font-bold text-yellow-300">
                  You got Bank Credit 🏆
                </h2>
                <p className="mt-2 text-sm text-yellow-100/80">
                  {winAmount !== null
                    ? `You earned ${formatMoney(winAmount)} in total.`
                    : "Game over. You beat the bank."}
                </p>
              </div>
            )}

            <div className="mb-6 text-center">
              <h3 className="text-xl font-bold text-green-400">
                ${formatMoney(displayMoney)}
              </h3>
              <p className="text-xs text-gray-400">
                Round {round} • Next step:{" "}
                <span className="text-white">
                  {phase === "dice" ? "Roll Dice" : "Roll Event"}
                </span>
              </p>
              {activeCard && (
                <p className="mt-2 text-xs text-cyan-300">
                  Active card: {activeCard.name} x{activeCard.multiplier}
                </p>
              )}
            </div>

            <div className="border border-gray-700 bg-[#2a2a2a] p-6 shadow-lg">
              <div className="flex flex-col items-center justify-around gap-10 sm:flex-row">
                <div className="text-center">
                  <h4 className="text-yellow-400">Dice</h4>
                  <div className="mt-2 bg-black px-10 py-3 text-4xl">
                    {dice}
                  </div>
                </div>

                <div className="text-center">
                  <h4 className="text-green-400">Event</h4>
                  <div className="mt-2 bg-black px-6 py-3 text-sm">{event}</div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <button
                onClick={rollDice}
                disabled={rolling || phase !== "dice" || gameWon}
                className="border px-6 py-3 transition hover:bg-yellow-500 hover:text-black disabled:opacity-30"
              >
                {rolling && phase === "dice"
                  ? "Rolling Dice..."
                  : "Roll Dice 🎲"}
              </button>

              <button
                onClick={rollEvent}
                disabled={rolling || phase !== "event" || gameWon}
                className="border px-6 py-3 transition hover:bg-green-500 hover:text-black disabled:opacity-30"
              >
                {rolling && phase === "event"
                  ? "Rolling Event..."
                  : "Roll Event ⚡"}
              </button>

              <button
                onClick={resetGame}
                className="border border-red-500 px-6 py-3 text-red-400 transition hover:bg-red-500 hover:text-white"
              >
                Reset 💀
              </button>
            </div>

            <div className="mt-10 border border-gray-700 bg-[#262626] p-5">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-semibold text-purple-300">Credit Cards</h3>
                <p className="text-xs text-gray-400">
                  Buy once, then reuse after cooldown rounds
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {cards.map((card) => {
                  const readyToUse = card.owned && card.cooldownLeft === 0;
                  const isLocked = !card.owned;
                  const isFinal = card.id === "bank";

                  return (
                    <div
                      key={card.id}
                      className={`overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${card.accent} shadow-xl`}
                    >
                      <div className="flex items-center justify-between px-4 pt-4">
                        <div className="text-[10px] uppercase tracking-[0.35em] text-white/80">
                          {card.brand}
                        </div>
                        <div className="text-[10px] text-white/80">
                          {card.label}
                        </div>
                      </div>

                      <div className="px-4 py-4">
                        <div className="mb-4 h-8 w-12 rounded-md bg-white/80" />

                        <div className="mb-3 text-2xl font-semibold tracking-[0.2em] text-white">
                          {card.number}
                        </div>

                        <div className="flex items-end justify-between gap-4">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.3em] text-white/70">
                              Card holder
                            </p>
                            <p className="text-sm font-medium text-white">
                              {card.holder}
                            </p>
                          </div>

                          <div className="text-right">
                            <p className="text-[10px] uppercase tracking-[0.3em] text-white/70">
                              Multiplier
                            </p>
                            <p className="text-lg font-bold text-white">
                              x{card.multiplier}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-black/20 px-4 py-4">
                        <p className="mb-2 text-xs text-white/80">
                          Price: ${card.price}
                        </p>

                        {isLocked ? (
                          <button
                            onClick={() => buyCard(card)}
                            disabled={money < card.price || rolling || gameWon}
                            className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20 disabled:opacity-30"
                          >
                            Buy
                          </button>
                        ) : (
                          <button
                            onClick={() => useCard(card)}
                            disabled={
                              !readyToUse ||
                              rolling ||
                              phase !== "dice" ||
                              gameWon ||
                              activeCardId !== null
                            }
                            className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20 disabled:opacity-30"
                          >
                            {card.cooldownLeft > 0
                              ? `Cooldown ${card.cooldownLeft}R`
                              : isFinal
                                ? "Use to Win"
                                : "Use Card"}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 max-h-44 overflow-y-auto border border-gray-700 bg-[#1a1a1a] p-5">
              <h3 className="mb-2 text-sm text-gray-400">Transactions</h3>

              {logs.length === 0 && (
                <p className="text-xs opacity-40">No activity yet...</p>
              )}

              {logs.map((log, i) => (
                <p key={i} className="border-b border-gray-800 py-1 text-xs">
                  {log}
                </p>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
