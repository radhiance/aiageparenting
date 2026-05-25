import { CategoryScore, BehavioralProfile, ReportData } from "./scoringEngine"

export function generateInsight(categoryName: string, score: CategoryScore): string {
  const isHigh = score.classification === 'Strong Foundation'
  const isMid = score.classification === 'Growth Opportunity'
  
  switch(categoryName) {
    case 'curiosity':
      return isHigh 
        ? "Your child shows a fantastic natural drive to explore their world. Nurture this by answering their 'why' questions patiently." 
        : (isMid ? "They show flashes of curiosity but often wait for you to lead. Encouraging unstructured outdoor play can help activate their inner explorer." : "They currently rely heavily on guided entertainment. Introducing more open-ended questions can help reignite their natural inquisitiveness.")
    case 'criticalThinking':
      return isHigh 
        ? "They excel at problem-solving and adapt well to challenges. Continue offering complex puzzles and building blocks."
        : (isMid ? "They try to solve problems but may give up quickly. Gentle encouragement when they struggle will build their resilience." : "They tend to get easily frustrated when things don't go their way. Focusing on the process rather than the outcome will help build their tolerance for challenges.")
    case 'creativity':
      return isHigh 
        ? "They possess a vibrant imagination and generate original ideas effortlessly."
        : (isMid ? "They are creative when prompted but often mimic what they see. Try providing blank paper and open-ended materials without instructions." : "They struggle to play independently without a predefined structure or screen. Introducing boredom in small doses can act as a catalyst for their creativity.")
    case 'communication':
      return isHigh 
        ? "They articulate their thoughts and feelings remarkably well for their age."
        : (isMid ? "They can express their basic needs but struggle with complex emotions. Narrating your own feelings can help expand their emotional vocabulary." : "They often rely on gestures, crying, or avoidance instead of words. Encouraging them to use their voice before responding to their needs can gently push them forward.")
    case 'compassion':
      return isHigh 
        ? "They are highly empathetic and naturally attuned to the feelings of others."
        : (isMid ? "They notice when others are upset but might not know how to react. Role-playing different social scenarios with toys can help them practice empathy." : "They are currently highly self-focused, which is common, but they may benefit from more explicit empathy-building experiences, like identifying emotions in storybook characters.")
    default:
      return ""
  }
}

export function generateBehavioralInsight(behavior: BehavioralProfile): { screenTime: string, bond: string } {
  return {
    screenTime: behavior.screenTimeRisk === 'High' 
      ? "We detected a strong reliance on screens for emotional regulation. This often masks underlying frustration and reduces attention span. Gently replacing digital pacifiers with co-play can yield massive behavioral improvements."
      : behavior.screenTimeRisk === 'Moderate'
      ? "Their digital habits are relatively balanced, but there are signs of dependency during transitions. Setting clear digital boundaries before meltdowns occur will be beneficial."
      : "Excellent digital hygiene. Their ability to regulate without needing a screen is a massive cognitive advantage.",
    
    bond: behavior.emotionalBond === 'Needs Connection'
      ? "The assessment suggests your child might be seeking deeper emotional connection. They may act out to get your attention. Dedicating 15 minutes of uninterrupted, child-led play daily can dramatically improve compliance and warmth."
      : "Your child shows strong signs of a secure attachment with you. This emotional safety is the foundation of all their cognitive growth."
  }
}

export function getRecommendations(weakCategories: string[]): string[] {
  const recs = {
    curiosity: "Ask them 'What do you think?' instead of giving immediate answers.",
    criticalThinking: "Let them struggle with a difficult task for 2 extra minutes before stepping in to help.",
    creativity: "Implement 'unplugged afternoons' with only open-ended toys like blocks or clay.",
    communication: "Practice 'emotion naming'. When they are upset, say 'I see you are feeling frustrated.'",
    compassion: "When reading books, pause and ask 'How do you think this character feels right now?'"
  }
  
  return weakCategories.map(cat => recs[cat as keyof typeof recs]).filter(Boolean)
}
