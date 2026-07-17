export type FlavorKey =
  | "coffee"
  | "bluehawaii"
  | "bbtea"
  | "creamsoda"
  | "cola"
  | "orangejuice"
  | "cocoa"
  | "beer"
  | "strawyogrt"
  | "thaitea"
  | "matcha"
  | "earlgrey"
  | "enrgy";

export interface Flavor {
  name: string;
  emoji: string;
  image: string;
}

export const FLAVORS: Record<FlavorKey, Flavor> = {
  coffee: { name: "กาแฟ", emoji: "☕", image: "/variant/rs_coffee.webp" },
  bluehawaii: { name: "บลูฮาวาย", emoji: "🌴", image: "/variant/rs_bluehawaii.webp" },
  bbtea: { name: "ชานมไข่มุก", emoji: "🧋", image: "/variant/rs_bbtea.webp" },
  creamsoda: { name: "ครีมโซดา", emoji: "💙", image: "/variant/rs_creamsoda.webp" },
  cola: { name: "โคล่า", emoji: "🥤", image: "/variant/rs_cola.webp" },
  orangejuice: { name: "น้ำส้ม", emoji: "🍊", image: "/variant/rs_orangejuice.webp" },
  cocoa: { name: "โกโก้", emoji: "🍫", image: "/variant/rs_cocoa.webp" },
  beer: { name: "เบียร์", emoji: "🍺", image: "/variant/rs_beer.webp" },
  strawyogrt: { name: "สตรอว์เบอร์รีโยเกิร์ต", emoji: "🩷", image: "/variant/rs_strawyogrt.webp" },
  thaitea: { name: "ชาไทย", emoji: "🧡", image: "/variant/rs_thaitea.webp" },
  matcha: { name: "ชาเขียว", emoji: "💚", image: "/variant/rs_matcha.webp" },
  earlgrey: { name: "เอิร์ลเกรย์", emoji: "🫖", image: "/variant/rs_earlgrey.webp" },
  enrgy: { name: "เอนเนอร์จี้", emoji: "⚡", image: "/variant/rs_enrgy.webp" },
};

export interface StoryBeat {
  image: string;
  lines: string[];
  cta: string;
}

export const OPENING_STORY: StoryBeat[] = [
  {
    image: "/story/1.webp",
    lines: ["คุณลืมตื่นตาขึ้นมามาในห้องสีขาว", "ม๋าหลังเคาน์เตอร์กำลังทำเครื่องดื่ม"],
    cta: "ม๋าชงน้ำหรอนั่น",
  },
  {
    image: "/story/2.webp",
    lines: ["แก้วนี้สูตรพิเศษเพื่อคุณนะ ลองหน่อยมั้ยคับ"],
    cta: "โอ้น้ำไรเนี่ย",
  },
  {
    image: "/story/3.webp",
    lines: ["คุณลองดื่มไปไม่กี่อึก"],
    cta: "อึกๆๆๆ",
  },
  {
    image: "/story/4.webp",
    lines: [
      "ภาพตรงหน้าค่อย ๆ เบลอลง",
      "“ไปใช้ชีวิตที่นู่นสักแปปนะ แล้วไปหารสชาติชีวิตดู แล้วค่อยกลับมาคาเฟ่”",
    ],
    cta: "รสชาติชีวิตไรนะ",
  },
  {
    image: "/story/5.webp",
    lines: ["ลืมตาอีกที ร่างคุณก็กลายเป็นม๋าละ"],
    cta: "เอาก็เอาwa",
  },
];

export const TRANSITION_6: StoryBeat = {
  image: "/story/6.webp",
  lines: ["เอ้อ โลกนี้น่าหนุกดีเนอะ"],
  cta: "ไปต่อ",
};

export const TRANSITION_7: StoryBeat = {
  image: "/story/7.webp",
  lines: ["เอ้า เพลินเกิน ต้องรีบกลับละ"],
  cta: "วิ่งๆๆๆ",
};

export interface Question {
  id: number;
  prompt: string;
  options: { label: string; flavor: FlavorKey }[];
}

export const QUESTIONS_1: Question[] = [
  {
    id: 1,
    prompt: "เช้าวันแรกในเมืองนี้ คุณเห็นบอร์ดประจำเมืองติดอยู่ จะทำอะไรก่อนดี",
    options: [
      { label: "ดูแผนที่แปป ๆ แล้วแพลนว่าจะไปไหนดี", flavor: "coffee" },
      { label: "เดินไปเลย เผื่อเจออะไรน่าสนใจ", flavor: "bluehawaii" },
      { label: "ถามม๋าแถวนั้นว่ามีที่ไหนน่าไป", flavor: "bbtea" },
      { label: "เลือกจากโปสเตอร์ที่ดูสวย ๆ", flavor: "creamsoda" },
      { label: "มองหาที่ที่มีม๋าอยู่กันเยอะที่สุด น่าจะมีอะไรเกิดขึ้น", flavor: "cola" },
    ],
  },
  {
    id: 2,
    prompt: "ระหว่างเดินต๊อกแต๊ก ๆ คุณเจอลูกม๋ากำลังตามหาของเล่นที่หายไป ช่วยน้องไงดี",
    options: [
      { label: "เดี๋ยวพี่ไปหาให้เอง", flavor: "orangejuice" },
      { label: "นั่งข้าง ๆ แล้วปลอบใจน้อง", flavor: "cocoa" },
      { label: "ปะ ไปออกตามหาด้วยกัน", flavor: "beer" },
      { label: "หาไอติมมาเลี้ยงปลอบใจ", flavor: "strawyogrt" },
      { label: "ซื้อของเล่น brain rot ปลอบใจ ทุงทุง", flavor: "thaitea" },
    ],
  },
];

export const QUESTIONS_2: Question[] = [
  {
    id: 3,
    prompt: 'คุณเดินผ่านตรอกเล็ก ๆ แล้วพบร้านหนังสือเก่า เจ้าของร้านบอกว่า "เลือกหนังสือสักเล่มนึงได้นะ" เอาเล่มไหนดี',
    options: [
      { label: "หนังสือฮีลใจ", flavor: "matcha" },
      { label: "นิยายแฟนซี", flavor: "creamsoda" },
      { label: "หนังสือที่อยากได้มานาน", flavor: "cola" },
      { label: "หนังสือปกเรียบ ๆ", flavor: "earlgrey" },
      { label: "หนังสืออะไรก็ได้ที่ขายดีสุดบนชั้นวาง", flavor: "bluehawaii" },
    ],
  },
  {
    id: 4,
    prompt: "ตลาดนัดกำลังจัดแฟร์ เข้าไปทำไรดีนะ",
    options: [
      { label: "ชิมร้านดังที่ม๋ามุงกันเยอะ", flavor: "orangejuice" },
      { label: "เดินหาร้านที่ตกแต่งสวย ๆ น่าเข้า", flavor: "thaitea" },
      { label: "หาร้านคนนั่งน้อย ๆ", flavor: "cocoa" },
      { label: "ซื้อของแฮนด์เมดชิ้นเล็ก ๆ ไปฝาก", flavor: "strawyogrt" },
      { label: "อาหารไม่ซื้อ เน้นเม้ากับแม่ค้า", flavor: "bbtea" },
    ],
  },
  {
    id: 5,
    prompt: "มีร้านนึงบอกขายไม่ค่อยได้เลย จะช่วยร้านนี้ยังไงดี",
    options: [
      { label: "ลองดูก่อนว่าปัญหาอยู่ที่อาหารมั้ย", flavor: "coffee" },
      { label: "ชวนให้ไลฟ์สด #เปิดการมองเห็น", flavor: "beer" },
      { label: "จัดร้านใหม่ให้ไม่เชย", flavor: "creamsoda" },
      { label: "คอยช่วยเหลือทุกคนเวลาติดปัญหา", flavor: "bbtea" },
      { label: "คอยป้ายยาเรียกแขกหน้าร้าน", flavor: "cola" },
    ],
  },
];

export const QUESTIONS_3: Question[] = [
  {
    id: 6,
    prompt: "พอตกเย็น คุณขึ้นไปยอดตึกที่มองเห็นทั้งเมือง ขึ้นไปแล้วทำอะไรดี",
    options: [
      { label: "จดไดอารี่สิ่งที่เกิดขึ้นวันนี้", flavor: "matcha" },
      { label: "ชวนม๋าแถวนั้นคุยด้วย", flavor: "beer" },
      { label: "แพลนว่ากลับโลกไปทำไรอย่างแรกดี", flavor: "coffee" },
      { label: "มองหาที่น่าแวะไปก่อนกลับ", flavor: "bluehawaii" },
      { label: "ยืนชมวิวเงียบ ๆ ดื่มด่ำบรรยากาศ", flavor: "earlgrey" },
    ],
  },
  {
    id: 7,
    prompt: "ก่อนกลับเป็นโลกเก่า ทำอะไรก่อนจากไปดีนะ",
    options: [
      { label: "ทำอะไรที่โลกเก่าไม่กล้าทำ", flavor: "bluehawaii" },
      { label: "ไปขอบคุณม๋าทุกตัวที่เจอวันนี้", flavor: "bbtea" },
      { label: "ถ่ายรูปเก็บไว้เป็นความทรงจำ", flavor: "strawyogrt" },
      { label: "เขียนข้อความสั้น ๆ ไว้ เผื่อสักวันจะมีใครผ่านมาอ่าน", flavor: "earlgrey" },
      { label: "ชวนม๋าทุกตัวที่เจอมาวันนี้มาเลี้ยงส่งที่ร้าน", flavor: "cola" },
    ],
  },
  {
    id: 8,
    prompt: "ระหว่างเดินกลับร้านที่จากมา เจอกลุ่มลูกม๋ากำลังเล่นว่าวกัน จู่ ๆ ว่าวขาดต่อหน้าเฉยเลย ทำไงดี",
    options: [
      { label: "คอยไกด์บอกว่าต้องทำอะไรก่อน", flavor: "coffee" },
      { label: "ชวนลูกม๋าหาไรอย่างอื่นเล่นแทน", flavor: "beer" },
      { label: "หยิบว่าวมาช่วยซ่อมให้ทันที", flavor: "orangejuice" },
      { label: "ปรับดีไซน์ใหม่ไปเลย ให้ลอยได้ก็พอ", flavor: "creamsoda" },
      { label: "บอกให้ค่อย ๆ ลองใหม่ทีละจุด เดี๋ยวก็น่าจะซ่อมได้", flavor: "matcha" },
    ],
  },
  {
    id: 9,
    prompt: "หน้าร้าน มีซุ้มให้เขียนถึงตัวเองในอนาคต เขียนในกระดาษว่าไรดี",
    options: [
      { label: '"หวังว่าเราจะเก่งขึ้นกว่านี้นะ"', flavor: "coffee" },
      { label: '"ขอให้ยังยิ้มได้ทุกวัน"', flavor: "beer" },
      { label: '"ขอให้มีคนในวันนี้คอยอยู่ข้าง ๆ ในอนาคตนะ"', flavor: "bbtea" },
      { label: '"อย่าลืมไปเจอไรใหม่ ๆ ในชีวิตนะ"', flavor: "bluehawaii" },
      { label: '"ไม่ว่าจะเจออะไร ก็อย่าเสียตัวตนนะ"', flavor: "thaitea" },
    ],
  },
  {
    id: 10,
    prompt: "คุณได้รับดอกไม้เป็นของฝากจากเมืองม๋า\nเอาไปให้ใครตอนกลับโลกดีนะ",
    options: [
      { label: "คนที่ช่วยให้คุณเติบโต", flavor: "matcha" },
      { label: "คนที่อยู่ด้วยแล้วหัวเราะ", flavor: "beer" },
      { label: "คนที่คอยรับฟังคุณเสมอ", flavor: "cocoa" },
      { label: "คนที่ทำให้ทุกวันพิเศษ", flavor: "strawyogrt" },
      { label: "คนที่มองว่าไอดอลเลย", flavor: "earlgrey" },
    ],
  },
  {
    id: 11,
    prompt: "สุดท้ายละ บาริสต้าชวนคุณช่วยออกแบบเมนูใหม่ เป็นเมนูแบบไหนดีนะ",
    options: [
      { label: "น้ำที่เน้นความแกลม คลาสสิค ไม่ตกยุค", flavor: "earlgrey" },
      { label: "น้ำที่สีสันสดใส เห็นแล้วน่าลอง", flavor: "creamsoda" },
      { label: "น้ำที่ดื่มแล้วรู้สึกคิดถึงใครสักคน", flavor: "cocoa" },
      { label: "น้ำที่แปลก ไม่ซ้ำกับเจ้าไหนเลย", flavor: "thaitea" },
      { label: "น้ำที่เจาะกลุ่มแมส ขายใครก็ได้", flavor: "orangejuice" },
    ],
  },
];

export const ALL_QUESTIONS: Question[] = [...QUESTIONS_1, ...QUESTIONS_2, ...QUESTIONS_3];

export type CupLetter = "A" | "B" | "C" | "D" | "E";

interface CupOption {
  letter: CupLetter;
  label: string;
  // E has no flavor of its own: it's a conditional trigger, not a vote
  // (see scoreFlavors).
  flavor?: FlavorKey;
}

export const CUP_PICK = {
  image: "/story/8.webp",
  prompt: "บาริสต้าวางแก้ว 5 สไตล์บนเคาน์เตอร์ มา ๆ ไหนเลือก ต้องหยิบเพียงแก้วเดียว หยิบแก้วไหนดีนะ",
  options: [
    { letter: "A", label: "แก้วที่ดูเรียบง่าย", flavor: "matcha" },
    { letter: "B", label: "แก้วที่ทำให้คุณยิ้มตั้งแต่มองเห็นครั้งแรก", flavor: "orangejuice" },
    { letter: "C", label: "แก้วที่ทำให้รู้สึกอบอุ่น", flavor: "cocoa" },
    { letter: "D", label: "แก้วที่ดีไซน์เริ่ด ๆ", flavor: "thaitea" },
    { letter: "E", label: "แก้วที่เขียนว่าห้ามกิน" },
  ] satisfies CupOption[],
};

export const REVEAL_BEAT = {
  image: "/story/9-center.webp",
  lines: ["รสชาติชีวิตของคุณก็คือออออ...", "คือไรนะ"],
  cta: "เปิดเผยผลลัพธ์",
};

// Full roster gallery shown on the result screen: one banner per possible
// Ma, in file order.
export const MA_GALLERY: string[] = Array.from(
  { length: 13 },
  (_, i) => `/list/${i + 1}.webp`,
);

export function scoreFlavors(answers: FlavorKey[], cupChoice: CupLetter | null): FlavorKey {
  // The E cup ("do not drink") is not a vote, it's a conditional check
  // against the 11 question votes alone: cups A-D each add a real 12th
  // vote to the tally.
  const cupFlavor = cupChoice
    ? CUP_PICK.options.find((o) => o.letter === cupChoice)?.flavor
    : undefined;
  const votes = cupFlavor ? [...answers, cupFlavor] : answers;

  const counts = new Map<FlavorKey, number>();
  for (const flavor of votes) {
    counts.set(flavor, (counts.get(flavor) ?? 0) + 1);
  }

  // Tie-break deterministically by picking whichever tied flavor was
  // answered first, rather than falling back to a secret result. With up
  // to 12 votes spread across 12 flavors, ties for the top score are the
  // common case, not an edge case, so they must always resolve to a real
  // flavor here.
  let top = votes[0];
  let topScore = 0;
  for (const flavor of votes) {
    const count = counts.get(flavor) ?? 0;
    if (count > topScore) {
      topScore = count;
      top = flavor;
    }
  }

  // Secret ending: picking the "do not drink" cup while cola is already
  // winning the 11 question votes reveals the energy-drink result instead.
  // This is the only path to it.
  if (cupChoice === "E" && top === "cola") return "enrgy";

  return top;
}
