export interface Option {
  id: string
  text: string
}

export interface Question {
  id: string
  text: string
  options: Option[]
}

export const questions: Question[] = [
  {
    id: "q1_reaction_new_toy",
    text: "When you introduce a completely new, unfamiliar toy, what is their most common reaction?",
    options: [
      { id: "opt_a", text: "Investigates how it works immediately" },
      { id: "opt_b", text: "Plays with it briefly before returning to familiar toys" },
      { id: "opt_c", text: "Ignores it unless you show them exactly how to play with it" },
      { id: "opt_d", text: "Becomes easily frustrated or upset by it" }
    ]
  },
  {
    id: "q2_blank_paper",
    text: "If given a blank piece of paper and crayons with no instructions, your child will usually:",
    options: [
      { id: "opt_a", text: "Invent a story or draw something entirely from their imagination" },
      { id: "opt_b", text: "Try to copy something they recently saw on TV or a tablet" },
      { id: "opt_c", text: "Ask you what they should draw or wait for instructions" },
      { id: "opt_d", text: "Lose interest quickly and ask for a screen instead" }
    ]
  },
  {
    id: "q3_struggle_words",
    text: "When your child is trying to tell you a story but struggles to find the right words, they typically:",
    options: [
      { id: "opt_a", text: "Use gestures and keep trying until you understand" },
      { id: "opt_b", text: "Get frustrated but eventually manage to express the main idea" },
      { id: "opt_c", text: "Give up quickly and walk away" },
      { id: "opt_d", text: "Have a meltdown or tantrum because they feel misunderstood" }
    ]
  },
  {
    id: "q4_tower_falls",
    text: "If a tower of blocks they are building repeatedly falls over, what is their typical response?",
    options: [
      { id: "opt_a", text: "Try building it differently to make it more stable" },
      { id: "opt_b", text: "Ask you to fix it for them" },
      { id: "opt_c", text: "Get upset and destroy the rest of the blocks" },
      { id: "opt_d", text: "Abandon the blocks and ask for a screen/phone" }
    ]
  },
  {
    id: "q5_child_crying",
    text: "If they see another child crying at the park or daycare, how do they react?",
    options: [
      { id: "opt_a", text: "Show concern, ask what's wrong, or try to comfort them" },
      { id: "opt_b", text: "Watch quietly and seem a bit worried" },
      { id: "opt_c", text: "Ignore them and continue playing" },
      { id: "opt_d", text: "Laugh, get annoyed, or seem entirely disconnected" }
    ]
  },
  {
    id: "q6_turn_off_screen",
    text: "When it is time to turn off the TV or tablet, your child usually:",
    options: [
      { id: "opt_a", text: "Hands it over without much fuss after a 5-minute warning" },
      { id: "opt_b", text: "Complains briefly but finds another activity within a few minutes" },
      { id: "opt_c", text: "Cries intensely or bargains for 'just one more video'" },
      { id: "opt_d", text: "Has a severe tantrum that takes a long time to calm down" }
    ]
  },
  {
    id: "q7_bug_leaf",
    text: "During a walk outside, if they spot a bug or a strange leaf, what do they do?",
    options: [
      { id: "opt_a", text: "Point it out, ask questions about it, and want to observe it" },
      { id: "opt_b", text: "Look at it for a second and keep walking" },
      { id: "opt_c", text: "Seem completely uninterested or ignore it" },
      { id: "opt_d", text: "Only want to look at it if you take a photo on your phone" }
    ]
  },
  {
    id: "q8_open_ended",
    text: "How does your child engage with open-ended toys (like Lego, clay, or generic building blocks)?",
    options: [
      { id: "opt_a", text: "Builds complex, imaginative structures that change every time" },
      { id: "opt_b", text: "Builds the same one or two things repeatedly" },
      { id: "opt_c", text: "Only plays with them if an adult leads the activity" },
      { id: "opt_d", text: "Prefers battery-operated toys or screens over building blocks" }
    ]
  },
  {
    id: "q9_parent_tired",
    text: "When you (the parent) seem visibly tired or upset, does your child notice?",
    options: [
      { id: "opt_a", text: "Yes, they often ask if I'm okay or offer a hug" },
      { id: "opt_b", text: "Sometimes, they might pause their play briefly" },
      { id: "opt_c", text: "Rarely, they usually don't seem to notice" },
      { id: "opt_d", text: "No, they often demand more attention when I'm exhausted" }
    ]
  },
  {
    id: "q10_why_question",
    text: "When you ask them a 'Why' question (e.g., 'Why do you think the dog is barking?'), they usually:",
    options: [
      { id: "opt_a", text: "Try to invent a logical or creative reason" },
      { id: "opt_b", text: "Give a simple, literal answer" },
      { id: "opt_c", text: "Say 'I don't know' or shrug" },
      { id: "opt_d", text: "Ignore the question entirely" }
    ]
  },
  {
    id: "q11_unplugged",
    text: "If left completely unplugged (no screens) for a full rainy afternoon, how do they adapt?",
    options: [
      { id: "opt_a", text: "Invent games, build forts, or draw without much help" },
      { id: "opt_b", text: "Need some help starting an activity, but play independently after" },
      { id: "opt_c", text: "Complain of boredom constantly and need constant entertainment" },
      { id: "opt_d", text: "Become highly irritable and constantly beg for a device" }
    ]
  },
  {
    id: "q12_mistake",
    text: "When they make a mistake (like putting a left shoe on the right foot), what happens next?",
    options: [
      { id: "opt_a", text: "They notice it feels wrong and try to fix it themselves" },
      { id: "opt_b", text: "They ask for your help immediately" },
      { id: "opt_c", text: "They don't notice until you point it out" },
      { id: "opt_d", text: "They get extremely frustrated and refuse to wear shoes" }
    ]
  },
  {
    id: "q13_initiate_convo",
    text: "How often does your child initiate a conversation about something they imagined or dreamed?",
    options: [
      { id: "opt_a", text: "Frequently, they love sharing their wild ideas" },
      { id: "opt_b", text: "Sometimes, usually prompted by a book or show" },
      { id: "opt_c", text: "Rarely, they mostly talk about immediate needs" },
      { id: "opt_d", text: "Almost never" }
    ]
  },
  {
    id: "q14_sharing_toy",
    text: "If they are playing with a sibling or friend and both want the same toy, what typically happens?",
    options: [
      { id: "opt_a", text: "They try to negotiate, take turns, or find a trade" },
      { id: "opt_b", text: "They need an adult to mediate and enforce a timer" },
      { id: "opt_c", text: "They snatch the toy or get physically aggressive" },
      { id: "opt_d", text: "They cry and immediately disengage from playing" }
    ]
  },
  {
    id: "q15_interrupt_screen",
    text: "While watching a video or playing a game on a tablet, if you try to talk to them:",
    options: [
      { id: "opt_a", text: "They pause or look away from the screen to answer you" },
      { id: "opt_b", text: "They answer without looking away from the screen" },
      { id: "opt_c", text: "They ignore you completely until you touch them" },
      { id: "opt_d", text: "They get angry that you interrupted their show" }
    ]
  },
  {
    id: "q16_toy_breaks",
    text: "If a toy breaks, what is their first instinct?",
    options: [
      { id: "opt_a", text: "Try to see what's inside or figure out how to put it back together" },
      { id: "opt_b", text: "Bring it to you and ask you to fix it" },
      { id: "opt_c", text: "Throw it away or ignore it" },
      { id: "opt_d", text: "Have a meltdown because it isn't perfect anymore" }
    ]
  },
  {
    id: "q17_storybook",
    text: "When reading a storybook, if a character gets in trouble, does your child:",
    options: [
      { id: "opt_a", text: "Predict what will happen next and talk about the character's feelings" },
      { id: "opt_b", text: "Listen quietly and wait to see what happens" },
      { id: "opt_c", text: "Only care about looking at the pictures" },
      { id: "opt_d", text: "Seem bored unless the book is an animated app/video" }
    ]
  },
  {
    id: "q18_wind_down",
    text: "At the end of the day, how does your child prefer to wind down before sleep?",
    options: [
      { id: "opt_a", text: "Talking about their day, reading a physical book, or cuddling" },
      { id: "opt_b", text: "Listening to a story but staying mostly quiet" },
      { id: "opt_c", text: "Resisting bedtime unless they get a reward" },
      { id: "opt_d", text: "Demanding to watch a video to fall asleep" }
    ]
  }
]
