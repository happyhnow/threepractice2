import { PracticeDay } from './types';

export const PRACTICE_DAYS: PracticeDay[] = [
  {
    id: 1,
    title: "第一天",
    theme: "身心回歸：身體掃描",
    description: "透過將注意力溫柔地帶回身體各個部位，釋放累積的壓力，重新連結身心。",
    // Placeholder audio for demo purposes. Replace with your actual hosted file URL.
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", 
    instructions: [
      "找一個安靜、不會被打擾的地方，舒適地躺下或坐下。",
      "輕輕閉上眼睛，感受身體與接觸面的觸感。",
      "跟隨指導語，從腳趾開始，慢慢將注意力帶到頭頂。",
      "不需要刻意放鬆，只需要單純地覺察當下的感受。",
      "如果有念頭飄走，溫柔地將其帶回身體的感覺即可。"
    ]
  },
  {
    id: 2,
    title: "第二天",
    theme: "安住當下：呼吸覺察",
    description: "以呼吸作為錨點，練習在混亂的思緒中找到內在的平靜。",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    instructions: [
      "採取舒適的坐姿，背部挺直但不緊繃。",
      "將注意力放在鼻尖或腹部，感受氣息的進出。",
      "不需要改變呼吸的節奏，讓它自然發生。",
      "當發現分心時，在心裡標記「想」，然後回到呼吸。",
      "練習對每一次的分心保持耐心與友善。"
    ]
  },
  {
    id: 3,
    title: "第三天",
    theme: "擴展心量：慈心祝福",
    description: "將溫暖與善意送給自己，並逐步擴展到周遭的人與世界。",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    instructions: [
      "將雙手輕放在心口，感受掌心的溫度。",
      "在心中默念給自己的祝福：「願我平安，願我健康，願我快樂」。",
      "想像一位你親愛的人，將同樣的祝福送給他/她。",
      "試著將這份善意擴展到中立的人，甚至是有困難的人。",
      "最後，將祝福送給廣大的世界。"
    ]
  }
];
