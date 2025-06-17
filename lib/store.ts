"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface UserData {
  name: string
  email: string
  level: number
  xp: number
  xpToNext: number
  streak: number
  joinDate: string
  currentMood: number | null
  moodHistory: Array<{
    date: string
    mood: number
    note?: string
  }>
  completedTests: Array<{
    id: string
    score: number
    date: string
    answers: any[]
  }>
  readingList: number[]
  watchlist: number[]
  favorites: number[]
  achievements: string[]
  recentActivity: Array<{
    type: string
    title: string
    date: string
    result: string
  }>
  settings: {
    theme: string
    language: string
    notifications: boolean
    privacy: string
  }
  gameProgress: Record<
    string,
    {
      completed: boolean
      score: number
      level: number
    }
  >
}

interface UserStore {
  user: UserData
  updateUser: (updates: Partial<UserData>) => void
  addMoodEntry: (mood: number, note?: string) => void
  addRecentActivity: (activity: {
    type: string
    title: string
    result: string
  }) => void
  completeTest: (testId: string, score: number, answers: any[]) => void
  addToReadingList: (bookId: number) => void
  removeFromReadingList: (bookId: number) => void
  addToWatchlist: (movieId: number) => void
  removeFromWatchlist: (movieId: number) => void
  toggleFavorite: (itemId: number) => void
  earnAchievement: (achievementId: string) => void
  addXP: (amount: number) => void
  updateGameProgress: (gameId: string, progress: { completed?: boolean; score?: number; level?: number }) => void
}

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      user: {
        name: "Alex Johnson",
        email: "alex.johnson@email.com",
        level: 1,
        xp: 0,
        xpToNext: 1000,
        streak: 0,
        joinDate: "January 2024",
        currentMood: null,
        moodHistory: [],
        completedTests: [],
        readingList: [],
        watchlist: [],
        favorites: [],
        achievements: [],
        recentActivity: [],
        settings: {
          theme: "light",
          language: "en",
          notifications: true,
          privacy: "private",
        },
        gameProgress: {},
      },

      updateUser: (updates) =>
        set((state) => ({
          user: { ...state.user, ...updates },
        })),

      addMoodEntry: (mood, note) =>
        set((state) => {
          const today = new Date().toISOString().split("T")[0]
          const newEntry = { date: today, mood, note }
          const updatedHistory = [...state.user.moodHistory.filter((entry) => entry.date !== today), newEntry]

          get().addRecentActivity({
            type: "mood",
            title: "Logged daily mood",
            result: `Feeling ${["Very Bad", "Bad", "Neutral", "Good", "Excellent"][mood - 1]} (${mood}/5)`,
          })

          return {
            user: {
              ...state.user,
              currentMood: mood,
              moodHistory: updatedHistory,
              streak: state.user.streak + 1,
            },
          }
        }),

      addRecentActivity: (activity) =>
        set((state) => ({
          user: {
            ...state.user,
            recentActivity: [
              {
                ...activity,
                date: new Date().toLocaleString(),
              },
              ...state.user.recentActivity.slice(0, 9), // Keep only last 10 activities
            ],
          },
        })),

      completeTest: (testId, score, answers) =>
        set((state) => {
          const newTest = {
            id: testId,
            score,
            date: new Date().toISOString(),
            answers,
          }

          get().addRecentActivity({
            type: "test",
            title: `Completed ${testId.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())} Test`,
            result: `Score: ${score}/100`,
          })

          get().addXP(50)

          return {
            user: {
              ...state.user,
              completedTests: [...state.user.completedTests, newTest],
            },
          }
        }),

      addToReadingList: (bookId) =>
        set((state) => {
          if (!state.user.readingList.includes(bookId)) {
            return {
              user: {
                ...state.user,
                readingList: [...state.user.readingList, bookId],
              },
            }
          }
          return state
        }),

      removeFromReadingList: (bookId) =>
        set((state) => ({
          user: {
            ...state.user,
            readingList: state.user.readingList.filter((id) => id !== bookId),
          },
        })),

      addToWatchlist: (movieId) =>
        set((state) => {
          if (!state.user.watchlist.includes(movieId)) {
            return {
              user: {
                ...state.user,
                watchlist: [...state.user.watchlist, movieId],
              },
            }
          }
          return state
        }),

      removeFromWatchlist: (movieId) =>
        set((state) => ({
          user: {
            ...state.user,
            watchlist: state.user.watchlist.filter((id) => id !== movieId),
          },
        })),

      toggleFavorite: (itemId) =>
        set((state) => {
          const isFavorite = state.user.favorites.includes(itemId)
          return {
            user: {
              ...state.user,
              favorites: isFavorite
                ? state.user.favorites.filter((id) => id !== itemId)
                : [...state.user.favorites, itemId],
            },
          }
        }),

      earnAchievement: (achievementId) =>
        set((state) => {
          if (!state.user.achievements.includes(achievementId)) {
            get().addRecentActivity({
              type: "achievement",
              title: `Earned achievement: ${achievementId}`,
              result: "New badge unlocked!",
            })

            return {
              user: {
                ...state.user,
                achievements: [...state.user.achievements, achievementId],
              },
            }
          }
          return state
        }),

      addXP: (amount) =>
        set((state) => {
          const newXP = state.user.xp + amount
          const newLevel = Math.floor(newXP / 1000) + 1
          const leveledUp = newLevel > state.user.level

          if (leveledUp) {
            get().addRecentActivity({
              type: "level",
              title: `Reached Level ${newLevel}!`,
              result: `Gained ${amount} XP`,
            })
          }

          return {
            user: {
              ...state.user,
              xp: newXP,
              level: newLevel,
              xpToNext: newLevel * 1000,
            },
          }
        }),

      updateGameProgress: (gameId, progress) =>
        set((state) => ({
          user: {
            ...state.user,
            gameProgress: {
              ...state.user.gameProgress,
              [gameId]: {
                ...state.user.gameProgress[gameId],
                ...progress,
              },
            },
          },
        })),
    }),
    {
      name: "psychwell-user-storage",
    },
  ),
)
