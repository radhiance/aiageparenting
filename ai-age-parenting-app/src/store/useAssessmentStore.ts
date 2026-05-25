import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type ChildGender = "Boy" | "Girl" | "Prefer not to say" | ""
export type ChildAge = 3 | 4 | 5 | 6 | null

export interface ProfileData {
  parentName: string
  mobile: string
  email: string
  childName: string
  childGender: ChildGender
  childAge: ChildAge
}

interface AssessmentState {
  profile: ProfileData
  quizAnswers: Record<string, string> // questionId -> optionId
  currentQuestionIndex: number
  isCompleted: boolean
  
  setProfile: (data: Partial<ProfileData>) => void
  setAnswer: (questionId: string, optionId: string) => void
  nextQuestion: () => void
  previousQuestion: () => void
  resetAssessment: () => void
  setCompleted: (status: boolean) => void
}

const initialProfile: ProfileData = {
  parentName: "",
  mobile: "",
  email: "",
  childName: "",
  childGender: "",
  childAge: null,
}

export const useAssessmentStore = create<AssessmentState>()(
  persist(
    (set) => ({
      profile: initialProfile,
      quizAnswers: {},
      currentQuestionIndex: 0,
      isCompleted: false,

      setProfile: (data) => set((state) => ({ 
        profile: { ...state.profile, ...data } 
      })),
      
      setAnswer: (questionId, optionId) => set((state) => ({
        quizAnswers: { ...state.quizAnswers, [questionId]: optionId }
      })),

      nextQuestion: () => set((state) => ({
        currentQuestionIndex: state.currentQuestionIndex + 1
      })),

      previousQuestion: () => set((state) => ({
        currentQuestionIndex: Math.max(0, state.currentQuestionIndex - 1)
      })),

      resetAssessment: () => set({
        profile: initialProfile,
        quizAnswers: {},
        currentQuestionIndex: 0,
        isCompleted: false
      }),

      setCompleted: (status) => set({ isCompleted: status })
    }),
    {
      name: 'assessment-storage',
    }
  )
)
