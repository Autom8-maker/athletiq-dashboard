export const mockToday = {
  date: "2025-10-30",
  recoveryIndex: 78,
  hrvMs: 64,
  restingHr: 55,
  sleep: { durationHrs: 7.2, efficiency: 0.91, consistency: 0.8 },
  workload: { completed: 5, goal: 6, sessions7d: [1,1,0,1,1,1,0] },
  recoveryScore: 74,
  summary:
    "Your HRV dipped 9% and sleep was slightly short. Aim for a low-moderate session or active recovery.",
};

export const sleep7d = [
  { day: "Thu", hours: 6.5 }, { day: "Fri", hours: 7.9 },
  { day: "Sat", hours: 7.1 }, { day: "Sun", hours: 8.2 },
  { day: "Mon", hours: 6.8 }, { day: "Tue", hours: 7.3 },
  { day: "Wed", hours: 7.2 },
];

export const workload7d = [
  { day: "Thu", load: 42 }, { day: "Fri", load: 55 },
  { day: "Sat", load: 0 },  { day: "Sun", load: 60 },
  { day: "Mon", load: 48 }, { day: "Tue", load: 50 },
  { day: "Wed", load: 0 },
];

export const recovery7d = [
  { day: "Thu", score: 72 }, { day: "Fri", score: 80 },
  { day: "Sat", score: 79 }, { day: "Sun", score: 83 },
  { day: "Mon", score: 70 }, { day: "Tue", score: 75 },
  { day: "Wed", score: 78 },
];

