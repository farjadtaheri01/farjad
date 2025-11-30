const WebSocket = require("ws");

function generateCrashStream(callback) {
  setInterval(() => {
    const crash = (Math.random() < 0.05)
      ? 1.00
      : Number((1 + Math.random() * 10).toFixed(2));
    callback({ crash });
  }, 1200);
}

let bankroll = 26;
let baseBet = 0.20;
let bet = baseBet;
let maxBet = 0.75;
let winStreak = 0;
let lossStreak = 0;

function line() {
  console.log("──────────────────────────────────────────");
}

console.clear();
console.log("REAL-TIME CRASH ANALYZER STARTED");
line();

generateCrashStream((data) => {
  const crash = data.crash;
  const cashout = Math.random() < 0.7 ? 1.20 : 1.60;

  let result;

  if (crash >= cashout) {
    const profit = bet * (cashout - 1);
    bankroll += profit;
    winStreak++;
    lossStreak = 0;
    result = `WIN (+${profit.toFixed(2)}$)`;
    bet = Math.min(bet * 1.25, maxBet);
  } else {
    bankroll -= bet;
    lossStreak++;
    winStreak = 0;
    result = `LOSS (-${bet.toFixed(2)}$)`;
    bet = baseBet;
  }

  line();
  console.log(`Crash Point: ${crash}`);
  console.log(`Cashout: ${cashout}`);
  console.log(`Result: ${result}`);
  console.log(`Next Bet: ${bet.toFixed(2)}$`);
  console.log(`Bankroll: ${bankroll.toFixed(2)}$`);
  console.log(`Win Streak: ${winStreak} | Loss Streak: ${lossStreak}`);
});
