export interface ChecklistItem {
  id: string;
  text: string;
  defaultChecked: boolean;
}

export const CARD_CONFIG = {
  // Names (Easy to customize here!)
  recipientName: "Deesha",
  senderName: "Charmi",

  // Checklist items
  checklistItems: [
    { id: "water", text: "Drink Water", defaultChecked: true },
    { id: "medicine", text: "Take Medicine", defaultChecked: true },
    { id: "food", text: "Eat Something Yummy", defaultChecked: false },
    { id: "rest", text: "Get Some Rest", defaultChecked: false },
    { id: "kindness", text: "Be Kind To Yourself", defaultChecked: false },
    { id: "tony-hawk", text: "Stop Trying To Become Tony Hawk", defaultChecked: false },
  ] as ChecklistItem[],

  // Encouraging messages
  encouragements: [
    "Your body is busy doing important repairs.",
    "Recovery is productive too.",
    "Even flowers need time to bloom.",
    "You're stronger than you think.",
    "The sidewalk should honestly apologize.",
    "Rest is part of the plan.",
    "Skateboarding is 90% gravity and 10% stylish bandages. You're doing great!",
    "Take all the time you need to heal. We'll be waiting with bubble wrap next time.",
    "You got this! Stunts are optional, but healing up is mandatory.",
    "hahah i wish i was there to see this iconic fall.",
  ],

  // Florist card handwritten message lines
  cardMessage: [
    "i missed my only purpose of life to see you fall,",
    "no worries next time..Wishing you lots of rest,",
    "quick healing. Love you,"
  ],
};
