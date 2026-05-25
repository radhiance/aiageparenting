export type Classification = 'Strong Foundation' | 'Growth Opportunity' | 'Development Risk' | 'Immediate Growth Focus'

export interface CategoryScore {
  raw: number
  normalized: number
  classification: Classification
}

export interface BehavioralProfile {
  screenTimeRisk: 'Healthy' | 'Moderate' | 'High'
  emotionalBond: 'Strong' | 'Needs Connection'
  frustrationTolerance: 'Resilient' | 'Easily Frustrated'
}

export interface ReportData {
  overallStatus: Classification
  scores: {
    curiosity: CategoryScore
    criticalThinking: CategoryScore
    creativity: CategoryScore
    communication: CategoryScore
    compassion: CategoryScore
  }
  behaviors: BehavioralProfile
  weakestCategories: string[]
  strongestCategories: string[]
}

const getOptionValue = (optId: string): number => {
  switch (optId) {
    case 'opt_a': return 3
    case 'opt_b': return 2
    case 'opt_c': return 1
    case 'opt_d': return 0
    default: return 0
  }
}

const getClassification = (normalizedScore: number): Classification => {
  if (normalizedScore >= 80) return 'Strong Foundation'
  if (normalizedScore >= 55) return 'Growth Opportunity'
  if (normalizedScore >= 35) return 'Development Risk'
  return 'Immediate Growth Focus'
}

export function generateReportData(answers: Record<string, string>): ReportData {
  const scores = {
    curiosity: 0,
    criticalThinking: 0,
    creativity: 0,
    communication: 0,
    compassion: 0
  }

  const maxScores = {
    curiosity: 0,
    criticalThinking: 0,
    creativity: 0,
    communication: 0,
    compassion: 0
  }

  let screenRiskPoints = 0
  let frustrationPoints = 0
  let bondPoints = 0

  // 1. Curiosity
  const q1 = getOptionValue(answers['q1_reaction_new_toy']); scores.curiosity += q1; maxScores.curiosity += 3;
  const q7 = getOptionValue(answers['q7_bug_leaf']); scores.curiosity += q7; maxScores.curiosity += 3;
  const q10 = getOptionValue(answers['q10_why_question']); scores.curiosity += q10; maxScores.curiosity += 3;

  // 2. Critical Thinking
  const q4 = getOptionValue(answers['q4_tower_falls']); scores.criticalThinking += q4; maxScores.criticalThinking += 3;
  if (answers['q4_tower_falls'] === 'opt_c' || answers['q4_tower_falls'] === 'opt_d') frustrationPoints += 1;
  const q12 = getOptionValue(answers['q12_mistake']); scores.criticalThinking += q12; maxScores.criticalThinking += 3;
  const q16 = getOptionValue(answers['q16_toy_breaks']); scores.criticalThinking += q16; maxScores.criticalThinking += 3;

  // 3. Creativity
  const q2 = getOptionValue(answers['q2_blank_paper']); scores.creativity += q2; maxScores.creativity += 3;
  const q8 = getOptionValue(answers['q8_open_ended']); scores.creativity += q8; maxScores.creativity += 3;
  const q11 = getOptionValue(answers['q11_unplugged']); scores.creativity += q11; maxScores.creativity += 3;
  if (answers['q11_unplugged'] === 'opt_d') screenRiskPoints += 1;

  // 4. Communication
  const q3 = getOptionValue(answers['q3_struggle_words']); scores.communication += q3; maxScores.communication += 3;
  if (answers['q3_struggle_words'] === 'opt_d') frustrationPoints += 1;
  const q13 = getOptionValue(answers['q13_initiate_convo']); scores.communication += q13; maxScores.communication += 3;
  const q17 = getOptionValue(answers['q17_storybook']); scores.communication += q17; maxScores.communication += 3;

  // 5. Compassion
  const q5 = getOptionValue(answers['q5_child_crying']); scores.compassion += q5; maxScores.compassion += 3;
  const q9 = getOptionValue(answers['q9_parent_tired']); scores.compassion += q9; maxScores.compassion += 3;
  if (answers['q9_parent_tired'] === 'opt_c' || answers['q9_parent_tired'] === 'opt_d') bondPoints += 1;
  const q14 = getOptionValue(answers['q14_sharing_toy']); scores.compassion += q14; maxScores.compassion += 3;

  // Screen Time specific
  const q6 = getOptionValue(answers['q6_turn_off_screen']);
  if (answers['q6_turn_off_screen'] === 'opt_c' || answers['q6_turn_off_screen'] === 'opt_d') screenRiskPoints += 2;
  const q15 = getOptionValue(answers['q15_interrupt_screen']);
  if (answers['q15_interrupt_screen'] === 'opt_c' || answers['q15_interrupt_screen'] === 'opt_d') screenRiskPoints += 2;
  const q18 = getOptionValue(answers['q18_wind_down']);
  if (answers['q18_wind_down'] === 'opt_d') { screenRiskPoints += 1; bondPoints += 1; }

  // Overlays
  let screenTimeRisk: 'Healthy' | 'Moderate' | 'High' = 'Healthy'
  if (screenRiskPoints >= 4) screenTimeRisk = 'High'
  else if (screenRiskPoints >= 2) screenTimeRisk = 'Moderate'

  let emotionalBond: 'Strong' | 'Needs Connection' = 'Strong'
  if (bondPoints >= 2) emotionalBond = 'Needs Connection'

  let frustrationTolerance: 'Resilient' | 'Easily Frustrated' = 'Resilient'
  if (frustrationPoints >= 2) frustrationTolerance = 'Easily Frustrated'

  // Apply behavior penalties
  if (screenTimeRisk === 'High') {
    scores.communication = Math.max(0, scores.communication - 1)
    scores.creativity = Math.max(0, scores.creativity - 1)
    scores.compassion = Math.max(0, scores.compassion - 1)
  }
  if (frustrationTolerance === 'Easily Frustrated') {
    scores.criticalThinking = Math.max(0, scores.criticalThinking - 1)
  }

  // Normalize
  const normalize = (score: number, max: number) => Math.round((score / max) * 100)

  const c_scores = {
    curiosity: normalize(scores.curiosity, maxScores.curiosity),
    criticalThinking: normalize(scores.criticalThinking, maxScores.criticalThinking),
    creativity: normalize(scores.creativity, maxScores.creativity),
    communication: normalize(scores.communication, maxScores.communication),
    compassion: normalize(scores.compassion, maxScores.compassion)
  }

  const categoryScores = {
    curiosity: { raw: scores.curiosity, normalized: c_scores.curiosity, classification: getClassification(c_scores.curiosity) },
    criticalThinking: { raw: scores.criticalThinking, normalized: c_scores.criticalThinking, classification: getClassification(c_scores.criticalThinking) },
    creativity: { raw: scores.creativity, normalized: c_scores.creativity, classification: getClassification(c_scores.creativity) },
    communication: { raw: scores.communication, normalized: c_scores.communication, classification: getClassification(c_scores.communication) },
    compassion: { raw: scores.compassion, normalized: c_scores.compassion, classification: getClassification(c_scores.compassion) }
  }

  const totalAvg = (c_scores.curiosity + c_scores.criticalThinking + c_scores.creativity + c_scores.communication + c_scores.compassion) / 5
  
  // Array format to find min/max
  const cats = Object.entries(c_scores).map(([k, v]) => ({ name: k, score: v })).sort((a, b) => a.score - b.score)
  const weakestCategories = [cats[0].name, cats[1].name]
  const strongestCategories = [cats[4].name]

  return {
    overallStatus: getClassification(totalAvg),
    scores: categoryScores,
    behaviors: { screenTimeRisk, emotionalBond, frustrationTolerance },
    weakestCategories,
    strongestCategories
  }
}
