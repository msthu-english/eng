import type { GradeLevel, VocabItem } from "@/types/exam";

/** Câu mẫu cho từ vựng. Mọi câu phải chứa nguyên văn từ đó (để đục chỗ trống). */

const NO_ARTICLE = new Set(
  `water milk rice bread juice tea meat butter sugar flour curry pasta popcorn jelly jam candy chocolate
  yogurt lemonade swimming football badminton tennis volleyball basketball soccer tag hopscotch
  hide-and-seek music english vietnamese math science history geography art it pe p.e. i.t. grass sand
  litter hair red blue green yellow pink orange purple brown black white hello hi goodbye fine sunshine`
    .split(/\s+/)
);
const UNIQUE = /^(sun|sky|sea|moon|ocean|news|traffic lights|Huong River)$/i;

function isPlural(word: string): boolean {
  return /s$/i.test(word) && !/(ss|us|is)$/i.test(word);
}

export function capitalize(s: string): string {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

export function withArticle(word: string): string {
  const clean = word.trim();
  if (UNIQUE.test(clean)) return `the ${clean}`;
  if (
    isPlural(clean) ||
    NO_ARTICLE.has(clean.toLowerCase()) ||
    /^(a|an|the|by|on|in|my)\s/i.test(clean) ||
    /^(play|go|do|read|sing|dance|swim|listen|ride|fly)\b/i.test(clean)
  ) {
    return clean;
  }
  return /^([aeiou]|hour)/i.test(clean) && !/^(uni|use|eu|one)/i.test(clean)
    ? `an ${clean}`
    : `a ${clean}`;
}

/** Từ không theo mẫu chung của chủ điểm. Khóa "chủ điểm:từ" được ưu tiên hơn "từ". */
const FIXED: Record<string, string> = {
  // Từ bị xếp chung với nhóm khác nghĩa
  boy: "This is a boy.",
  girl: "This is a girl.",
  baby: "This is a baby.",
  umbrella: "She has an umbrella.",
  queen: "She is a queen.",
  // Lời chào
  goodbye: "Goodbye, see you later!",
  bye: "Bye, see you later!",
  "thank you": "Thank you very much!",
  name: "My name is Nam.",
  mr: "This is Mr Long.",
  ms: "This is Ms Hoa.",
  this: "This is my friend.",
  that: "That is my teacher.",
  // Mệnh lệnh trong lớp
  "stand up": "Stand up, please.",
  "sit down": "Sit down, please.",
  "come in": "Come in, please.",
  "open your book": "Open your book, please.",
  "close your book": "Close your book, please.",
  "hands up": "Hands up, please.",
  "be quiet": "Be quiet, please.",
  "make a line": "Make a line, please.",
  "turn left": "Turn left at the corner.",
  "turn right": "Turn right at the corner.",
  "go straight": "Go straight, then turn left.",
  stop: "Stop at the red light.",
  // Hành động
  live: "They live in a small town.",
  start: "The lessons start at seven o'clock.",
  finish: "The lessons finish at four o'clock.",
  enjoy: "They enjoy the party.",
  chase: "Dogs like to chase cats.",
  roar: "Lions can roar.",
  "roar loudly": "Lions can roar loudly.",
  hitting: "He is hitting the ball.",
  kicking: "He is kicking the ball.",
  colouring: "I like colouring.",
  "join a music club": "I want to join a music club.",
  "go home": "I go home at five o'clock.",
  "visit my grandparents": "I visit my grandparents on Sundays.",
  fly: "Birds can fly.",
  wash: "I wash my hands every day.",
  "drawing a picture": "I am drawing a picture.",
  shirts: "These are my shirts.",
  wall: "This is a wall.",
  "mid-autumn festival": "We love the Mid-Autumn Festival.",
  // Sở thích
  guitar: "I can play the guitar.",
  seesaw: "I like the seesaw.",
  "hobbies_sports:slide": "I like the slide.",
  goal: "He scores a goal.",
  cartoon: "I am watching a cartoon.",
  "the news": "I am watching the news.",
  documentary: "I am watching a documentary.",
  channel: "This is my favourite channel.",
  ticket: "I have a ticket.",
  // Tính từ, giới từ
  near: "My house is near the school.",
  opposite: "The bank is opposite the school.",
  behind: "The ball is behind the box.",
  between: "The ball is between the two boxes.",
  beside: "The ball is beside the box.",
  under: "The ball is under the table.",
  above: "The picture is above the bed.",
  "in front of": "The car is in front of the house.",
  favourite: "Blue is my favourite colour.",
  "good for group work": "It is good for group work.",
  slowly: "He walks slowly.",
  quietly: "They talk quietly.",
  well: "She sings well.",
  fine: "I am fine, thank you.",
  new: "My bag is new.",
  long: "Her hair is long.",
  blond: "Her hair is blond.",
  curly: "Her hair is curly.",
  straight: "Her hair is straight.",
  handsome: "He is very handsome.",
  fantastic: "The show is fantastic.",
  delicious: "The food is delicious.",
  little: "The kitten is little.",
  // Cơ thể, thời trang
  "long hair": "She has long hair.",
  "round face": "She has a round face.",
  "big eyes": "She has big eyes.",
  mustache: "He has a mustache.",
  beard: "He has a beard.",
  // Lễ hội
  "fireworks show": "We love the fireworks show.",
  "flower festival": "We love the flower festival.",
  party: "We are having a party.",
  present: "I have a present.",
  candle: "I have a candle.",
  balloon: "I have a balloon.",
  card: "I have a card.",
  // Đồ ăn
  can: "This is a can of juice.",
  lunchbox: "I have a lunchbox.",
  "eat seafood": "I like to eat seafood.",
  "make spring rolls": "I can make spring rolls.",
  // Sức khỏe
  healthy: "Vegetables are healthy.",
  // Thiên nhiên, thời tiết
  earth: "We live on Earth.",
  sun: "I can see the sun.",
  thunderstorm: "There is a thunderstorm today.",
  sunshine: "I love the sunshine.",
  // Số
  one: "I can see one star.",
  "years old": "I am nine years old.",
  "thousand dong": "It is ten thousand dong.",
  kilometre: "It is one kilometre from here.",
  // Nơi chốn
  address: "What is your address?",
  corner: "The shop is on the corner.",
  "garbage can": "There is a garbage can here.",
  house: "This is my house.",
  flat: "This is my flat.",
  gate: "This is a gate.",
  upstairs: "My bedroom is upstairs.",
  // Trường học
  door: "This is a door.",
  window: "This is a window.",
  "do projects": "We often do projects at school.",
  "solve maths problems": "We often solve maths problems at school.",
  // Thời gian
  fifteen: "It is two fifteen.",
  thirty: "It is six thirty.",
  "forty-five": "It is seven forty-five.",
  "in the morning": "I get up early in the morning.",
  "in the evening": "I do my homework in the evening.",
  always: "I always brush my teeth.",
  usually: "I usually walk to school.",
  sometimes: "I sometimes play chess.",
  "every day": "I read books every day.",
  "twice a week": "I swim twice a week.",
  "three times a week": "I swim three times a week.",
  "o'clock": "It is seven o'clock.",
  // Phương tiện
  "traffic lights": "Stop at the traffic lights.",
  sail: "The boat has a white sail.",
  rocket: "Look at the rocket!",
  spaceship: "Look at the spaceship!",
  "supersonic plane": "Look at the supersonic plane!",
  // Số đếm trùng với giờ
  "numbers:fifteen": "I can see fifteen stars.",
};

const SHAPE = /^(circle|square|triangle|rectangle|star|heart)$/i;
const SPORT =
  /^(football|badminton|tennis|table tennis|volleyball|basketball|soccer|tag|hopscotch|hide-and-seek)$/i;
const SUBJECT =
  /^(Vietnamese|English|maths?|science|history|geography|history and geography|music|art|IT|PE|P\.E\.|I\.T\.|ethics)$/i;
const FEELING =
  /^(happy|sad|scared|bored|hungry|thirsty|tired|brave|busy)$/i;
const PERSON =
  /^(active|clever|friendly|helpful|tall|short|slim|strong|funny|intelligent|young|pretty|shy|cheerful)$/i;
const COUNTABLE_FOOD =
  /^(apple|mango|pear|peach|cookie|sandwich|orange|banana|burger|cupcake|donut|carrot|tomato|potato|onion|lime|smoothie|watermelon|melon|cucumber)$/i;
const MONTH =
  /^(January|February|March|April|May|June|July|August|September|October|November|December)$/i;
const isGerund = (w: string) => /^\w+ing\b/i.test(w) && !/^sing\b/i.test(w);

function fixedSentence(v: VocabItem): string | undefined {
  const key = v.word.toLowerCase();
  return FIXED[`${v.category}:${key}`] ?? FIXED[key];
}

export function makeSimpleSentenceForVocab(v: VocabItem, grade: GradeLevel): string {
  const w = v.word;
  const fixed = fixedSentence(v);
  if (fixed) return fixed;

  switch (v.category) {
    case "actions":
      if (isGerund(w)) return `They are ${w}.`;
      return grade <= 2 ? `I can ${w}.` : `They can ${w}.`;
    case "daily_routines":
      return `I ${w} every day.`;
    case "hobbies_sports":
      if (SPORT.test(w)) return `Let's play ${w} together.`;
      if (isGerund(w)) return `I really like ${w}.`;
      return grade <= 2 ? `I can ${w}.` : `I often ${w} at the weekend.`;
    case "health":
      return /^(do|eat|drink|go|have|see|take)\b/i.test(w)
        ? `You should ${w}.`
        : `He has ${withArticle(w)}.`;
    case "festivals":
      return /^(decorate|make|buy)\b/i.test(w) ? `We ${w} at Tet.` : `We love ${w}.`;
    case "greetings":
      return `${capitalize(w)}, nice to meet you!`;
    case "colours":
      return `My favourite colour is ${w}.`;
    case "numbers":
      return `I can see ${w} stars.`;
    case "jobs":
      return `${/^(policeman|waiter|actor)$/i.test(w) ? "He" : "She"} wants to be ${withArticle(w)}.`;
    case "weather":
      return /^(spring|summer|autumn|winter|fall)$/i.test(w)
        ? `I like ${w}.`
        : `It is ${w} today.`;
    case "food_drink":
      return COUNTABLE_FOOD.test(w)
        ? `I would like ${/^orange$/i.test(w) ? "an orange" : withArticle(w)}, please.`
        : `I would like some ${w}, please.`;
    case "family":
      return `This is my ${w}.`;
    case "animals":
      return `Look at the ${w} over there!`;
    case "clothes":
      return `She is wearing ${withArticle(w)}.`;
    case "countries":
      return /^(American|Australian|Japanese|Malaysian|Vietnamese|British)$/i.test(w)
        ? `My new friend is ${w}.`
        : `My friend is from ${w}.`;
    case "places":
      if (/ floor$/i.test(w)) return `My classroom is on the ${w}.`;
      if (/^(building|tower|lane|road|street|bridge)$/i.test(w)) {
        return `There is ${withArticle(w)} near here.`;
      }
      return /\b(Hills|Pagoda|Lake|Theme Park|Square|Old Town|Island)$/.test(w)
        ? `Let's go to ${w}.`
        : `Let's go to the ${w}.`;
    case "nature":
      return /^[A-Z]/.test(w) && !UNIQUE.test(w)
        ? `We can see ${w}.`
        : `We can see ${withArticle(w)}.`;
    case "transport":
      return /^(by |on foot$)/i.test(w) ? `I go to school ${w}.` : `I go there by ${w}.`;
    case "time_days":
      return MONTH.test(w) ? `My birthday is in ${w}.` : `We have English on ${w}.`;
    case "adjectives":
      if (SHAPE.test(w)) return `This is a ${w}.`;
      if (FEELING.test(w)) return `I am very ${w}.`;
      return PERSON.test(w) ? `My friend is very ${w}.` : `It is very ${w}.`;
    case "rooms_house":
      if (/^(living room|bedroom|kitchen|bathroom|dining room|garden|yard)$/i.test(w)) {
        return `She is in the ${w}.`;
      }
      return isPlural(w) ? `There are ${w} in the room.` : `There is ${withArticle(w)} in the room.`;
    case "body_parts":
      return `Touch your ${w}!`;
    case "school_things":
      if (grade > 2 && SUBJECT.test(w)) return `We have ${w} today.`;
      if (SHAPE.test(w)) return `This is a ${w}.`;
      break;
  }
  return grade <= 2 ? `This is ${withArticle(w)}.` : `I have ${withArticle(w)}.`;
}

const NAMEABLE = new Set([
  "animals", "clothes", "food_drink", "rooms_house", "school_things", "toys",
  "transport", "places", "nature", "body_parts", "colours", "numbers",
]);

/** Câu gọi tên tranh cho lớp 1–2; từ không gọi tên được thì dùng câu mẫu. */
export function makeNamingSentence(v: VocabItem, grade: GradeLevel): string {
  const w = v.word;
  if (!NAMEABLE.has(v.category)) return makeSimpleSentenceForVocab(v, grade);
  if (v.category === "colours" || v.category === "numbers") return `It is ${w}.`;
  if (isPlural(w)) return `They are ${w}.`;
  if (v.category === "food_drink" && /^orange$/i.test(w)) return "It is an orange.";
  return v.category === "food_drink" && /^(chicken|fish|ice cream)$/i.test(w)
    ? `It is ${w}.`
    : `It is ${withArticle(w)}.`;
}

/** Danh từ đếm được số ít, dùng được trong "I have a ...", "It's a ...". */
export function isSingularThing(v: VocabItem): boolean {
  return (
    ["animals", "clothes", "toys", "school_things", "rooms_house", "transport"].includes(v.category) &&
    !fixedSentence(v) &&
    /^an? /.test(withArticle(v.word)) &&
    !/^by |room$|^(kitchen|garden|yard|subway)$/i.test(v.word)
  );
}

/** Câu kể về nhân vật trong bài đọc (ngôi thứ ba). */
export function makeNarrativeSentenceForVocab(
  v: VocabItem,
  mainChar: string,
  friendChar: string,
  grade: GradeLevel
): string {
  const w = v.word;
  const simple = makeSimpleSentenceForVocab(v, grade);
  const says = `${mainChar} says, "${simple}"`;
  if (fixedSentence(v) || /\bmy\b/i.test(w)) return says;

  switch (v.category) {
    case "actions":
      return isGerund(w) ? `${mainChar} is ${w} now.` : `${mainChar} can ${w}.`;
    case "daily_routines":
      return `Every day, ${mainChar} and ${friendChar} ${w}.`;
    case "hobbies_sports":
      if (SPORT.test(w)) return `${mainChar} likes playing ${w} with ${friendChar}.`;
      if (isGerund(w)) return `${mainChar} really likes ${w}.`;
      return `At the weekend, ${mainChar} and ${friendChar} often ${w}.`;
    case "colours":
      return `${mainChar} likes ${w}.`;
    case "food_drink":
      return simple.replace(/^I would like (.*), please\.$/, `For lunch, ${mainChar} would like $1.`);
    case "jobs":
      return `${mainChar} wants to be ${withArticle(w)}.`;
    case "animals":
      return `${mainChar} can see ${withArticle(w)}.`;
    case "places":
      return simple.startsWith("Let's go to")
        ? `On Sunday, ${mainChar} and ${friendChar} go to${simple.slice("Let's go to".length)}`
        : simple;
    case "weather":
      return simple.startsWith("It is") ? simple : says;
    case "toys":
    case "school_things":
      return isSingularThing(v) ? `${mainChar} has ${withArticle(w)}.` : says;
    default:
      return says;
  }
}

/** Cặp câu Việt - Anh cho bài dịch; null nếu từ này không ghép được câu khớp nghĩa. */
export function makeAlignedViEnPair(
  v: VocabItem,
  grade: GradeLevel
): { vi: string; en: string } | null {
  const w = v.word;
  if (fixedSentence(v)) return null;
  switch (v.category) {
    case "hobbies_sports":
      return {
        vi: `Mình thích ${v.meaningVi}.`,
        en: SPORT.test(w) || isGerund(w) ? `I like ${w}.` : `I like to ${w}.`,
      };
    case "food_drink":
      return COUNTABLE_FOOD.test(w)
        ? { vi: `Mình muốn một ${v.meaningVi}.`, en: makeSimpleSentenceForVocab(v, grade).replace(", please", "") }
        : { vi: `Mình muốn một ít ${v.meaningVi}.`, en: `I would like some ${w}.` };
    case "jobs":
      return /man$/i.test(w)
        ? null
        : { vi: `Cô ấy là ${v.meaningVi}.`, en: `She is ${withArticle(w)}.` };
    case "weather":
      return /^(spring|summer|autumn|winter|fall)$/i.test(w)
        ? null
        : { vi: `Hôm nay trời ${v.meaningVi}.`, en: `It is ${w} today.` };
    case "animals":
      return { vi: `Mình nhìn thấy ${v.meaningVi}.`, en: `I can see ${withArticle(w)}.` };
    case "colours":
      return { vi: `Mình thích ${v.meaningVi}.`, en: `I like ${w}.` };
    case "family":
      return { vi: `Đây là ${v.meaningVi} của mình.`, en: `This is my ${w}.` };
    default:
      if (!isSingularThing(v)) return null;
      return grade <= 2
        ? { vi: `Đây là ${v.meaningVi}.`, en: `This is ${withArticle(w)}.` }
        : { vi: `Mình có ${v.meaningVi}.`, en: `I have ${withArticle(w)}.` };
  }
}
