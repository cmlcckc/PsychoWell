const dailyTips = [
  {
    quote: "The curious paradox is that when I accept myself just as I am, then I can change.",
    author: "Carl Rogers",
    category: "Self-Acceptance",
  },
  {
    quote: "Everything can be taken from a man but one thing: the last of human freedoms - to choose one's attitude.",
    author: "Viktor Frankl",
    category: "Resilience",
  },
  {
    quote:
      "The greatest discovery of my generation is that a human being can alter his life by altering his attitudes.",
    author: "William James",
    category: "Mindset",
  },
  {
    quote: "What lies behind us and what lies before us are tiny matters compared to what lies within us.",
    author: "Ralph Waldo Emerson",
    category: "Inner Strength",
  },
  {
    quote: "The only way out is through.",
    author: "Robert Frost",
    category: "Perseverance",
  },
  {
    quote: "You are not your thoughts, you are the observer of your thoughts.",
    author: "Eckhart Tolle",
    category: "Mindfulness",
  },
  {
    quote: "The mind is everything. What you think you become.",
    author: "Buddha",
    category: "Mental Power",
  },
  {
    quote: "Happiness is not something ready made. It comes from your own actions.",
    author: "Dalai Lama",
    category: "Happiness",
  },
  {
    quote: "The only person you are destined to become is the person you decide to be.",
    author: "Ralph Waldo Emerson",
    category: "Self-Determination",
  },
  {
    quote:
      "Your task is not to seek for love, but merely to seek and find all the barriers within yourself that you have built against it.",
    author: "Rumi",
    category: "Love & Connection",
  },
]

export function getTodaysTip() {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24),
  )
  return dailyTips[dayOfYear % dailyTips.length]
}
