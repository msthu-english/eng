import {
  BookSeriesMeta,
  CurriculumUnit,
} from "../../types/exam";

export const GLOBAL_SUCCESS_META: BookSeriesMeta = {
  id: "global-success",
  name: "Tiếng Anh Global Success (Kết nối tri thức)",
  shortName: "Global Success",
  publisher: "NXB Giáo dục Việt Nam × Macmillan",
  regionNote:
    "Phổ biến số 1 toàn quốc (Hà Nội, Miền Bắc, Miền Trung & trường công lập)",
  characters: [
    {
      name: "Ben",
      gender: "boy",
      visualDesc:
        "Cute primary school boy with short brown hair and friendly smile wearing a casual t-shirt",
    },
    {
      name: "Mai",
      gender: "girl",
      visualDesc:
        "Vietnamese primary school girl with neat black ponytail and cheerful expression wearing school uniform",
    },
    {
      name: "Nam",
      gender: "boy",
      visualDesc:
        "Vietnamese primary school boy with short black hair and bright eyes wearing school uniform",
    },
    {
      name: "Lucy",
      gender: "girl",
      visualDesc:
        "Primary school girl with blonde wavy hair and blue eyes wearing a cute pastel dress",
    },
    {
      name: "Minh",
      gender: "boy",
      visualDesc:
        "Vietnamese primary school boy with glasses and short black hair wearing a striped t-shirt",
    },
    {
      name: "Linh",
      gender: "girl",
      visualDesc:
        "Vietnamese primary school girl with bobbed black hair and hair clip wearing school uniform",
    },
    {
      name: "Bill",
      gender: "boy",
      visualDesc:
        "Primary school boy with curly reddish-brown hair and sporty t-shirt",
    },
    {
      name: "Mary",
      gender: "girl",
      visualDesc:
        "Primary school girl with brown twin pigtails and cheerful smile",
    },
    {
      name: "Ms Hoa",
      gender: "adult_female",
      visualDesc:
        "Kind young Vietnamese female English teacher with shoulder-length black hair wearing an elegant blouse",
    },
    {
      name: "Mr Long",
      gender: "adult_male",
      visualDesc:
        "Friendly Vietnamese male primary school teacher with short black hair wearing a collared shirt and tie",
    },
  ],
};

export const GLOBAL_SUCCESS_UNITS: CurriculumUnit[] = [
  // =========================================================================
  // GRADE 1 — UNITS 1 TO 16 (SEMESTER 1: 1–8, SEMESTER 2: 9–16)
  // =========================================================================
  {
    id: "gs-g1-u1",
    bookId: "global-success",
    grade: 1,
    semester: 1,
    unitNumber: 1,
    title: "Unit 1: In the school playground",
    topicVi: "Ở sân trường (Âm B /b/)",
    phonicsFocus: ["Bb", "/b/"],
    vocabulary: [
      {
        word: "ball",
        meaningVi: "quả bóng",
        category: "toys",
        phonics: "/bɔːl/",
        visualKey: "ball",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful bouncy ball on a pure white background",
      },
      {
        word: "bike",
        meaningVi: "xe đạp",
        category: "transport",
        phonics: "/baɪk/",
        visualKey: "bike",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child's blue bicycle on a pure white background",
      },
      {
        word: "book",
        meaningVi: "quyển sách",
        category: "school_things",
        phonics: "/bʊk/",
        visualKey: "book",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an open colorful textbook on a pure white background",
      },
      {
        word: "boy",
        meaningVi: "cậu bé",
        category: "family",
        phonics: "/bɔɪ/",
        visualKey: "boy",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling young schoolboy waving hand on a pure white background",
      },
      {
        word: "bag",
        meaningVi: "cặp sách / túi",
        category: "school_things",
        phonics: "/bæɡ/",
        visualKey: "school_bag",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright yellow school backpack on a pure white background",
      },
      {
        word: "hello",
        meaningVi: "xin chào",
        category: "greetings",
        phonics: "/həˈləʊ/",
        visualKey: "hello_wave",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two children waving hello cheerfully on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Hi, I'm ___.",
        usageVi: "Chào và giới thiệu tên của mình",
        question: "Hi, I'm Bill.",
        answer: "Hi, Bill. I'm Ba.",
        exampleVi: "Chào bạn, mình là Bill. - Chào Bill, mình là Ba.",
        visualKey: "hello_wave",
      },
      {
        pattern: "Bye, ___.",
        usageVi: "Chào tạm biệt bạn",
        question: "Bye, Bill.",
        answer: "Bye, Mai.",
        exampleVi: "Tạm biệt Bill. - Tạm biệt Mai.",
        visualKey: "goodbye_wave",
      },
    ],
  },
  {
    id: "gs-g1-u2",
    bookId: "global-success",
    grade: 1,
    semester: 1,
    unitNumber: 2,
    title: "Unit 2: In the dining room",
    topicVi: "Ở phòng ăn (Âm C /k/)",
    phonicsFocus: ["Cc", "/k/"],
    vocabulary: [
      {
        word: "cake",
        meaningVi: "bánh ngọt",
        category: "food_drink",
        phonics: "/keɪk/",
        visualKey: "cake",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a strawberry birthday cake on a pure white background",
      },
      {
        word: "car",
        meaningVi: "xe ô tô",
        category: "toys",
        phonics: "/kɑː/",
        visualKey: "toy_car",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a red toy car on a pure white background",
      },
      {
        word: "cat",
        meaningVi: "con mèo",
        category: "animals",
        phonics: "/kæt/",
        visualKey: "cat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute orange tabby cat sitting on a pure white background",
      },
      {
        word: "cup",
        meaningVi: "cái cốc / tách",
        category: "rooms_house",
        phonics: "/kʌp/",
        visualKey: "cup",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a ceramic tea cup with a handle on a pure white background",
      },
      {
        word: "cap",
        meaningVi: "mũ lưỡi trai",
        category: "clothes",
        phonics: "/kæp/",
        visualKey: "cap",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a blue baseball cap on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "I have a ___.",
        usageVi: "Nói mình có đồ vật gì",
        question: "What do you have, Bill?",
        answer: "I have a car.",
        exampleVi: "Mình có một chiếc ô tô đồ chơi.",
        visualKey: "toy_car",
      },
      {
        pattern: "I have a ___ and a ___.",
        usageVi: "Nói mình có hai đồ vật",
        question: "Look, Mai! What do you have?",
        answer: "I have a cake and a cup.",
        exampleVi: "Mình có một cái bánh ngọt và một cái cốc.",
        visualKey: "cake",
      },
    ],
  },
  {
    id: "gs-g1-u3",
    bookId: "global-success",
    grade: 1,
    semester: 1,
    unitNumber: 3,
    title: "Unit 3: At the street market",
    topicVi: "Ở chợ đường phố (Âm A /æ/)",
    phonicsFocus: ["Aa", "/æ/"],
    vocabulary: [
      {
        word: "apple",
        meaningVi: "quả táo",
        category: "food_drink",
        phonics: "/ˈæpl/",
        visualKey: "apple",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a shiny red apple with a green leaf on a pure white background",
      },
      {
        word: "bag",
        meaningVi: "cái túi",
        category: "school_things",
        phonics: "/bæɡ/",
        visualKey: "bag",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful shopping tote bag on a pure white background",
      },
      {
        word: "can",
        meaningVi: "lon nước / hộp thiếc",
        category: "food_drink",
        phonics: "/kæn/",
        visualKey: "can",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an orange juice tin can on a pure white background",
      },
      {
        word: "hat",
        meaningVi: "cái mũ rộng vành",
        category: "clothes",
        phonics: "/hæt/",
        visualKey: "hat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a straw sun hat with a ribbon on a pure white background",
      },
      {
        word: "fan",
        meaningVi: "cái quạt",
        category: "rooms_house",
        phonics: "/fæn/",
        visualKey: "fan",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful hand fan on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "This is my ___.",
        usageVi: "Giới thiệu đồ vật của mình",
        question: "What is this, Lucy?",
        answer: "This is my bag.",
        exampleVi: "Đây là cái túi của mình.",
        visualKey: "bag",
      },
      {
        pattern: "Hi, ___. This is my ___.",
        usageVi: "Chào bạn và khoe đồ vật của mình",
        question: "Hi, Mai. Look!",
        answer: "This is my hat.",
        exampleVi: "Chào Mai. Đây là cái mũ của mình.",
        visualKey: "hat",
      },
    ],
  },
  {
    id: "gs-g1-u4",
    bookId: "global-success",
    grade: 1,
    semester: 1,
    unitNumber: 4,
    title: "Unit 4: In the bedroom",
    topicVi: "Ở phòng ngủ (Âm D /d/)",
    phonicsFocus: ["Dd", "/d/"],
    vocabulary: [
      {
        word: "desk",
        meaningVi: "bàn học",
        category: "rooms_house",
        phonics: "/desk/",
        visualKey: "desk",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a wooden student study desk on a pure white background",
      },
      {
        word: "dog",
        meaningVi: "con chó",
        category: "animals",
        phonics: "/dɒɡ/",
        visualKey: "dog",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly golden puppy sitting on a pure white background",
      },
      {
        word: "door",
        meaningVi: "cánh cửa",
        category: "rooms_house",
        phonics: "/dɔː/",
        visualKey: "door",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a brown wooden room door with a brass knob on a pure white background",
      },
      {
        word: "duck",
        meaningVi: "con vịt",
        category: "animals",
        phonics: "/dʌk/",
        visualKey: "duck",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a yellow duckling on a pure white background",
      },
      {
        word: "doll",
        meaningVi: "búp bê",
        category: "toys",
        phonics: "/dɒl/",
        visualKey: "doll",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute rag doll wearing a pink dress on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "This is a ___.",
        usageVi: "Giới thiệu một vật hoặc con vật ở gần",
        question: "What is this, Ben?",
        answer: "This is a dog.",
        exampleVi: "Đây là một chú chó.",
        visualKey: "dog",
      },
      {
        pattern: "Look! This is a ___.",
        usageVi: "Chỉ cho bạn xem đồ vật trong phòng",
        question: "Look, Nam!",
        answer: "This is a desk.",
        exampleVi: "Nhìn kìa Nam! Đây là một chiếc bàn học.",
        visualKey: "desk",
      },
    ],
  },
  {
    id: "gs-g1-u5",
    bookId: "global-success",
    grade: 1,
    semester: 1,
    unitNumber: 5,
    title: "Unit 5: At the fish and chip shop",
    topicVi: "Ở cửa hàng cá và khoai tây chiên (Âm I /ɪ/)",
    phonicsFocus: ["Ii", "/ɪ/"],
    vocabulary: [
      {
        word: "chicken",
        meaningVi: "thịt gà",
        category: "food_drink",
        phonics: "/ˈtʃɪkɪn/",
        visualKey: "chicken_food",
        imagePrompt:
          "Cute flat vector primary textbook clipart of crispy fried chicken drumsticks on a plate on a pure white background",
      },
      {
        word: "chips",
        meaningVi: "khoai tây chiên",
        category: "food_drink",
        phonics: "/tʃɪps/",
        visualKey: "chips",
        imagePrompt:
          "Cute flat vector primary textbook clipart of golden french fries in a red paper box on a pure white background",
      },
      {
        word: "fish",
        meaningVi: "cá / món cá",
        category: "food_drink",
        phonics: "/fɪʃ/",
        visualKey: "fish_food",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cooked golden fish dish on a white plate on a pure white background",
      },
      {
        word: "milk",
        meaningVi: "sữa",
        category: "food_drink",
        phonics: "/mɪlk/",
        visualKey: "milk",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a carton and glass of fresh white milk on a pure white background",
      },
      {
        word: "dish",
        meaningVi: "cái đĩa",
        category: "rooms_house",
        phonics: "/dɪʃ/",
        visualKey: "dish",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a clean blue rimmed ceramic dish on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "I like ___.",
        usageVi: "Nói về món ăn hoặc đồ uống mình thích",
        question: "What do you like, Mary?",
        answer: "I like milk.",
        exampleVi: "Mình thích sữa.",
        visualKey: "milk",
      },
      {
        pattern: "I like ___ and ___.",
        usageVi: "Nói về hai món ăn mình yêu thích",
        question: "What about you, Bill?",
        answer: "I like fish and chips.",
        exampleVi: "Mình thích cá và khoai tây chiên.",
        visualKey: "chips",
      },
    ],
  },
  {
    id: "gs-g1-u6",
    bookId: "global-success",
    grade: 1,
    semester: 1,
    unitNumber: 6,
    title: "Unit 6: In the classroom",
    topicVi: "Ở trong lớp học (Âm E /e/)",
    phonicsFocus: ["Ee", "/e/"],
    vocabulary: [
      {
        word: "bell",
        meaningVi: "cái chuông",
        category: "school_things",
        phonics: "/bel/",
        visualKey: "bell",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a golden school handbell on a pure white background",
      },
      {
        word: "pen",
        meaningVi: "bút mực",
        category: "school_things",
        phonics: "/pen/",
        visualKey: "pen",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a blue ink pen on a pure white background",
      },
      {
        word: "pencil",
        meaningVi: "bút chì",
        category: "school_things",
        phonics: "/ˈpensl/",
        visualKey: "pencil",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sharpened yellow wooden pencil with pink eraser on a pure white background",
      },
      {
        word: "red",
        meaningVi: "màu đỏ",
        category: "colours",
        phonics: "/red/",
        visualKey: "colour_red",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright red paint splash on a pure white background",
      },
      {
        word: "bed",
        meaningVi: "cái giường",
        category: "rooms_house",
        phonics: "/bed/",
        visualKey: "bed",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cozy single bed with pillow and blanket on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "It's a red ___.",
        usageVi: "Mô tả đồ dùng học tập màu đỏ",
        question: "What is it, Mai?",
        answer: "It's a red pen.",
        exampleVi: "Đó là một cây bút mực màu đỏ.",
        visualKey: "pen",
      },
      {
        pattern: "I have a red ___.",
        usageVi: "Nói mình có một đồ vật màu đỏ",
        question: "Look at my pencil, Ben!",
        answer: "I have a red pencil.",
        exampleVi: "Mình có một cây bút chì màu đỏ.",
        visualKey: "pencil",
      },
    ],
  },
  {
    id: "gs-g1-u7",
    bookId: "global-success",
    grade: 1,
    semester: 1,
    unitNumber: 7,
    title: "Unit 7: In the garden",
    topicVi: "Ở trong vườn (Âm G /g/)",
    phonicsFocus: ["Gg", "/ɡ/"],
    vocabulary: [
      {
        word: "garden",
        meaningVi: "khu vườn",
        category: "places",
        phonics: "/ˈɡɑːdn/",
        visualKey: "garden",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sunny flower garden with green bushes on a pure white background",
      },
      {
        word: "gate",
        meaningVi: "cái cổng",
        category: "rooms_house",
        phonics: "/ɡeɪt/",
        visualKey: "gate",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a white wooden garden fence gate on a pure white background",
      },
      {
        word: "girl",
        meaningVi: "cô bé",
        category: "family",
        phonics: "/ɡɜːl/",
        visualKey: "girl",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful young girl smiling on a pure white background",
      },
      {
        word: "goat",
        meaningVi: "con dê",
        category: "animals",
        phonics: "/ɡəʊt/",
        visualKey: "goat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly white baby goat on a pure white background",
      },
      {
        word: "grass",
        meaningVi: "bãi cỏ",
        category: "nature",
        phonics: "/ɡrɑːs/",
        visualKey: "grass",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a patch of fresh green grass blades on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "There's a ___.",
        usageVi: "Nói có một sự vật hoặc con vật",
        question: "Look, Lucy! What is in the garden?",
        answer: "There's a garden.",
        exampleVi: "Có một khu vườn.",
        visualKey: "garden",
      },
      {
        pattern: "There's a ___ in the garden.",
        usageVi: "Mô tả có con vật hoặc đồ vật gì ở trong vườn",
        question: "What can you see, Ben?",
        answer: "There's a goat in the garden.",
        exampleVi: "Có một con dê ở trong vườn.",
        visualKey: "goat",
      },
    ],
  },
  {
    id: "gs-g1-u8",
    bookId: "global-success",
    grade: 1,
    semester: 1,
    unitNumber: 8,
    title: "Unit 8: In the park",
    topicVi: "Ở công viên (Âm H /h/)",
    phonicsFocus: ["Hh", "/h/"],
    vocabulary: [
      {
        word: "hair",
        meaningVi: "mái tóc",
        category: "body_parts",
        phonics: "/heə/",
        visualKey: "hair",
        imagePrompt:
          "Cute flat vector primary textbook clipart pointing to a child's neat brown hair on a pure white background",
      },
      {
        word: "hand",
        meaningVi: "bàn tay",
        category: "body_parts",
        phonics: "/hænd/",
        visualKey: "hand",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an open child's hand showing five fingers on a pure white background",
      },
      {
        word: "head",
        meaningVi: "cái đầu",
        category: "body_parts",
        phonics: "/hed/",
        visualKey: "head",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling child pointing to their head on a pure white background",
      },
      {
        word: "horse",
        meaningVi: "con ngựa",
        category: "animals",
        phonics: "/hɔːs/",
        visualKey: "horse",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly brown pony horse on a pure white background",
      },
      {
        word: "house",
        meaningVi: "ngôi nhà",
        category: "rooms_house",
        phonics: "/haʊs/",
        visualKey: "house",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cozy house with a red roof on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Touch your ___.",
        usageVi: "Yêu cầu bạn chạm vào bộ phận cơ thể",
        question: "Listen, Bill! Touch your hair.",
        answer: "Okay! This is my hair.",
        exampleVi: "Hãy chạm vào tóc của bạn.",
        visualKey: "hair",
      },
      {
        pattern: "Touch your ___ and your ___.",
        usageVi: "Câu mệnh lệnh vận động với các bộ phận cơ thể",
        question: "Ms Hoa says: Touch your head!",
        answer: "Touch your hand!",
        exampleVi: "Cô Hoa nói: Hãy chạm vào đầu của em! Hãy chạm vào bàn tay của em!",
        visualKey: "hand",
      },
    ],
  },
  {
    id: "gs-g1-u9",
    bookId: "global-success",
    grade: 1,
    semester: 2,
    unitNumber: 9,
    title: "Unit 9: In the shop",
    topicVi: "Ở cửa hàng (Âm O /ɒ/)",
    phonicsFocus: ["Oo", "/ɒ/"],
    vocabulary: [
      {
        word: "clocks",
        meaningVi: "những chiếc đồng hồ",
        category: "rooms_house",
        phonics: "/klɒks/",
        visualKey: "clocks",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two colorful round wall clocks on a pure white background",
      },
      {
        word: "locks",
        meaningVi: "những cái ổ khóa",
        category: "rooms_house",
        phonics: "/lɒks/",
        visualKey: "locks",
        imagePrompt:
          "Cute flat vector primary textbook clipart of three brass padlocks on a pure white background",
      },
      {
        word: "mops",
        meaningVi: "những cây lau nhà",
        category: "rooms_house",
        phonics: "/mɒps/",
        visualKey: "mops",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two blue floor mops on a pure white background",
      },
      {
        word: "pots",
        meaningVi: "những cái nồi",
        category: "rooms_house",
        phonics: "/pɒts/",
        visualKey: "pots",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful kitchen cooking pots on a pure white background",
      },
      {
        word: "box",
        meaningVi: "cái hộp",
        category: "rooms_house",
        phonics: "/bɒks/",
        visualKey: "box",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an open cardboard gift box on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "How many ___?",
        usageVi: "Hỏi số lượng đồ vật trong cửa hàng",
        question: "How many clocks, Ben?",
        answer: "Two.",
        exampleVi: "Có bao nhiêu chiếc đồng hồ vậy Ben? - Hai chiếc.",
        visualKey: "clocks",
      },
      {
        pattern: "How many ___? - ___.",
        usageVi: "Hỏi và trả lời số lượng từ 1 đến 5",
        question: "How many pots, Lucy?",
        answer: "Three pots.",
        exampleVi: "Có bao nhiêu cái nồi vậy Lucy? - Ba cái nồi.",
        visualKey: "pots",
      },
    ],
  },
  {
    id: "gs-g1-u10",
    bookId: "global-success",
    grade: 1,
    semester: 2,
    unitNumber: 10,
    title: "Unit 10: At the zoo",
    topicVi: "Ở sở thú (Âm M /m/)",
    phonicsFocus: ["Mm", "/m/"],
    vocabulary: [
      {
        word: "mango",
        meaningVi: "quả xoài",
        category: "food_drink",
        phonics: "/ˈmæŋɡəʊ/",
        visualKey: "mango",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a ripe yellow mango with a green leaf on a pure white background",
      },
      {
        word: "monkey",
        meaningVi: "con khỉ",
        category: "animals",
        phonics: "/ˈmʌŋki/",
        visualKey: "monkey",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a playful brown monkey smiling on a pure white background",
      },
      {
        word: "mother",
        meaningVi: "mẹ",
        category: "family",
        phonics: "/ˈmʌðə/",
        visualKey: "mother",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a loving mother smiling warmly on a pure white background",
      },
      {
        word: "mouse",
        meaningVi: "con chuột",
        category: "animals",
        phonics: "/maʊs/",
        visualKey: "mouse",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a tiny cute grey mouse on a pure white background",
      },
      {
        word: "mat",
        meaningVi: "tấm thảm chùi chân",
        category: "rooms_house",
        phonics: "/mæt/",
        visualKey: "mat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful woven floor mat on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "That's a ___.",
        usageVi: "Chỉ và gọi tên con vật ở xa",
        question: "Look, Mother! What is that?",
        answer: "That's a monkey.",
        exampleVi: "Nhìn kìa mẹ! Kia là một chú khỉ.",
        visualKey: "monkey",
      },
      {
        pattern: "That's a ___.",
        usageVi: "Giới thiệu quả hoặc vật ở xa",
        question: "Look at the tree, Bill!",
        answer: "That's a mango.",
        exampleVi: "Nhìn lên cây kìa Bill! Kia là một quả xoài.",
        visualKey: "mango",
      },
    ],
  },
  {
    id: "gs-g1-u11",
    bookId: "global-success",
    grade: 1,
    semester: 2,
    unitNumber: 11,
    title: "Unit 11: At the bus stop",
    topicVi: "Ở trạm xe buýt (Âm U /ʌ/)",
    phonicsFocus: ["Uu", "/ʌ/"],
    vocabulary: [
      {
        word: "bus",
        meaningVi: "xe buýt",
        category: "transport",
        phonics: "/bʌs/",
        visualKey: "bus",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful yellow city bus on a pure white background",
      },
      {
        word: "run",
        meaningVi: "chạy",
        category: "actions",
        phonics: "/rʌn/",
        visualKey: "run",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a schoolboy running happily on a pure white background",
      },
      {
        word: "sun",
        meaningVi: "mặt trời",
        category: "weather",
        phonics: "/sʌn/",
        visualKey: "sun",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright smiling yellow sun on a pure white background",
      },
      {
        word: "truck",
        meaningVi: "xe tải",
        category: "transport",
        phonics: "/trʌk/",
        visualKey: "truck",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a blue delivery truck on a pure white background",
      },
      {
        word: "umbrella",
        meaningVi: "cái ô / dù",
        category: "clothes",
        phonics: "/ʌmˈbrelə/",
        visualKey: "umbrella",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful rainbow umbrella on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "He's running.",
        usageVi: "Mô tả hành động bạn nam đang làm",
        question: "Look at Bill!",
        answer: "He's running.",
        exampleVi: "Nhìn Bill kìa! Cậu ấy đang chạy.",
        visualKey: "run",
      },
      {
        pattern: "She's running.",
        usageVi: "Mô tả hành động bạn nữ đang làm",
        question: "Look at Mai at the bus stop!",
        answer: "She's running.",
        exampleVi: "Nhìn Mai ở trạm xe buýt kìa! Bạn ấy đang chạy.",
        visualKey: "bus",
      },
    ],
  },
  {
    id: "gs-g1-u12",
    bookId: "global-success",
    grade: 1,
    semester: 2,
    unitNumber: 12,
    title: "Unit 12: At the lake",
    topicVi: "Ở bên hồ (Âm L /l/)",
    phonicsFocus: ["Ll", "/l/"],
    vocabulary: [
      {
        word: "lake",
        meaningVi: "hồ nước",
        category: "nature",
        phonics: "/leɪk/",
        visualKey: "lake",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a calm blue lake surrounded by green trees on a pure white background",
      },
      {
        word: "leaf",
        meaningVi: "chiếc lá",
        category: "nature",
        phonics: "/liːf/",
        visualKey: "leaf",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a fresh green tree leaf on a pure white background",
      },
      {
        word: "lemons",
        meaningVi: "những quả chanh vàng",
        category: "food_drink",
        phonics: "/ˈlemənz/",
        visualKey: "lemons",
        imagePrompt:
          "Cute flat vector primary textbook clipart of bright yellow lemons with green leaves on a pure white background",
      },
      {
        word: "lion",
        meaningVi: "con sư tử",
        category: "animals",
        phonics: "/ˈlaɪən/",
        visualKey: "lion",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly cartoon lion cub on a pure white background",
      },
      {
        word: "lamp",
        meaningVi: "đèn bàn",
        category: "rooms_house",
        phonics: "/læmp/",
        visualKey: "lamp",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cozy yellow desk lamp on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Look at ___.",
        usageVi: "Kêu gọi bạn nhìn vào người hoặc vật",
        question: "Look at Lucy!",
        answer: "Look at the lake.",
        exampleVi: "Hãy nhìn Lucy kìa! Hãy nhìn hồ nước kìa.",
        visualKey: "lake",
      },
      {
        pattern: "Look at the ___.",
        usageVi: "Hướng sự chú ý vào sự vật xung quanh",
        question: "What can you see, Nam?",
        answer: "Look at the lemons.",
        exampleVi: "Hãy nhìn những quả chanh vàng kìa.",
        visualKey: "lemons",
      },
    ],
  },
  {
    id: "gs-g1-u13",
    bookId: "global-success",
    grade: 1,
    semester: 2,
    unitNumber: 13,
    title: "Unit 13: In the school canteen",
    topicVi: "Ở căng tin trường học (Âm N /n/)",
    phonicsFocus: ["Nn", "/n/"],
    vocabulary: [
      {
        word: "bananas",
        meaningVi: "những quả chuối",
        category: "food_drink",
        phonics: "/bəˈnɑːnəz/",
        visualKey: "bananas",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bunch of ripe yellow bananas on a pure white background",
      },
      {
        word: "noodles",
        meaningVi: "mì / phở",
        category: "food_drink",
        phonics: "/ˈnuːdlz/",
        visualKey: "noodles",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a warm bowl of noodles with chopsticks on a pure white background",
      },
      {
        word: "nuts",
        meaningVi: "các loại hạt",
        category: "food_drink",
        phonics: "/nʌts/",
        visualKey: "nuts",
        imagePrompt:
          "Cute flat vector primary textbook clipart of crunchy almonds and walnuts in a small bowl on a pure white background",
      },
      {
        word: "notebook",
        meaningVi: "quyển vở",
        category: "school_things",
        phonics: "/ˈnəʊtbʊk/",
        visualKey: "notebook",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a spiral lined school notebook on a pure white background",
      },
      {
        word: "nine",
        meaningVi: "số chín (9)",
        category: "numbers",
        phonics: "/naɪn/",
        visualKey: "number_nine",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful colorful number 9 on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "He's having ___.",
        usageVi: "Nói bạn nam đang ăn món gì",
        question: "Look at Nam! What is he having?",
        answer: "He's having noodles.",
        exampleVi: "Nam đang ăn mì.",
        visualKey: "noodles",
      },
      {
        pattern: "She's having ___.",
        usageVi: "Nói bạn nữ đang ăn món gì",
        question: "What about Mai?",
        answer: "She's having bananas.",
        exampleVi: "Còn Mai thì đang ăn chuối.",
        visualKey: "bananas",
      },
    ],
  },
  {
    id: "gs-g1-u14",
    bookId: "global-success",
    grade: 1,
    semester: 2,
    unitNumber: 14,
    title: "Unit 14: In the toy shop",
    topicVi: "Ở cửa hàng đồ chơi (Âm T /t/)",
    phonicsFocus: ["Tt", "/t/"],
    vocabulary: [
      {
        word: "teddy bear",
        meaningVi: "gấu bông",
        category: "toys",
        phonics: "/ˈtedi beə/",
        visualKey: "teddy_bear",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a soft brown teddy bear with a red bow on a pure white background",
      },
      {
        word: "tiger",
        meaningVi: "con hổ",
        category: "animals",
        phonics: "/ˈtaɪɡə/",
        visualKey: "tiger",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute orange striped toy tiger on a pure white background",
      },
      {
        word: "top",
        meaningVi: "con quay",
        category: "toys",
        phonics: "/tɒp/",
        visualKey: "spinning_top",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful spinning top toy on a pure white background",
      },
      {
        word: "turtle",
        meaningVi: "con rùa",
        category: "animals",
        phonics: "/ˈtɜːtl/",
        visualKey: "turtle",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute green turtle smiling on a pure white background",
      },
      {
        word: "train",
        meaningVi: "tàu hỏa đồ chơi",
        category: "toys",
        phonics: "/treɪn/",
        visualKey: "toy_train",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful wooden toy train on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "I can see a ___.",
        usageVi: "Nói mình nhìn thấy món đồ chơi gì",
        question: "What can you see, Ben?",
        answer: "I can see a teddy bear.",
        exampleVi: "Mình có thể nhìn thấy một chú gấu bông.",
        visualKey: "teddy_bear",
      },
      {
        pattern: "I can see a ___ and a ___.",
        usageVi: "Kể tên các đồ chơi nhìn thấy trong cửa hàng",
        question: "Look in the toy shop, Lucy!",
        answer: "I can see a tiger and a top.",
        exampleVi: "Mình nhìn thấy một chú hổ và một con quay.",
        visualKey: "spinning_top",
      },
    ],
  },
  {
    id: "gs-g1-u15",
    bookId: "global-success",
    grade: 1,
    semester: 2,
    unitNumber: 15,
    title: "Unit 15: At the football match",
    topicVi: "Ở trận bóng đá (Âm F /f/)",
    phonicsFocus: ["Ff", "/f/"],
    vocabulary: [
      {
        word: "face",
        meaningVi: "khuôn mặt",
        category: "body_parts",
        phonics: "/feɪs/",
        visualKey: "face",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling child's face on a pure white background",
      },
      {
        word: "father",
        meaningVi: "bố / cha",
        category: "family",
        phonics: "/ˈfɑːðə/",
        visualKey: "father",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly father waving on a pure white background",
      },
      {
        word: "foot",
        meaningVi: "bàn chân",
        category: "body_parts",
        phonics: "/fʊt/",
        visualKey: "foot",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child's foot kicking a ball on a pure white background",
      },
      {
        word: "football",
        meaningVi: "bóng đá / quả bóng đá",
        category: "hobbies_sports",
        phonics: "/ˈfʊtbɔːl/",
        visualKey: "football",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a classic black and white soccer ball on a pure white background",
      },
      {
        word: "five",
        meaningVi: "số năm (5)",
        category: "numbers",
        phonics: "/faɪv/",
        visualKey: "number_five",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright green number 5 on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Point to your ___.",
        usageVi: "Yêu cầu chỉ vào bộ phận cơ thể của bạn",
        question: "Bill, point to your foot!",
        answer: "This is my foot.",
        exampleVi: "Bill, hãy chỉ vào bàn chân của bạn! - Đây là bàn chân của mình.",
        visualKey: "foot",
      },
      {
        pattern: "Point to ___.",
        usageVi: "Yêu cầu chỉ vào người hoặc vật xung quanh",
        question: "Nam, point to your father!",
        answer: "That's my father.",
        exampleVi: "Nam, hãy chỉ vào bố của bạn! - Kia là bố của mình.",
        visualKey: "father",
      },
    ],
  },
  {
    id: "gs-g1-u16",
    bookId: "global-success",
    grade: 1,
    semester: 2,
    unitNumber: 16,
    title: "Unit 16: At home",
    topicVi: "Ở nhà (Âm W /w/)",
    phonicsFocus: ["Ww", "/w/"],
    vocabulary: [
      {
        word: "wash",
        meaningVi: "rửa (tay / mặt)",
        category: "daily_routines",
        phonics: "/wɒʃ/",
        visualKey: "wash_hands",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child washing hands with soap bubbles on a pure white background",
      },
      {
        word: "water",
        meaningVi: "nước",
        category: "food_drink",
        phonics: "/ˈwɔːtə/",
        visualKey: "water",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a clear glass of fresh drinking water on a pure white background",
      },
      {
        word: "window",
        meaningVi: "cửa sổ",
        category: "rooms_house",
        phonics: "/ˈwɪndəʊ/",
        visualKey: "window",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an open wooden house window with curtains on a pure white background",
      },
      {
        word: "watch",
        meaningVi: "đồng hồ đeo tay",
        category: "clothes",
        phonics: "/wɒtʃ/",
        visualKey: "wristwatch",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful kids wristwatch on a pure white background",
      },
      {
        word: "wall",
        meaningVi: "bức tường",
        category: "rooms_house",
        phonics: "/wɔːl/",
        visualKey: "wall",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pastel painted room wall with a picture frame on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "How many ___ can you see?",
        usageVi: "Hỏi bạn nhìn thấy bao nhiêu đồ vật",
        question: "How many windows can you see, Mary?",
        answer: "I can see six.",
        exampleVi: "Bạn nhìn thấy bao nhiêu cái cửa sổ vậy Mary? - Mình nhìn thấy sáu cái.",
        visualKey: "window",
      },
      {
        pattern: "I can see ___ ___.",
        usageVi: "Trả lời số lượng vật nhìn thấy ở nhà",
        question: "How many cups of water can you see, Minh?",
        answer: "I can see four cups.",
        exampleVi: "Bạn nhìn thấy bao nhiêu cốc nước vậy Minh? - Mình nhìn thấy bốn cốc.",
        visualKey: "water",
      },
    ],
  },

  // =========================================================================
  // GRADE 2 — UNITS 1 TO 16 (SEMESTER 1: 1–8, SEMESTER 2: 9–16)
  // =========================================================================
  {
    id: "gs-g2-u1",
    bookId: "global-success",
    grade: 2,
    semester: 1,
    unitNumber: 1,
    title: "Unit 1: At my birthday party",
    topicVi: "Ở bữa tiệc sinh nhật của em (Âm P /p/)",
    phonicsFocus: ["Pp", "/p/"],
    vocabulary: [
      {
        word: "pasta",
        meaningVi: "mì Ý",
        category: "food_drink",
        phonics: "/ˈpæstə/",
        visualKey: "pasta",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a plate of spaghetti pasta with tomato sauce on a pure white background",
      },
      {
        word: "pizza",
        meaningVi: "bánh pi-za",
        category: "food_drink",
        phonics: "/ˈpiːtsə/",
        visualKey: "pizza",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheesy pepperoni pizza with a slice lifted on a pure white background",
      },
      {
        word: "popcorn",
        meaningVi: "bỏng ngô",
        category: "food_drink",
        phonics: "/ˈpɒpkɔːn/",
        visualKey: "popcorn",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a red-and-white striped tub of fluffy popcorn on a pure white background",
      },
      {
        word: "pear",
        meaningVi: "quả lê",
        category: "food_drink",
        phonics: "/peə/",
        visualKey: "pear",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a fresh green pear fruit on a pure white background",
      },
      {
        word: "peach",
        meaningVi: "quả đào",
        category: "food_drink",
        phonics: "/piːtʃ/",
        visualKey: "peach",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sweet pink peach with green leaf on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "The ___ is yummy.",
        usageVi: "Khen món ăn trong bữa tiệc rất ngon",
        question: "Try the pizza, Ben!",
        answer: "The pizza is yummy.",
        exampleVi: "Hãy thử bánh pi-za đi Ben! - Bánh pi-za ngon tuyệt.",
        visualKey: "pizza",
      },
      {
        pattern: "The ___ is yummy, too.",
        usageVi: "Khen thêm một món ăn khác cũng ngon",
        question: "Do you like the popcorn, Lucy?",
        answer: "Yes! The popcorn is yummy, too.",
        exampleVi: "Bạn có thích bỏng ngô không Lucy? - Có! Bỏng ngô cũng rất ngon.",
        visualKey: "popcorn",
      },
    ],
  },
  {
    id: "gs-g2-u2",
    bookId: "global-success",
    grade: 2,
    semester: 1,
    unitNumber: 2,
    title: "Unit 2: In the backyard",
    topicVi: "Ở sân sau (Âm K /k/)",
    phonicsFocus: ["Kk", "/k/"],
    vocabulary: [
      {
        word: "kite",
        meaningVi: "cánh diều",
        category: "toys",
        phonics: "/kaɪt/",
        visualKey: "kite",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful diamond kite with ribbons on a pure white background",
      },
      {
        word: "bike",
        meaningVi: "xe đạp",
        category: "transport",
        phonics: "/baɪk/",
        visualKey: "bike",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a green kids bicycle on a pure white background",
      },
      {
        word: "kitten",
        meaningVi: "mèo con",
        category: "animals",
        phonics: "/ˈkɪtn/",
        visualKey: "kitten",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a fluffy white and grey kitten playing with yarn on a pure white background",
      },
      {
        word: "flying a kite",
        meaningVi: "đang thả diều",
        category: "hobbies_sports",
        phonics: "/ˈflaɪɪŋ ə kaɪt/",
        visualKey: "fly_kite",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a boy flying a colorful kite outdoors on a pure white background",
      },
      {
        word: "riding a bike",
        meaningVi: "đang đi xe đạp",
        category: "hobbies_sports",
        phonics: "/ˈraɪdɪŋ ə baɪk/",
        visualKey: "ride_bike",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a girl riding a bicycle happily on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Is he/she ___?",
        usageVi: "Hỏi xem bạn ấy có đang làm việc gì không",
        question: "Is he flying a kite, Mai?",
        answer: "Yes, he is.",
        exampleVi: "Cậu ấy đang thả diều phải không Mai? - Đúng vậy.",
        visualKey: "fly_kite",
      },
      {
        pattern: "Is she ___? - No, she isn't.",
        usageVi: "Phủ định hành động bạn ấy đang làm",
        question: "Is Mary playing with a kitten?",
        answer: "No, she isn't. She's riding a bike.",
        exampleVi: "Mary đang chơi với mèo con phải không? - Không, bạn ấy đang đi xe đạp.",
        visualKey: "ride_bike",
      },
    ],
  },
  {
    id: "gs-g2-u3",
    bookId: "global-success",
    grade: 2,
    semester: 1,
    unitNumber: 3,
    title: "Unit 3: At the seaside",
    topicVi: "Ở bờ biển (Âm S /s/)",
    phonicsFocus: ["Ss", "/s/"],
    vocabulary: [
      {
        word: "sail",
        meaningVi: "cánh buồm / thuyền buồm",
        category: "transport",
        phonics: "/seɪl/",
        visualKey: "sailboat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a small sailboat with a white sail on blue waves on a pure white background",
      },
      {
        word: "sand",
        meaningVi: "bãi cát",
        category: "nature",
        phonics: "/sænd/",
        visualKey: "sandcastle",
        imagePrompt:
          "Cute flat vector primary textbook clipart of golden beach sand and a sandcastle with a bucket on a pure white background",
      },
      {
        word: "sea",
        meaningVi: "biển",
        category: "nature",
        phonics: "/siː/",
        visualKey: "sea",
        imagePrompt:
          "Cute flat vector primary textbook clipart of sparkling blue sea waves on a pure white background",
      },
      {
        word: "sun",
        meaningVi: "mặt trời",
        category: "weather",
        phonics: "/sʌn/",
        visualKey: "sun",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright summer sun wearing sunglasses on a pure white background",
      },
      {
        word: "sky",
        meaningVi: "bầu trời",
        category: "nature",
        phonics: "/skaɪ/",
        visualKey: "blue_sky",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a light blue sky patch with fluffy white clouds on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Let's look at the ___!",
        usageVi: "Rủ bạn cùng ngắm nhìn cảnh biển",
        question: "Let's look at the sea, Bill!",
        answer: "Great! I can see a sail.",
        exampleVi: "Chúng mình cùng nhìn ra biển đi Bill! - Tuyệt! Mình thấy một cánh buồm.",
        visualKey: "sea",
      },
      {
        pattern: "I can see the ___.",
        usageVi: "Nói những gì em nhìn thấy ở bãi biển",
        question: "What can you see, Linh?",
        answer: "I can see the sand and the sun.",
        exampleVi: "Bạn nhìn thấy gì vậy Linh? - Mình nhìn thấy bãi cát và mặt trời.",
        visualKey: "sandcastle",
      },
    ],
  },
  {
    id: "gs-g2-u4",
    bookId: "global-success",
    grade: 2,
    semester: 1,
    unitNumber: 4,
    title: "Unit 4: In the countryside",
    topicVi: "Ở miền quê (Âm R /r/)",
    phonicsFocus: ["Rr", "/r/"],
    vocabulary: [
      {
        word: "rainbow",
        meaningVi: "cầu vồng",
        category: "nature",
        phonics: "/ˈreɪnbəʊ/",
        visualKey: "rainbow",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright seven-color rainbow with two white clouds on a pure white background",
      },
      {
        word: "river",
        meaningVi: "dòng sông",
        category: "nature",
        phonics: "/ˈrɪvə/",
        visualKey: "river",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a winding blue river through green banks on a pure white background",
      },
      {
        word: "road",
        meaningVi: "con đường",
        category: "places",
        phonics: "/rəʊd/",
        visualKey: "country_road",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a peaceful countryside dirt road with flowers on a pure white background",
      },
      {
        word: "rock",
        meaningVi: "tảng đá",
        category: "nature",
        phonics: "/rɒk/",
        visualKey: "rock",
        imagePrompt:
          "Cute flat vector primary textbook clipart of smooth grey river rocks on a pure white background",
      },
      {
        word: "rabbit",
        meaningVi: "con thỏ",
        category: "animals",
        phonics: "/ˈræbɪt/",
        visualKey: "rabbit",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute white bunny rabbit holding a carrot on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What can you see? - I can see a ___.",
        usageVi: "Hỏi và trả lời về cảnh vật ở miền quê",
        question: "What can you see, Nam?",
        answer: "I can see a rainbow.",
        exampleVi: "Bạn có thể nhìn thấy gì vậy Nam? - Mình nhìn thấy một chiếc cầu vồng.",
        visualKey: "rainbow",
      },
      {
        pattern: "There's a ___ near the ___.",
        usageVi: "Mô tả cảnh vật gần dòng sông hoặc con đường",
        question: "Look over there, Lucy!",
        answer: "I can see a road and a river.",
        exampleVi: "Nhìn đằng kia kìa Lucy! - Mình nhìn thấy một con đường và một dòng sông.",
        visualKey: "river",
      },
    ],
  },
  {
    id: "gs-g2-u5",
    bookId: "global-success",
    grade: 2,
    semester: 1,
    unitNumber: 5,
    title: "Unit 5: In the classroom",
    topicVi: "Ở trong lớp học (Âm Q /kw/)",
    phonicsFocus: ["Qq", "/kw/"],
    vocabulary: [
      {
        word: "question",
        meaningVi: "câu hỏi",
        category: "school_things",
        phonics: "/ˈkwestʃən/",
        visualKey: "question_mark",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful question mark bubble on a pure white background",
      },
      {
        word: "square",
        meaningVi: "hình vuông",
        category: "school_things",
        phonics: "/skweə/",
        visualKey: "square_shape",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling blue geometric square shape on a pure white background",
      },
      {
        word: "quiz",
        meaningVi: "câu đố / bài kiểm tra ngắn",
        category: "school_things",
        phonics: "/kwɪz/",
        visualKey: "quiz_paper",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a fun classroom quiz worksheet with checkmarks on a pure white background",
      },
      {
        word: "colouring",
        meaningVi: "đang tô màu",
        category: "actions",
        phonics: "/ˈkʌlərɪŋ/",
        visualKey: "colouring_picture",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child colouring a square with crayons on a pure white background",
      },
      {
        word: "queen",
        meaningVi: "nữ hoàng",
        category: "phonics",
        phonics: "/kwiːn/",
        visualKey: "queen",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly storybook queen wearing a golden crown on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What's he/she doing? - He's/She's ___.",
        usageVi: "Hỏi và trả lời xem bạn đang làm gì trong lớp",
        question: "What's Minh doing, Ms Hoa?",
        answer: "He's doing a quiz.",
        exampleVi: "Minh đang làm gì vậy cô Hoa? - Bạn ấy đang giải câu đố.",
        visualKey: "quiz_paper",
      },
      {
        pattern: "What's she doing? - She's colouring a ___.",
        usageVi: "Mô tả hoạt động học tập của bạn nữ",
        question: "What's Mai doing?",
        answer: "She's colouring a square.",
        exampleVi: "Mai đang làm gì vậy? - Bạn ấy đang tô màu một hình vuông.",
        visualKey: "square_shape",
      },
    ],
  },
  {
    id: "gs-g2-u6",
    bookId: "global-success",
    grade: 2,
    semester: 1,
    unitNumber: 6,
    title: "Unit 6: On the farm",
    topicVi: "Ở nông trại (Âm X /ks/)",
    phonicsFocus: ["Xx", "/ks/"],
    vocabulary: [
      {
        word: "box",
        meaningVi: "cái hộp / thùng",
        category: "rooms_house",
        phonics: "/bɒks/",
        visualKey: "box",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a wooden farm crate box on a pure white background",
      },
      {
        word: "fox",
        meaningVi: "con cáo",
        category: "animals",
        phonics: "/fɒks/",
        visualKey: "fox",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute orange fox with a fluffy tail on a pure white background",
      },
      {
        word: "ox",
        meaningVi: "con bò đực",
        category: "animals",
        phonics: "/ɒks/",
        visualKey: "ox",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a strong friendly farm ox with curved horns on a pure white background",
      },
      {
        word: "six",
        meaningVi: "số sáu (6)",
        category: "numbers",
        phonics: "/sɪks/",
        visualKey: "number_six",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful orange number 6 on a pure white background",
      },
      {
        word: "farm",
        meaningVi: "nông trại",
        category: "places",
        phonics: "/fɑːm/",
        visualKey: "farm",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a red wooden barn on a sunny green farm on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Is there a ___? - Yes, there is.",
        usageVi: "Hỏi xem có con vật hoặc đồ vật nào ở nông trại không (khẳng định)",
        question: "Is there an ox on the farm, Ben?",
        answer: "Yes, there is.",
        exampleVi: "Có con bò nào ở nông trại không Ben? - Có đấy.",
        visualKey: "ox",
      },
      {
        pattern: "Is there a ___? - No, there isn't.",
        usageVi: "Hỏi xem có con vật nào không (phủ định)",
        question: "Is there a fox in the box, Lucy?",
        answer: "No, there isn't.",
        exampleVi: "Có con cáo nào ở trong thùng không Lucy? - Không có đâu.",
        visualKey: "fox",
      },
    ],
  },
  {
    id: "gs-g2-u7",
    bookId: "global-success",
    grade: 2,
    semester: 1,
    unitNumber: 7,
    title: "Unit 7: In the kitchen",
    topicVi: "Ở trong bếp (Âm J /dʒ/)",
    phonicsFocus: ["Jj", "/dʒ/"],
    vocabulary: [
      {
        word: "jam",
        meaningVi: "mứt trái cây",
        category: "food_drink",
        phonics: "/dʒæm/",
        visualKey: "jam",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a glass jar of red strawberry jam on a pure white background",
      },
      {
        word: "jelly",
        meaningVi: "thạch rau câu",
        category: "food_drink",
        phonics: "/ˈdʒeli/",
        visualKey: "jelly",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a wobbly pink fruit jelly pudding on a plate on a pure white background",
      },
      {
        word: "juice",
        meaningVi: "nước ép trái cây",
        category: "food_drink",
        phonics: "/dʒuːs/",
        visualKey: "orange_juice",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a glass of fresh orange juice with a straw on a pure white background",
      },
      {
        word: "jug",
        meaningVi: "bình đựng nước",
        category: "rooms_house",
        phonics: "/dʒʌɡ/",
        visualKey: "jug",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a glass pitcher jug filled with juice on a pure white background",
      },
      {
        word: "bread",
        meaningVi: "bánh mì",
        category: "food_drink",
        phonics: "/bred/",
        visualKey: "bread",
        imagePrompt:
          "Cute flat vector primary textbook clipart of sliced golden toast bread on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Pass me the ___, please.",
        usageVi: "Nhờ người khác đưa giúp đồ ăn hoặc đồ vật trên bàn",
        question: "Pass me the jam, please.",
        answer: "Here you are.",
        exampleVi: "Làm ơn đưa giúp mình lọ mứt. - Của bạn đây.",
        visualKey: "jam",
      },
      {
        pattern: "Pass me the ___, please. - Here you are.",
        usageVi: "Lịch sự nhờ đưa bình nước hoặc thạch",
        question: "Mary, pass me the juice, please.",
        answer: "Here you are, Bill.",
        exampleVi: "Mary ơi, làm ơn đưa giúp mình ly nước ép. - Của cậu đây Bill.",
        visualKey: "orange_juice",
      },
    ],
  },
  {
    id: "gs-g2-u8",
    bookId: "global-success",
    grade: 2,
    semester: 1,
    unitNumber: 8,
    title: "Unit 8: In the village",
    topicVi: "Ở ngôi làng (Âm V /v/)",
    phonicsFocus: ["Vv", "/v/"],
    vocabulary: [
      {
        word: "van",
        meaningVi: "xe tải nhỏ",
        category: "transport",
        phonics: "/væn/",
        visualKey: "van",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pastel blue minivan on a pure white background",
      },
      {
        word: "village",
        meaningVi: "ngôi làng",
        category: "places",
        phonics: "/ˈvɪlɪdʒ/",
        visualKey: "village",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a peaceful green Vietnamese village with small houses and trees on a pure white background",
      },
      {
        word: "volleyball",
        meaningVi: "bóng chuyền",
        category: "hobbies_sports",
        phonics: "/ˈvɒlibɔːl/",
        visualKey: "volleyball",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a white and yellow volleyball on a pure white background",
      },
      {
        word: "vase",
        meaningVi: "lọ hoa",
        category: "rooms_house",
        phonics: "/vɑːz/",
        visualKey: "vase",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a ceramic flower vase with daisies on a pure white background",
      },
      {
        word: "draw",
        meaningVi: "vẽ tranh",
        category: "actions",
        phonics: "/drɔː/",
        visualKey: "draw_picture",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child drawing on paper with colored pencils on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Can you draw a ___? - Yes, I can.",
        usageVi: "Hỏi bạn có biết vẽ vật gì đó không (khẳng định)",
        question: "Can you draw a van, Nam?",
        answer: "Yes, I can.",
        exampleVi: "Bạn có thể vẽ một chiếc xe tải nhỏ không Nam? - Có, mình vẽ được.",
        visualKey: "van",
      },
      {
        pattern: "Can you draw a ___? - No, I can't.",
        usageVi: "Hỏi bạn có biết vẽ vật gì đó không (phủ định)",
        question: "Can you draw a village, Minh?",
        answer: "No, I can't.",
        exampleVi: "Bạn có thể vẽ một ngôi làng không Minh? - Không, mình không vẽ được.",
        visualKey: "village",
      },
    ],
  },
  {
    id: "gs-g2-u9",
    bookId: "global-success",
    grade: 2,
    semester: 2,
    unitNumber: 9,
    title: "Unit 9: In the grocery store",
    topicVi: "Ở cửa hàng tạp hóa (Âm Y /j/)",
    phonicsFocus: ["Yy", "/j/"],
    vocabulary: [
      {
        word: "yo-yo",
        meaningVi: "con quay yo-yo",
        category: "toys",
        phonics: "/ˈjəʊ jəʊ/",
        visualKey: "yoyo",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a red and yellow yo-yo toy with string on a pure white background",
      },
      {
        word: "yogurt",
        meaningVi: "sữa chua",
        category: "food_drink",
        phonics: "/ˈjɒɡət/",
        visualKey: "yogurt",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cup of strawberry yogurt with a spoon on a pure white background",
      },
      {
        word: "yams",
        meaningVi: "củ khoai từ / khoai mỡ",
        category: "food_drink",
        phonics: "/jæmz/",
        visualKey: "yams",
        imagePrompt:
          "Cute flat vector primary textbook clipart of fresh brown yams in a basket on a pure white background",
      },
      {
        word: "yellow",
        meaningVi: "màu vàng",
        category: "colours",
        phonics: "/ˈjeləʊ/",
        visualKey: "colour_yellow",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright yellow paint splash on a pure white background",
      },
      {
        word: "sweets",
        meaningVi: "kẹo ngọt",
        category: "food_drink",
        phonics: "/swiːts/",
        visualKey: "sweets",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful wrapped candies on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What do you want? - I want some ___.",
        usageVi: "Hỏi và trả lời muốn mua món đồ gì ở tiệm tạp hóa",
        question: "What do you want, Mai?",
        answer: "I want some yogurt.",
        exampleVi: "Con muốn mua gì nào Mai? - Con muốn một ít sữa chua ạ.",
        visualKey: "yogurt",
      },
      {
        pattern: "What do you want? - I want a ___.",
        usageVi: "Nói mình muốn một món đồ chơi đếm được",
        question: "What do you want, Bill?",
        answer: "I want a yo-yo.",
        exampleVi: "Con muốn gì nào Bill? - Con muốn một cái yo-yo ạ.",
        visualKey: "yoyo",
      },
    ],
  },
  {
    id: "gs-g2-u10",
    bookId: "global-success",
    grade: 2,
    semester: 2,
    unitNumber: 10,
    title: "Unit 10: At the zoo",
    topicVi: "Ở sở thú (Âm Z /z/)",
    phonicsFocus: ["Zz", "/z/"],
    vocabulary: [
      {
        word: "zebra",
        meaningVi: "ngựa vằn",
        category: "animals",
        phonics: "/ˈzebrə/",
        visualKey: "zebra",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly black-and-white striped zebra on a pure white background",
      },
      {
        word: "zebu",
        meaningVi: "bò u",
        category: "animals",
        phonics: "/ˈziːbuː/",
        visualKey: "zebu",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a gentle brown zebu cattle with a shoulder hump on a pure white background",
      },
      {
        word: "zoo",
        meaningVi: "sở thú",
        category: "places",
        phonics: "/zuː/",
        visualKey: "zoo",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful zoo entrance arch with animal signs on a pure white background",
      },
      {
        word: "elephant",
        meaningVi: "con voi",
        category: "animals",
        phonics: "/ˈelɪfənt/",
        visualKey: "elephant",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute baby grey elephant smiling on a pure white background",
      },
      {
        word: "bear",
        meaningVi: "con gấu",
        category: "animals",
        phonics: "/beə/",
        visualKey: "bear",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly brown bear waving on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Do you like the ___? - Yes, I do.",
        usageVi: "Hỏi bạn có thích con vật ở sở thú không (khẳng định)",
        question: "Do you like the zebra, Lucy?",
        answer: "Yes, I do.",
        exampleVi: "Bạn có thích chú ngựa vằn không Lucy? - Có, mình rất thích.",
        visualKey: "zebra",
      },
      {
        pattern: "Do you like the ___? - No, I don't.",
        usageVi: "Hỏi bạn có thích con vật ở sở thú không (phủ định)",
        question: "Do you like the zebu, Ben?",
        answer: "No, I don't. I like the monkey.",
        exampleVi: "Bạn có thích con bò u không Ben? - Không, mình thích chú khỉ hơn.",
        visualKey: "zebu",
      },
    ],
  },
  {
    id: "gs-g2-u11",
    bookId: "global-success",
    grade: 2,
    semester: 2,
    unitNumber: 11,
    title: "Unit 11: In the playground",
    topicVi: "Ở sân chơi (Âm i-e /aɪ/)",
    phonicsFocus: ["i-e", "/aɪ/"],
    vocabulary: [
      {
        word: "sliding",
        meaningVi: "đang chơi cầu trượt",
        category: "hobbies_sports",
        phonics: "/ˈslaɪdɪŋ/",
        visualKey: "sliding",
        imagePrompt:
          "Cute flat vector primary textbook clipart of happy kids sliding down a playground slide on a pure white background",
      },
      {
        word: "riding",
        meaningVi: "đang đạp xe",
        category: "hobbies_sports",
        phonics: "/ˈraɪdɪŋ/",
        visualKey: "ride_bike",
        imagePrompt:
          "Cute flat vector primary textbook clipart of children riding bicycles in a park on a pure white background",
      },
      {
        word: "driving",
        meaningVi: "đang lái xe đồ chơi",
        category: "hobbies_sports",
        phonics: "/ˈdraɪvɪŋ/",
        visualKey: "driving_toy_car",
        imagePrompt:
          "Cute flat vector primary textbook clipart of kids driving bumper toy cars in a playground on a pure white background",
      },
      {
        word: "swing",
        meaningVi: "xích đu",
        category: "toys",
        phonics: "/swɪŋ/",
        visualKey: "swing",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful playground swing set on a pure white background",
      },
      {
        word: "slide",
        meaningVi: "cầu trượt",
        category: "toys",
        phonics: "/slaɪd/",
        visualKey: "slide",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright yellow and red playground slide on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "They're ___.",
        usageVi: "Mô tả hoạt động các bạn đang chơi ở sân chơi",
        question: "Look at Bill and Ben!",
        answer: "They're driving.",
        exampleVi: "Nhìn Bill và Ben kìa! - Các bạn ấy đang lái xe đồ chơi.",
        visualKey: "driving_toy_car",
      },
      {
        pattern: "What are they doing? - They're ___.",
        usageVi: "Hỏi và trả lời một nhóm bạn đang làm gì",
        question: "Look at Mai and Mary! Are they riding bikes?",
        answer: "No, they're sliding.",
        exampleVi: "Nhìn Mai và Mary kìa! Họ đang đi xe đạp à? - Không, họ đang chơi cầu trượt.",
        visualKey: "sliding",
      },
    ],
  },
  {
    id: "gs-g2-u12",
    bookId: "global-success",
    grade: 2,
    semester: 2,
    unitNumber: 12,
    title: "Unit 12: At the cafe",
    topicVi: "Ở quán cà phê (Âm a-e /eɪ/)",
    phonicsFocus: ["a-e", "/eɪ/"],
    vocabulary: [
      {
        word: "cake",
        meaningVi: "bánh kem / bánh ngọt",
        category: "food_drink",
        phonics: "/keɪk/",
        visualKey: "cake",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a slice of sponge cake with cream on a plate on a pure white background",
      },
      {
        word: "grapes",
        meaningVi: "chùm nho",
        category: "food_drink",
        phonics: "/ɡreɪps/",
        visualKey: "grapes",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bunch of juicy purple grapes on a pure white background",
      },
      {
        word: "table",
        meaningVi: "cái bàn",
        category: "rooms_house",
        phonics: "/ˈteɪbl/",
        visualKey: "table",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a round wooden cafe table on a pure white background",
      },
      {
        word: "plate",
        meaningVi: "cái đĩa",
        category: "rooms_house",
        phonics: "/pleɪt/",
        visualKey: "plate",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a clean white porcelain plate on a pure white background",
      },
      {
        word: "tea",
        meaningVi: "trà",
        category: "food_drink",
        phonics: "/tiː/",
        visualKey: "tea_cup",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a warm cup of tea on a saucer on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "The ___ is on the table.",
        usageVi: "Mô tả vị trí một món ăn ở trên bàn (số ít)",
        question: "Where is the cake, Lucy?",
        answer: "The cake is on the table.",
        exampleVi: "Cái bánh ở đâu vậy Lucy? - Cái bánh ở trên bàn.",
        visualKey: "cake",
      },
      {
        pattern: "The ___ are on the table.",
        usageVi: "Mô tả vị trí các món ăn ở trên bàn (số nhiều)",
        question: "Look at the cafe table, Minh!",
        answer: "The grapes are on the table.",
        exampleVi: "Nhìn lên bàn kìa Minh! - Chùm nho đang ở trên bàn.",
        visualKey: "grapes",
      },
    ],
  },
  {
    id: "gs-g2-u13",
    bookId: "global-success",
    grade: 2,
    semester: 2,
    unitNumber: 13,
    title: "Unit 13: In the maths class",
    topicVi: "Ở giờ học Toán (Số đếm 11–15)",
    phonicsFocus: ["th", "/θ/", "ee", "/iː/"],
    vocabulary: [
      {
        word: "eleven",
        meaningVi: "số mười một (11)",
        category: "numbers",
        phonics: "/ɪˈlevn/",
        visualKey: "number_11",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful number 11 blocks on a pure white background",
      },
      {
        word: "twelve",
        meaningVi: "số mười hai (12)",
        category: "numbers",
        phonics: "/twelv/",
        visualKey: "number_12",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful number 12 blocks on a pure white background",
      },
      {
        word: "thirteen",
        meaningVi: "số mười ba (13)",
        category: "numbers",
        phonics: "/ˌθɜːˈtiːn/",
        visualKey: "number_13",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful number 13 blocks on a pure white background",
      },
      {
        word: "fourteen",
        meaningVi: "số mười bốn (14)",
        category: "numbers",
        phonics: "/ˌfɔːˈtiːn/",
        visualKey: "number_14",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful number 14 blocks on a pure white background",
      },
      {
        word: "fifteen",
        meaningVi: "số mười lăm (15)",
        category: "numbers",
        phonics: "/ˌfɪfˈtiːn/",
        visualKey: "number_15",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful number 15 blocks on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What number is it? - It's ___.",
        usageVi: "Hỏi và trả lời đây là con số mấy",
        question: "What number is it, Nam?",
        answer: "It's thirteen.",
        exampleVi: "Đó là số mấy vậy Nam? - Đó là số mười ba.",
        visualKey: "number_13",
      },
      {
        pattern: "What number is it? - It's ___.",
        usageVi: "Ôn luyện các số từ 11 đến 15 trong giờ Toán",
        question: "Mr Long asks: What number is it, Linh?",
        answer: "It's fifteen.",
        exampleVi: "Thầy Long hỏi: Đây là số mấy vậy Linh? - Thưa thầy, đó là số mười lăm ạ.",
        visualKey: "number_15",
      },
    ],
  },
  {
    id: "gs-g2-u14",
    bookId: "global-success",
    grade: 2,
    semester: 2,
    unitNumber: 14,
    title: "Unit 14: At home",
    topicVi: "Ở nhà (Gia đình & Số đếm 16–20, Âm o-e /əʊ/)",
    phonicsFocus: ["o-e", "/əʊ/"],
    vocabulary: [
      {
        word: "brother",
        meaningVi: "anh trai / em trai",
        category: "family",
        phonics: "/ˈbrʌðə/",
        visualKey: "brother",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful older brother waving on a pure white background",
      },
      {
        word: "sister",
        meaningVi: "chị gái / em gái",
        category: "family",
        phonics: "/ˈsɪstə/",
        visualKey: "sister",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling older sister with a headband on a pure white background",
      },
      {
        word: "grandmother",
        meaningVi: "bà (nội / ngoại)",
        category: "family",
        phonics: "/ˈɡrænmʌðə/",
        visualKey: "grandmother",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a kind grandmother with silver hair and glasses on a pure white background",
      },
      {
        word: "eighteen",
        meaningVi: "số mười tám (18)",
        category: "numbers",
        phonics: "/ˌeɪˈtiːn/",
        visualKey: "number_18",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful number 18 on a pure white background",
      },
      {
        word: "twenty",
        meaningVi: "số hai mươi (20)",
        category: "numbers",
        phonics: "/ˈtwenti/",
        visualKey: "number_20",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful number 20 on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "How old is your ___? - He's ___.",
        usageVi: "Hỏi và trả lời tuổi của anh trai",
        question: "How old is your brother, Mai?",
        answer: "He's eighteen.",
        exampleVi: "Anh trai của bạn bao nhiêu tuổi vậy Mai? - Anh ấy mười tám tuổi.",
        visualKey: "brother",
      },
      {
        pattern: "How old is your ___? - She's ___.",
        usageVi: "Hỏi và trả lời tuổi của chị gái",
        question: "How old is your sister, Ben?",
        answer: "She's twenty.",
        exampleVi: "Chị gái của bạn bao nhiêu tuổi vậy Ben? - Chị ấy hai mươi tuổi.",
        visualKey: "sister",
      },
    ],
  },
  {
    id: "gs-g2-u15",
    bookId: "global-success",
    grade: 2,
    semester: 2,
    unitNumber: 15,
    title: "Unit 15: In the clothes shop",
    topicVi: "Ở cửa hàng quần áo (Âm sh /ʃ/)",
    phonicsFocus: ["sh", "/ʃ/"],
    vocabulary: [
      {
        word: "shirts",
        meaningVi: "những chiếc áo sơ mi",
        category: "clothes",
        phonics: "/ʃɜːts/",
        visualKey: "shirts",
        imagePrompt:
          "Cute flat vector primary textbook clipart of neatly folded pastel button shirts on a pure white background",
      },
      {
        word: "shoes",
        meaningVi: "đôi giày",
        category: "clothes",
        phonics: "/ʃuːz/",
        visualKey: "shoes",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pair of colorful kids sneakers on a pure white background",
      },
      {
        word: "shorts",
        meaningVi: "quần đùi / quần soóc",
        category: "clothes",
        phonics: "/ʃɔːts/",
        visualKey: "shorts",
        imagePrompt:
          "Cute flat vector primary textbook clipart of blue summer cotton shorts on a pure white background",
      },
      {
        word: "shop",
        meaningVi: "cửa hàng",
        category: "places",
        phonics: "/ʃɒp/",
        visualKey: "clothes_shop",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute storefront clothes shop with an awning on a pure white background",
      },
      {
        word: "T-shirt",
        meaningVi: "áo phông",
        category: "clothes",
        phonics: "/ˈtiː ʃɜːt/",
        visualKey: "tshirt",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright orange T-shirt with a star print on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Look at these ___!",
        usageVi: "Chỉ cho người khác xem quần áo ở gần (số nhiều)",
        question: "Look at these shoes, Mother!",
        answer: "They're very nice.",
        exampleVi: "Mẹ nhìn đôi giày này xem! - Chúng đẹp lắm.",
        visualKey: "shoes",
      },
      {
        pattern: "Where are the ___? - Over there.",
        usageVi: "Hỏi vị trí các món quần áo trong cửa hàng",
        question: "Where are the shirts, Ms Hoa?",
        answer: "Over there.",
        exampleVi: "Những chiếc áo sơ mi ở đâu vậy cô Hoa? - Ở đằng kia kìa.",
        visualKey: "shirts",
      },
    ],
  },
  {
    id: "gs-g2-u16",
    bookId: "global-success",
    grade: 2,
    semester: 2,
    unitNumber: 16,
    title: "Unit 16: At the campsite",
    topicVi: "Ở khu cắm trại (Âm t /t/ & nt /nt/)",
    phonicsFocus: ["t", "/t/", "nt", "/nt/"],
    vocabulary: [
      {
        word: "tent",
        meaningVi: "cái lều trại",
        category: "places",
        phonics: "/tent/",
        visualKey: "tent",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful camping tent on green grass on a pure white background",
      },
      {
        word: "teapot",
        meaningVi: "ấm pha trà",
        category: "rooms_house",
        phonics: "/ˈtiːpɒt/",
        visualKey: "teapot",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute ceramic teapot on a pure white background",
      },
      {
        word: "blanket",
        meaningVi: "tấm chăn / thảm dã ngoại",
        category: "rooms_house",
        phonics: "/ˈblæŋkɪt/",
        visualKey: "picnic_blanket",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a red-and-white checkered picnic blanket on a pure white background",
      },
      {
        word: "near",
        meaningVi: "ở gần",
        category: "adjectives",
        phonics: "/nɪə/",
        visualKey: "near_tent",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a picnic table right next to a camping tent on a pure white background",
      },
      {
        word: "campfire",
        meaningVi: "lửa trại",
        category: "nature",
        phonics: "/ˈkæmpfaɪə/",
        visualKey: "campfire",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cozy glowing campfire with wooden logs on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Is the ___ near the tent? - Yes, it is.",
        usageVi: "Hỏi đồ vật có ở gần lều trại không (khẳng định)",
        question: "Is the blanket near the tent, Ben?",
        answer: "Yes, it is.",
        exampleVi: "Tấm thảm dã ngoại có ở gần lều không Ben? - Có, đúng rồi.",
        visualKey: "picnic_blanket",
      },
      {
        pattern: "Is the ___ near the tent? - No, it isn't.",
        usageVi: "Hỏi đồ vật có ở gần lều trại không (phủ định)",
        question: "Is the teapot near the tent, Lucy?",
        answer: "No, it isn't. It's on the table.",
        exampleVi: "Ấm trà có ở gần lều không Lucy? - Không, nó ở trên bàn.",
        visualKey: "teapot",
      },
    ],
  },

  // =========================================================================
  // GRADE 3 — UNITS 1 TO 20 (SEMESTER 1: 1–10, SEMESTER 2: 11–20)
  // =========================================================================
  {
    id: "gs-g3-u1",
    bookId: "global-success",
    grade: 3,
    semester: 1,
    unitNumber: 1,
    title: "Unit 1: Hello",
    topicVi: "Xin chào & Hỏi thăm sức khỏe",
    phonicsFocus: ["h", "/h/", "b", "/b/"],
    vocabulary: [
      {
        word: "hello",
        meaningVi: "xin chào",
        category: "greetings",
        phonics: "/həˈləʊ/",
        visualKey: "hello_wave",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two school kids waving hello happily on a pure white background",
      },
      {
        word: "hi",
        meaningVi: "chào bạn",
        category: "greetings",
        phonics: "/haɪ/",
        visualKey: "hi_greeting",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling boy saying hi with a speech bubble on a pure white background",
      },
      {
        word: "goodbye",
        meaningVi: "tạm biệt",
        category: "greetings",
        phonics: "/ˌɡʊdˈbaɪ/",
        visualKey: "goodbye_wave",
        imagePrompt:
          "Cute flat vector primary textbook clipart of students waving goodbye at the school gate on a pure white background",
      },
      {
        word: "bye",
        meaningVi: "tạm biệt nhé",
        category: "greetings",
        phonics: "/baɪ/",
        visualKey: "bye_hand",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful girl waving bye on a pure white background",
      },
      {
        word: "fine",
        meaningVi: "khỏe / tốt",
        category: "adjectives",
        phonics: "/faɪn/",
        visualKey: "fine_thumbs_up",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy student giving a thumbs up on a pure white background",
      },
      {
        word: "thank you",
        meaningVi: "cảm ơn bạn",
        category: "greetings",
        phonics: "/ˈθæŋk juː/",
        visualKey: "thank_you",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a polite student bowing slightly with hands together saying thank you on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Hello. / Hi. I'm ___.",
        usageVi: "Chào hỏi và tự giới thiệu tên mình",
        question: "Hello. I'm Ben.",
        answer: "Hi, Ben. I'm Mai.",
        exampleVi: "Xin chào. Mình là Ben. - Chào Ben. Mình là Mai.",
        visualKey: "hello_wave",
      },
      {
        pattern: "How are you? - Fine, thank you.",
        usageVi: "Hỏi thăm sức khỏe và đáp lại lịch sự",
        question: "Hi, Nam. How are you?",
        answer: "Fine, thank you. And you?",
        exampleVi: "Chào Nam. Bạn có khỏe không? - Mình khỏe, cảm ơn bạn. Còn bạn thì sao?",
        visualKey: "fine_thumbs_up",
      },
    ],
  },
  {
    id: "gs-g3-u2",
    bookId: "global-success",
    grade: 3,
    semester: 1,
    unitNumber: 2,
    title: "Unit 2: Our names",
    topicVi: "Tên và tuổi của chúng mình",
    phonicsFocus: ["m", "/m/", "n", "/n/"],
    vocabulary: [
      {
        word: "name",
        meaningVi: "tên",
        category: "greetings",
        phonics: "/neɪm/",
        visualKey: "name_badge",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful student name tag badge on a pure white background",
      },
      {
        word: "seven",
        meaningVi: "số bảy (7)",
        category: "numbers",
        phonics: "/ˈsevn/",
        visualKey: "number_seven",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful number 7 on a pure white background",
      },
      {
        word: "eight",
        meaningVi: "số tám (8)",
        category: "numbers",
        phonics: "/eɪt/",
        visualKey: "number_eight",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful number 8 on a pure white background",
      },
      {
        word: "nine",
        meaningVi: "số chín (9)",
        category: "numbers",
        phonics: "/naɪn/",
        visualKey: "number_nine",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful number 9 on a pure white background",
      },
      {
        word: "ten",
        meaningVi: "số mười (10)",
        category: "numbers",
        phonics: "/ten/",
        visualKey: "number_ten",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful number 10 on a pure white background",
      },
      {
        word: "years old",
        meaningVi: "tuổi",
        category: "numbers",
        phonics: "/jɪəz əʊld/",
        visualKey: "birthday_candles",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a birthday cupcake with number 8 candle on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What's your name? - My name's ___.",
        usageVi: "Hỏi và trả lời tên của bạn",
        question: "What's your name?",
        answer: "My name's Lucy.",
        exampleVi: "Tên của bạn là gì? - Tên của mình là Lucy.",
        visualKey: "name_badge",
      },
      {
        pattern: "How old are you? - I'm ___ years old.",
        usageVi: "Hỏi và trả lời về tuổi",
        question: "How old are you, Minh?",
        answer: "I'm eight years old.",
        exampleVi: "Bạn bao nhiêu tuổi vậy Minh? - Mình tám tuổi.",
        visualKey: "birthday_candles",
      },
    ],
  },
  {
    id: "gs-g3-u3",
    bookId: "global-success",
    grade: 3,
    semester: 1,
    unitNumber: 3,
    title: "Unit 3: Our friends",
    topicVi: "Những người bạn của chúng mình",
    phonicsFocus: ["th", "/ð/", "th", "/θ/"],
    vocabulary: [
      {
        word: "friend",
        meaningVi: "người bạn",
        category: "family",
        phonics: "/frend/",
        visualKey: "friends_together",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two primary school friends smiling side by side on a pure white background",
      },
      {
        word: "teacher",
        meaningVi: "giáo viên",
        category: "jobs",
        phonics: "/ˈtiːtʃə/",
        visualKey: "teacher",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly teacher holding a book in front of a chalkboard on a pure white background",
      },
      {
        word: "Mr",
        meaningVi: "thầy / ông",
        category: "greetings",
        phonics: "/ˈmɪstə/",
        visualKey: "mr_teacher",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a kind male primary teacher waving on a pure white background",
      },
      {
        word: "Ms",
        meaningVi: "cô / bà",
        category: "greetings",
        phonics: "/mɪz/",
        visualKey: "ms_teacher",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a kind female primary teacher smiling on a pure white background",
      },
      {
        word: "this",
        meaningVi: "đây là (ở gần)",
        category: "greetings",
        phonics: "/ðɪs/",
        visualKey: "point_near",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child introducing a friend standing next to them on a pure white background",
      },
      {
        word: "that",
        meaningVi: "kia là (ở xa)",
        category: "greetings",
        phonics: "/ðæt/",
        visualKey: "point_far",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child pointing toward a friend standing at a distance on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "This is ___ / That's ___.",
        usageVi: "Giới thiệu thầy cô hoặc bạn bè ở gần hay ở xa",
        question: "Mai, this is Bill.",
        answer: "Hello, Bill. Nice to meet you.",
        exampleVi: "Mai ơi, đây là Bill. - Xin chào Bill. Rất vui được gặp bạn.",
        visualKey: "friends_together",
      },
      {
        pattern: "Is this / that ___? - Yes, it is. / No, it isn't.",
        usageVi: "Xác nhận xem đây hoặc kia có phải là một người bạn không",
        question: "Is that Mary?",
        answer: "No, it isn't. It's Lucy.",
        exampleVi: "Kia có phải là Mary không? - Không phải đâu. Đó là Lucy.",
        visualKey: "point_far",
      },
    ],
  },
  {
    id: "gs-g3-u4",
    bookId: "global-success",
    grade: 3,
    semester: 1,
    unitNumber: 4,
    title: "Unit 4: Our bodies",
    topicVi: "Cơ thể của chúng mình",
    phonicsFocus: ["ai", "/eɪ/", "ea", "/ɪə/"],
    vocabulary: [
      {
        word: "ear",
        meaningVi: "cái tai",
        category: "body_parts",
        phonics: "/ɪə/",
        visualKey: "ear",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child's ear on a pure white background",
      },
      {
        word: "eye",
        meaningVi: "con mắt",
        category: "body_parts",
        phonics: "/aɪ/",
        visualKey: "eye",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright cartoon eye with eyelashes on a pure white background",
      },
      {
        word: "face",
        meaningVi: "khuôn mặt",
        category: "body_parts",
        phonics: "/feɪs/",
        visualKey: "face",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful child's round face on a pure white background",
      },
      {
        word: "hand",
        meaningVi: "bàn tay",
        category: "body_parts",
        phonics: "/hænd/",
        visualKey: "hand",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child's open hand on a pure white background",
      },
      {
        word: "mouth",
        meaningVi: "cái miệng",
        category: "body_parts",
        phonics: "/maʊθ/",
        visualKey: "mouth",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling mouth showing neat white teeth on a pure white background",
      },
      {
        word: "nose",
        meaningVi: "cái mũi",
        category: "body_parts",
        phonics: "/nəʊz/",
        visualKey: "nose",
        imagePrompt:
          "Cute flat vector primary textbook clipart pointing to a cute button nose on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What's this? - It's a/an ___.",
        usageVi: "Hỏi và trả lời tên bộ phận trên cơ thể",
        question: "What's this, Ben?",
        answer: "It's a nose.",
        exampleVi: "Đây là gì vậy Ben? - Đó là cái mũi.",
        visualKey: "nose",
      },
      {
        pattern: "Touch your ___! / Open your ___!",
        usageVi: "Đưa ra lời yêu cầu với các bộ phận cơ thể",
        question: "Open your mouth, Bill!",
        answer: "Okay, doctor!",
        exampleVi: "Hãy há miệng ra nào Bill! - Vâng ạ, bác sĩ!",
        visualKey: "mouth",
      },
    ],
  },
  {
    id: "gs-g3-u5",
    bookId: "global-success",
    grade: 3,
    semester: 1,
    unitNumber: 5,
    title: "Unit 5: My hobbies",
    topicVi: "Sở thích của em",
    phonicsFocus: ["p", "/p/", "r", "/r/"],
    vocabulary: [
      {
        word: "singing",
        meaningVi: "ca hát",
        category: "hobbies_sports",
        phonics: "/ˈsɪŋɪŋ/",
        visualKey: "singing",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy schoolgirl singing into a microphone with musical notes on a pure white background",
      },
      {
        word: "drawing",
        meaningVi: "vẽ tranh",
        category: "hobbies_sports",
        phonics: "/ˈdrɔːɪŋ/",
        visualKey: "drawing",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a boy drawing a picture with colored pencils on a pure white background",
      },
      {
        word: "dancing",
        meaningVi: "nhảy múa",
        category: "hobbies_sports",
        phonics: "/ˈdɑːnsɪŋ/",
        visualKey: "dancing",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful girl dancing to music on a pure white background",
      },
      {
        word: "swimming",
        meaningVi: "bơi lội",
        category: "hobbies_sports",
        phonics: "/ˈswɪmɪŋ/",
        visualKey: "swimming",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a boy wearing goggles swimming in blue water on a pure white background",
      },
      {
        word: "running",
        meaningVi: "chạy bộ",
        category: "hobbies_sports",
        phonics: "/ˈrʌnɪŋ/",
        visualKey: "running",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sporty kid running in sneakers on a pure white background",
      },
      {
        word: "cooking",
        meaningVi: "nấu ăn",
        category: "hobbies_sports",
        phonics: "/ˈkʊkɪŋ/",
        visualKey: "cooking",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child wearing an apron and chef hat stirring a pot on a pure white background",
      },
      {
        word: "painting",
        meaningVi: "tô màu / vẽ màu nước",
        category: "hobbies_sports",
        phonics: "/ˈpeɪntɪŋ/",
        visualKey: "painting",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a student painting on an easel with a palette and brush on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What's your hobby? - It's ___.",
        usageVi: "Hỏi và trả lời về sở thích cá nhân",
        question: "What's your hobby, Mai?",
        answer: "It's singing.",
        exampleVi: "Sở thích của bạn là gì vậy Mai? - Là ca hát.",
        visualKey: "singing",
      },
      {
        pattern: "What's your hobby? - I like ___.",
        usageVi: "Diễn đạt sở thích bằng cấu trúc I like + V-ing",
        question: "What's your hobby, Bill?",
        answer: "I like swimming and running.",
        exampleVi: "Sở thích của bạn là gì vậy Bill? - Mình thích bơi lội và chạy bộ.",
        visualKey: "swimming",
      },
    ],
  },
  {
    id: "gs-g3-u6",
    bookId: "global-success",
    grade: 3,
    semester: 1,
    unitNumber: 6,
    title: "Unit 6: Our school",
    topicVi: "Trường học của chúng mình",
    phonicsFocus: ["pl", "/pl/", "cl", "/kl/"],
    vocabulary: [
      {
        word: "school",
        meaningVi: "trường học",
        category: "places",
        phonics: "/skuːl/",
        visualKey: "school_building",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright primary school building with a flag on a pure white background",
      },
      {
        word: "classroom",
        meaningVi: "phòng học",
        category: "places",
        phonics: "/ˈklɑːsruːm/",
        visualKey: "classroom",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a neat classroom with green chalkboard and desks on a pure white background",
      },
      {
        word: "library",
        meaningVi: "thư viện",
        category: "places",
        phonics: "/ˈlaɪbrəri/",
        visualKey: "library",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a school library with bookshelves and reading table on a pure white background",
      },
      {
        word: "playground",
        meaningVi: "sân chơi",
        category: "places",
        phonics: "/ˈpleɪɡraʊnd/",
        visualKey: "playground",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sunny school playground with slide and swings on a pure white background",
      },
      {
        word: "computer room",
        meaningVi: "phòng tin học",
        category: "places",
        phonics: "/kəmˈpjuːtə ruːm/",
        visualKey: "computer_room",
        imagePrompt:
          "Cute flat vector primary textbook clipart of desktop computers on desks in a school computer lab on a pure white background",
      },
      {
        word: "art room",
        meaningVi: "phòng mỹ thuật",
        category: "places",
        phonics: "/ɑːt ruːm/",
        visualKey: "art_room",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an art classroom with easels and paint palettes on a pure white background",
      },
      {
        word: "music room",
        meaningVi: "phòng âm nhạc",
        category: "places",
        phonics: "/ˈmjuːzɪk ruːm/",
        visualKey: "music_room",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a music room with piano and musical notes on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Is this our ___? - Yes, it is. / No, it isn't.",
        usageVi: "Hỏi xác nhận một phòng chức năng trong trường",
        question: "Is this our classroom, Minh?",
        answer: "Yes, it is.",
        exampleVi: "Đây có phải là phòng học của chúng mình không Minh? - Đúng rồi.",
        visualKey: "classroom",
      },
      {
        pattern: "Let's go to the ___. - OK, let's go.",
        usageVi: "Rủ bạn cùng đi tới một địa điểm trong trường",
        question: "Let's go to the library, Lucy.",
        answer: "OK, let's go.",
        exampleVi: "Chúng mình cùng đến thư viện nhé Lucy. - Được đấy, đi thôi.",
        visualKey: "library",
      },
    ],
  },
  {
    id: "gs-g3-u7",
    bookId: "global-success",
    grade: 3,
    semester: 1,
    unitNumber: 7,
    title: "Unit 7: Classroom instructions",
    topicVi: "Các hiệu lệnh trong lớp học",
    phonicsFocus: ["sp", "/sp/", "st", "/st/"],
    vocabulary: [
      {
        word: "open your book",
        meaningVi: "mở sách ra",
        category: "actions",
        phonics: "/ˈəʊpən jɔː bʊk/",
        visualKey: "open_book",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a student opening a textbook on a desk on a pure white background",
      },
      {
        word: "close your book",
        meaningVi: "gấp sách lại",
        category: "actions",
        phonics: "/kləʊz jɔː bʊk/",
        visualKey: "close_book",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a student closing a textbook neatly on a pure white background",
      },
      {
        word: "stand up",
        meaningVi: "đứng lên",
        category: "actions",
        phonics: "/stænd ʌp/",
        visualKey: "stand_up",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a student standing up beside their chair with an upward arrow on a pure white background",
      },
      {
        word: "sit down",
        meaningVi: "ngồi xuống",
        category: "actions",
        phonics: "/sɪt daʊn/",
        visualKey: "sit_down",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a student sitting down neatly on a chair with a downward arrow on a pure white background",
      },
      {
        word: "come in",
        meaningVi: "đi vào lớp",
        category: "actions",
        phonics: "/kʌm ɪn/",
        visualKey: "come_in",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a student knocking and stepping into a classroom door on a pure white background",
      },
      {
        word: "speak English",
        meaningVi: "nói tiếng Anh",
        category: "actions",
        phonics: "/spiːk ˈɪŋɡlɪʃ/",
        visualKey: "speak_english",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two students speaking with ABC speech bubbles on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "___, please!",
        usageVi: "Giáo viên đưa ra yêu cầu lịch sự trong lớp học",
        question: "Sit down, please!",
        answer: "Yes, Ms Hoa.",
        exampleVi: "Xin mời các em ngồi xuống! - Vâng ạ, thưa cô Hoa.",
        visualKey: "sit_down",
      },
      {
        pattern: "May I ___? - Yes, you can. / No, you can't.",
        usageVi: "Xin phép thầy cô ra vào lớp hoặc phát biểu",
        question: "May I come in, Mr Long?",
        answer: "Yes, you can.",
        exampleVi: "Em xin phép thầy vào lớp được không ạ? - Được, mời em vào.",
        visualKey: "come_in",
      },
    ],
  },
  {
    id: "gs-g3-u8",
    bookId: "global-success",
    grade: 3,
    semester: 1,
    unitNumber: 8,
    title: "Unit 8: My school things",
    topicVi: "Đồ dùng học tập của em",
    phonicsFocus: ["oo", "/ʊ/", "a", "/æ/"],
    vocabulary: [
      {
        word: "pen",
        meaningVi: "bút mực",
        category: "school_things",
        phonics: "/pen/",
        visualKey: "pen",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sleek blue fountain pen on a pure white background",
      },
      {
        word: "pencil",
        meaningVi: "bút chì",
        category: "school_things",
        phonics: "/ˈpensl/",
        visualKey: "pencil",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a yellow wooden pencil on a pure white background",
      },
      {
        word: "pencil case",
        meaningVi: "hộp bút",
        category: "school_things",
        phonics: "/ˈpensl keɪs/",
        visualKey: "pencil_case",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful zippered pencil case on a pure white background",
      },
      {
        word: "notebook",
        meaningVi: "quyển vở",
        category: "school_things",
        phonics: "/ˈnəʊtbʊk/",
        visualKey: "notebook",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a blue lined student notebook on a pure white background",
      },
      {
        word: "ruler",
        meaningVi: "thước kẻ",
        category: "school_things",
        phonics: "/ˈruːlə/",
        visualKey: "ruler",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a straight plastic centimeter ruler on a pure white background",
      },
      {
        word: "rubber",
        meaningVi: "cục tẩy",
        category: "school_things",
        phonics: "/ˈrʌbə/",
        visualKey: "rubber_eraser",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pink and blue school eraser rubber on a pure white background",
      },
      {
        word: "school bag",
        meaningVi: "cặp sách",
        category: "school_things",
        phonics: "/ˈskuːl bæɡ/",
        visualKey: "school_bag",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sturdy colorful primary school backpack on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "I have a ___.",
        usageVi: "Nói mình có món đồ dùng học tập gì",
        question: "Look, Mai! What do you have?",
        answer: "I have a pencil case.",
        exampleVi: "Nhìn nè Mai! Bạn có gì thế? - Mình có một chiếc hộp bút.",
        visualKey: "pencil_case",
      },
      {
        pattern: "Do you have a ___? - Yes, I do. / No, I don't.",
        usageVi: "Hỏi bạn có đồ dùng học tập nào đó không",
        question: "Do you have a rubber, Nam?",
        answer: "Yes, I do.",
        exampleVi: "Bạn có cục tẩy không Nam? - Có, mình có đấy.",
        visualKey: "rubber_eraser",
      },
    ],
  },
  {
    id: "gs-g3-u9",
    bookId: "global-success",
    grade: 3,
    semester: 1,
    unitNumber: 9,
    title: "Unit 9: Colours",
    topicVi: "Màu sắc quanh em",
    phonicsFocus: ["bl", "/bl/", "br", "/br/"],
    vocabulary: [
      {
        word: "blue",
        meaningVi: "màu xanh dương",
        category: "colours",
        phonics: "/bluː/",
        visualKey: "colour_blue",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright sky blue paint blot on a pure white background",
      },
      {
        word: "brown",
        meaningVi: "màu nâu",
        category: "colours",
        phonics: "/braʊn/",
        visualKey: "colour_brown",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a warm chocolate brown paint blot on a pure white background",
      },
      {
        word: "red",
        meaningVi: "màu đỏ",
        category: "colours",
        phonics: "/red/",
        visualKey: "colour_red",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright red paint blot on a pure white background",
      },
      {
        word: "yellow",
        meaningVi: "màu vàng",
        category: "colours",
        phonics: "/ˈjeləʊ/",
        visualKey: "colour_yellow",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sunny yellow paint blot on a pure white background",
      },
      {
        word: "orange",
        meaningVi: "màu cam",
        category: "colours",
        phonics: "/ˈɒrɪndʒ/",
        visualKey: "colour_orange",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a vibrant orange paint blot on a pure white background",
      },
      {
        word: "green",
        meaningVi: "màu xanh lá cây",
        category: "colours",
        phonics: "/ɡriːn/",
        visualKey: "colour_green",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a fresh leaf green paint blot on a pure white background",
      },
      {
        word: "black",
        meaningVi: "màu đen",
        category: "colours",
        phonics: "/blæk/",
        visualKey: "colour_black",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a black paint blot on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What colour is it? - It's ___.",
        usageVi: "Hỏi và trả lời màu sắc của một đồ vật (số ít)",
        question: "What colour is your school bag, Mary?",
        answer: "It's blue.",
        exampleVi: "Cặp sách của bạn màu gì vậy Mary? - Nó màu xanh dương.",
        visualKey: "colour_blue",
      },
      {
        pattern: "What colour are they? - They're ___.",
        usageVi: "Hỏi và trả lời màu sắc của nhiều đồ vật (số nhiều)",
        question: "What colour are your notebooks, Ben?",
        answer: "They're green and yellow.",
        exampleVi: "Những quyển vở của bạn màu gì vậy Ben? - Chúng màu xanh lá và màu vàng.",
        visualKey: "colour_green",
      },
    ],
  },
  {
    id: "gs-g3-u10",
    bookId: "global-success",
    grade: 3,
    semester: 1,
    unitNumber: 10,
    title: "Unit 10: Break time activities",
    topicVi: "Hoạt động giờ ra chơi",
    phonicsFocus: ["f", "/f/", "v", "/v/"],
    vocabulary: [
      {
        word: "play badminton",
        meaningVi: "chơi cầu lông",
        category: "hobbies_sports",
        phonics: "/pleɪ ˈbædmɪntən/",
        visualKey: "play_badminton",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two children playing badminton with rackets and shuttlecock on a pure white background",
      },
      {
        word: "play basketball",
        meaningVi: "chơi bóng rổ",
        category: "hobbies_sports",
        phonics: "/pleɪ ˈbɑːskɪtbɔːl/",
        visualKey: "play_basketball",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a boy shooting an orange basketball into a hoop on a pure white background",
      },
      {
        word: "play chess",
        meaningVi: "chơi cờ vua",
        category: "hobbies_sports",
        phonics: "/pleɪ tʃes/",
        visualKey: "play_chess",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two kids playing chess at a board on a pure white background",
      },
      {
        word: "play football",
        meaningVi: "chơi bóng đá",
        category: "hobbies_sports",
        phonics: "/pleɪ ˈfʊtbɔːl/",
        visualKey: "play_football",
        imagePrompt:
          "Cute flat vector primary textbook clipart of schoolboys kicking a soccer ball on a pure white background",
      },
      {
        word: "play table tennis",
        meaningVi: "chơi bóng bàn",
        category: "hobbies_sports",
        phonics: "/pleɪ ˈteɪbl tenɪs/",
        visualKey: "play_table_tennis",
        imagePrompt:
          "Cute flat vector primary textbook clipart of kids playing ping pong at a green table on a pure white background",
      },
      {
        word: "chat with friends",
        meaningVi: "trò chuyện với bạn bè",
        category: "hobbies_sports",
        phonics: "/tʃæt wɪð frendz/",
        visualKey: "chat_with_friends",
        imagePrompt:
          "Cute flat vector primary textbook clipart of three school friends chatting happily on a bench on a pure white background",
      },
      {
        word: "do word puzzles",
        meaningVi: "giải ô chữ",
        category: "hobbies_sports",
        phonics: "/duː wɜːd ˈpʌzlz/",
        visualKey: "word_puzzles",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a crossword word puzzle sheet with a pencil on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "I ___ at break time.",
        usageVi: "Kể về hoạt động của mình vào giờ ra chơi",
        question: "It's break time, Bill!",
        answer: "I play football at break time.",
        exampleVi: "Đến giờ ra chơi rồi Bill! - Mình chơi bóng đá vào giờ ra chơi.",
        visualKey: "play_football",
      },
      {
        pattern: "What do you do at break time? - I ___.",
        usageVi: "Hỏi và trả lời bạn làm gì vào giờ giải lao",
        question: "What do you do at break time, Mai?",
        answer: "I play badminton and chat with friends.",
        exampleVi: "Bạn làm gì vào giờ ra chơi vậy Mai? - Mình chơi cầu lông và trò chuyện với các bạn.",
        visualKey: "play_badminton",
      },
    ],
  },
  {
    id: "gs-g3-u11",
    bookId: "global-success",
    grade: 3,
    semester: 2,
    unitNumber: 11,
    title: "Unit 11: My family",
    topicVi: "Gia đình của em",
    phonicsFocus: ["o", "/ɒ/", "u", "/ʌ/"],
    vocabulary: [
      {
        word: "father",
        meaningVi: "bố / ba",
        category: "family",
        phonics: "/ˈfɑːðə/",
        visualKey: "father",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a kind father wearing glasses and smiling on a pure white background",
      },
      {
        word: "mother",
        meaningVi: "mẹ / má",
        category: "family",
        phonics: "/ˈmʌðə/",
        visualKey: "mother",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a warm smiling mother on a pure white background",
      },
      {
        word: "brother",
        meaningVi: "anh trai / em trai",
        category: "family",
        phonics: "/ˈbrʌðə/",
        visualKey: "brother",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a teenage brother smiling cheerfully on a pure white background",
      },
      {
        word: "sister",
        meaningVi: "chị gái / em gái",
        category: "family",
        phonics: "/ˈsɪstə/",
        visualKey: "sister",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sweet sister with pigtails on a pure white background",
      },
      {
        word: "eleven",
        meaningVi: "mười một (11)",
        category: "numbers",
        phonics: "/ɪˈlevn/",
        visualKey: "number_11",
        imagePrompt:
          "Cute flat vector primary textbook clipart of bright number 11 on a pure white background",
      },
      {
        word: "fourteen",
        meaningVi: "mười bốn (14)",
        category: "numbers",
        phonics: "/ˌfɔːˈtiːn/",
        visualKey: "number_14",
        imagePrompt:
          "Cute flat vector primary textbook clipart of bright number 14 on a pure white background",
      },
      {
        word: "nineteen",
        meaningVi: "mười chín (19)",
        category: "numbers",
        phonics: "/ˌnaɪnˈtiːn/",
        visualKey: "number_19",
        imagePrompt:
          "Cute flat vector primary textbook clipart of bright number 19 on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Who's this / that? - It's my ___.",
        usageVi: "Hỏi và giới thiệu các thành viên trong gia đình",
        question: "Who's this in the photo, Lucy?",
        answer: "It's my mother.",
        exampleVi: "Ai đây trong bức ảnh vậy Lucy? - Đó là mẹ của mình.",
        visualKey: "mother",
      },
      {
        pattern: "How old is he / she? - He's / She's ___ years old.",
        usageVi: "Hỏi và trả lời tuổi của anh chị em trong nhà",
        question: "How old is your sister, Nam?",
        answer: "She's fourteen years old.",
        exampleVi: "Chị gái của bạn bao nhiêu tuổi vậy Nam? - Chị ấy mười bốn tuổi.",
        visualKey: "sister",
      },
    ],
  },
  {
    id: "gs-g3-u12",
    bookId: "global-success",
    grade: 3,
    semester: 2,
    unitNumber: 12,
    title: "Unit 12: Jobs",
    topicVi: "Nghề nghiệp quanh ta",
    phonicsFocus: ["er", "/ə/", "or", "/ɔː/"],
    vocabulary: [
      {
        word: "doctor",
        meaningVi: "bác sĩ",
        category: "jobs",
        phonics: "/ˈdɒktə/",
        visualKey: "doctor",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly doctor in a white coat with a stethoscope on a pure white background",
      },
      {
        word: "nurse",
        meaningVi: "y tá",
        category: "jobs",
        phonics: "/nɜːs/",
        visualKey: "nurse",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a caring nurse holding a clipboard on a pure white background",
      },
      {
        word: "teacher",
        meaningVi: "giáo viên",
        category: "jobs",
        phonics: "/ˈtiːtʃə/",
        visualKey: "teacher",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling teacher pointing to a board on a pure white background",
      },
      {
        word: "driver",
        meaningVi: "tài xế / lái xe",
        category: "jobs",
        phonics: "/ˈdraɪvə/",
        visualKey: "driver",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful bus driver holding a steering wheel on a pure white background",
      },
      {
        word: "farmer",
        meaningVi: "nông dân",
        category: "jobs",
        phonics: "/ˈfɑːmə/",
        visualKey: "farmer",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy farmer wearing a straw hat holding vegetables on a pure white background",
      },
      {
        word: "worker",
        meaningVi: "công nhân",
        category: "jobs",
        phonics: "/ˈwɜːkə/",
        visualKey: "factory_worker",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a factory worker wearing a yellow safety helmet on a pure white background",
      },
      {
        word: "cook",
        meaningVi: "đầu bếp",
        category: "jobs",
        phonics: "/kʊk/",
        visualKey: "chef_cook",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling chef wearing a tall white chef hat on a pure white background",
      },
      {
        word: "singer",
        meaningVi: "ca sĩ",
        category: "jobs",
        phonics: "/ˈsɪŋə/",
        visualKey: "singer",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pop singer holding a microphone on stage on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What's his / her job? - He's / She's a ___.",
        usageVi: "Hỏi và trả lời về nghề nghiệp của bố mẹ hoặc người thân",
        question: "What's his job, Mai?",
        answer: "He's a doctor.",
        exampleVi: "Nghề nghiệp của ông ấy là gì vậy Mai? - Ông ấy là bác sĩ.",
        visualKey: "doctor",
      },
      {
        pattern: "Is he / she a ___? - Yes, he / she is. / No, he / she isn't.",
        usageVi: "Hỏi xác nhận nghề nghiệp của một người",
        question: "Is your mother a teacher, Minh?",
        answer: "No, she isn't. She's a nurse.",
        exampleVi: "Mẹ của bạn là giáo viên phải không Minh? - Không phải. Mẹ mình là y tá.",
        visualKey: "nurse",
      },
    ],
  },
  {
    id: "gs-g3-u13",
    bookId: "global-success",
    grade: 3,
    semester: 2,
    unitNumber: 13,
    title: "Unit 13: My house",
    topicVi: "Ngôi nhà của em",
    phonicsFocus: ["ou", "/aʊ/", "ow", "/aʊ/"],
    vocabulary: [
      {
        word: "living room",
        meaningVi: "phòng khách",
        category: "rooms_house",
        phonics: "/ˈlɪvɪŋ ruːm/",
        visualKey: "living_room",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cozy living room with sofa and coffee table on a pure white background",
      },
      {
        word: "bedroom",
        meaningVi: "phòng ngủ",
        category: "rooms_house",
        phonics: "/ˈbedruːm/",
        visualKey: "bedroom",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a tidy child's bedroom with bed and nightstand on a pure white background",
      },
      {
        word: "kitchen",
        meaningVi: "phòng bếp",
        category: "rooms_house",
        phonics: "/ˈkɪtʃɪn/",
        visualKey: "kitchen",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright home kitchen with stove and cabinets on a pure white background",
      },
      {
        word: "bathroom",
        meaningVi: "phòng tắm",
        category: "rooms_house",
        phonics: "/ˈbɑːθruːm/",
        visualKey: "bathroom",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a clean bathroom with sink, mirror and bathtub on a pure white background",
      },
      {
        word: "table",
        meaningVi: "cái bàn",
        category: "rooms_house",
        phonics: "/ˈteɪbl/",
        visualKey: "table",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a wooden dining table on a pure white background",
      },
      {
        word: "chair",
        meaningVi: "cái ghế",
        category: "rooms_house",
        phonics: "/tʃeə/",
        visualKey: "chair",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a wooden chair on a pure white background",
      },
      {
        word: "lamp",
        meaningVi: "cái đèn ngủ / đèn bàn",
        category: "rooms_house",
        phonics: "/læmp/",
        visualKey: "lamp",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute table lamp with a warm shade on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Where's the ___? - It's here / there.",
        usageVi: "Hỏi vị trí của một phòng hoặc đồ vật số ít trong nhà",
        question: "Where's the living room, Mai?",
        answer: "It's here.",
        exampleVi: "Phòng khách ở đâu vậy Mai? - Nó ở ngay đây.",
        visualKey: "living_room",
      },
      {
        pattern: "Where are the ___? - They're in the ___.",
        usageVi: "Hỏi vị trí của các đồ vật số nhiều trong nhà",
        question: "Where are the chairs, Nam?",
        answer: "They're in the kitchen.",
        exampleVi: "Những chiếc ghế ở đâu vậy Nam? - Chúng ở trong bếp.",
        visualKey: "kitchen",
      },
    ],
  },
  {
    id: "gs-g3-u14",
    bookId: "global-success",
    grade: 3,
    semester: 2,
    unitNumber: 14,
    title: "Unit 14: My bedroom",
    topicVi: "Phòng ngủ của em",
    phonicsFocus: ["oo", "/uː/", "oo", "/ʊ/"],
    vocabulary: [
      {
        word: "bed",
        meaningVi: "giường ngủ",
        category: "rooms_house",
        phonics: "/bed/",
        visualKey: "bed",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a neat wooden bed with blue blanket on a pure white background",
      },
      {
        word: "desk",
        meaningVi: "bàn học",
        category: "rooms_house",
        phonics: "/desk/",
        visualKey: "desk",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a student desk with books on a pure white background",
      },
      {
        word: "door",
        meaningVi: "cửa ra vào",
        category: "rooms_house",
        phonics: "/dɔː/",
        visualKey: "door",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pastel bedroom door on a pure white background",
      },
      {
        word: "window",
        meaningVi: "cửa sổ",
        category: "rooms_house",
        phonics: "/ˈwɪndəʊ/",
        visualKey: "window",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright bedroom window with curtains on a pure white background",
      },
      {
        word: "big",
        meaningVi: "to / lớn",
        category: "adjectives",
        phonics: "/bɪɡ/",
        visualKey: "big_box",
        imagePrompt:
          "Cute flat vector primary textbook clipart comparing a big bed next to a tiny stool on a pure white background",
      },
      {
        word: "small",
        meaningVi: "nhỏ / bé",
        category: "adjectives",
        phonics: "/smɔːl/",
        visualKey: "small_chair",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a small cute wooden chair on a pure white background",
      },
      {
        word: "new",
        meaningVi: "mới",
        category: "adjectives",
        phonics: "/njuː/",
        visualKey: "new_lamp",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a shiny new desk lamp with sparkles on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "There's a ___ in the room. / There are ___ in the room.",
        usageVi: "Mô tả có những đồ vật nào trong phòng ngủ",
        question: "Tell me about your bedroom, Linh!",
        answer: "There's a bed and two windows in the room.",
        exampleVi: "Hãy kể về phòng ngủ của bạn đi Linh! - Có một chiếc giường và hai cửa sổ trong phòng.",
        visualKey: "bed",
      },
      {
        pattern: "The ___ is ___. / The ___ are ___.",
        usageVi: "Miêu tả đặc điểm (to, nhỏ, cũ, mới) của đồ vật trong phòng",
        question: "Look at the desk in your bedroom, Ben!",
        answer: "The desk is big and new.",
        exampleVi: "Nhìn chiếc bàn học trong phòng ngủ của bạn kìa Ben! - Chiếc bàn học to và mới.",
        visualKey: "desk",
      },
    ],
  },
  {
    id: "gs-g3-u15",
    bookId: "global-success",
    grade: 3,
    semester: 2,
    unitNumber: 15,
    title: "Unit 15: At the dining table",
    topicVi: "Ở bàn ăn gia đình",
    phonicsFocus: ["e", "/e/", "ea", "/iː/"],
    vocabulary: [
      {
        word: "rice",
        meaningVi: "cơm",
        category: "food_drink",
        phonics: "/raɪs/",
        visualKey: "rice_bowl",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bowl of fluffy white steamed rice on a pure white background",
      },
      {
        word: "meat",
        meaningVi: "thịt",
        category: "food_drink",
        phonics: "/miːt/",
        visualKey: "meat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of cooked sliced roast meat on a plate on a pure white background",
      },
      {
        word: "eggs",
        meaningVi: "trứng",
        category: "food_drink",
        phonics: "/eɡz/",
        visualKey: "fried_eggs",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two sunny-side-up fried eggs on a plate on a pure white background",
      },
      {
        word: "bread",
        meaningVi: "bánh mì",
        category: "food_drink",
        phonics: "/bred/",
        visualKey: "bread",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a warm loaf of bakery bread on a pure white background",
      },
      {
        word: "beans",
        meaningVi: "đậu",
        category: "food_drink",
        phonics: "/biːnz/",
        visualKey: "green_beans",
        imagePrompt:
          "Cute flat vector primary textbook clipart of fresh green beans in a bowl on a pure white background",
      },
      {
        word: "juice",
        meaningVi: "nước trái cây",
        category: "food_drink",
        phonics: "/dʒuːs/",
        visualKey: "orange_juice",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a glass of fresh orange juice on a pure white background",
      },
      {
        word: "milk",
        meaningVi: "sữa",
        category: "food_drink",
        phonics: "/mɪlk/",
        visualKey: "milk",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a glass of white milk on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Would you like some ___? - Yes, please. / No, thanks.",
        usageVi: "Mời ai đó dùng món ăn hoặc thức uống một cách lịch sự",
        question: "Would you like some rice and meat, Nam?",
        answer: "Yes, please.",
        exampleVi: "Con có muốn ăn một ít cơm và thịt không Nam? - Dạ có, cho con xin ạ.",
        visualKey: "rice_bowl",
      },
      {
        pattern: "What would you like to eat / drink? - I'd like some ___, please.",
        usageVi: "Hỏi và trả lời muốn ăn hoặc uống gì",
        question: "What would you like to drink, Lucy?",
        answer: "I'd like some milk, please.",
        exampleVi: "Bạn muốn uống gì vậy Lucy? - Cho mình xin một ít sữa nhé.",
        visualKey: "milk",
      },
    ],
  },
  {
    id: "gs-g3-u16",
    bookId: "global-success",
    grade: 3,
    semester: 2,
    unitNumber: 16,
    title: "Unit 16: My pets",
    topicVi: "Thú cưng của em",
    phonicsFocus: ["o", "/ɒ/", "o", "/əʊ/"],
    vocabulary: [
      {
        word: "dog",
        meaningVi: "chó cưng",
        category: "animals",
        phonics: "/dɒɡ/",
        visualKey: "dog",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly pet puppy wearing a red collar on a pure white background",
      },
      {
        word: "cat",
        meaningVi: "mèo cưng",
        category: "animals",
        phonics: "/kæt/",
        visualKey: "cat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute pet kitten sitting happily on a pure white background",
      },
      {
        word: "bird",
        meaningVi: "chim cảnh",
        category: "animals",
        phonics: "/bɜːd/",
        visualKey: "bird",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful blue songbird perching on a branch on a pure white background",
      },
      {
        word: "parrot",
        meaningVi: "con vẹt",
        category: "animals",
        phonics: "/ˈpærət/",
        visualKey: "parrot",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful green and red parrot on a pure white background",
      },
      {
        word: "rabbit",
        meaningVi: "con thỏ",
        category: "animals",
        phonics: "/ˈræbɪt/",
        visualKey: "rabbit",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a fluffy white pet rabbit on a pure white background",
      },
      {
        word: "goldfish",
        meaningVi: "cá vàng",
        category: "animals",
        phonics: "/ˈɡəʊldfɪʃ/",
        visualKey: "goldfish",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an orange goldfish swimming in a round glass bowl on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Do you have any ___? - Yes, I do. / No, I don't.",
        usageVi: "Hỏi bạn có nuôi thú cưng nào đó không",
        question: "Do you have any cats, Mai?",
        answer: "Yes, I do.",
        exampleVi: "Bạn có nuôi chú mèo nào không Mai? - Có, mình có nuôi.",
        visualKey: "cat",
      },
      {
        pattern: "How many ___ do you have? - I have ___.",
        usageVi: "Hỏi và trả lời về số lượng thú cưng đang nuôi",
        question: "How many goldfish do you have, Minh?",
        answer: "I have many.",
        exampleVi: "Bạn có bao nhiêu chú cá vàng vậy Minh? - Mình có nhiều lắm.",
        visualKey: "goldfish",
      },
    ],
  },
  {
    id: "gs-g3-u17",
    bookId: "global-success",
    grade: 3,
    semester: 2,
    unitNumber: 17,
    title: "Unit 17: Our toys",
    topicVi: "Đồ chơi của chúng mình",
    phonicsFocus: ["i-e", "/aɪ/", "oy", "/ɔɪ/"],
    vocabulary: [
      {
        word: "car",
        meaningVi: "ô tô đồ chơi",
        category: "toys",
        phonics: "/kɑː/",
        visualKey: "toy_car",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a shiny red toy car on a pure white background",
      },
      {
        word: "kite",
        meaningVi: "cánh diều",
        category: "toys",
        phonics: "/kaɪt/",
        visualKey: "kite",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a rainbow kite with bows on its tail on a pure white background",
      },
      {
        word: "plane",
        meaningVi: "máy bay đồ chơi",
        category: "toys",
        phonics: "/pleɪn/",
        visualKey: "toy_plane",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute blue and white toy airplane on a pure white background",
      },
      {
        word: "train",
        meaningVi: "tàu hỏa đồ chơi",
        category: "toys",
        phonics: "/treɪn/",
        visualKey: "toy_train",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful toy train locomotive on a pure white background",
      },
      {
        word: "ship",
        meaningVi: "tàu thủy đồ chơi",
        category: "toys",
        phonics: "/ʃɪp/",
        visualKey: "toy_ship",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute red and white toy boat ship on a pure white background",
      },
      {
        word: "truck",
        meaningVi: "xe tải đồ chơi",
        category: "toys",
        phonics: "/trʌk/",
        visualKey: "toy_truck",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a yellow dump truck toy on a pure white background",
      },
      {
        word: "teddy bear",
        meaningVi: "gấu bông",
        category: "toys",
        phonics: "/ˈtedi beə/",
        visualKey: "teddy_bear",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cuddly brown teddy bear on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "He / She has ___.",
        usageVi: "Nói bạn nam hoặc bạn nữ có đồ chơi gì",
        question: "What toys does Lucy have?",
        answer: "She has two dolls and a teddy bear.",
        exampleVi: "Lucy có đồ chơi gì thế? - Bạn ấy có hai con búp bê và một chú gấu bông.",
        visualKey: "teddy_bear",
      },
      {
        pattern: "They have ___.",
        usageVi: "Nói các bạn ấy có những món đồ chơi nào",
        question: "Look at Ben and Bill!",
        answer: "They have three trucks and two planes.",
        exampleVi: "Nhìn Ben và Bill kìa! - Các bạn ấy có ba chiếc xe tải và hai máy bay đồ chơi.",
        visualKey: "toy_plane",
      },
    ],
  },
  {
    id: "gs-g3-u18",
    bookId: "global-success",
    grade: 3,
    semester: 2,
    unitNumber: 18,
    title: "Unit 18: Playing and doing",
    topicVi: "Vui chơi và học tập",
    phonicsFocus: ["n", "/n/", "ng", "/ŋ/"],
    vocabulary: [
      {
        word: "reading",
        meaningVi: "đang đọc sách",
        category: "actions",
        phonics: "/ˈriːdɪŋ/",
        visualKey: "reading_book",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a girl sitting and reading a storybook on a pure white background",
      },
      {
        word: "writing",
        meaningVi: "đang viết bài",
        category: "actions",
        phonics: "/ˈraɪtɪŋ/",
        visualKey: "writing_notebook",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a student writing in a notebook with a pen on a pure white background",
      },
      {
        word: "listening to music",
        meaningVi: "đang nghe nhạc",
        category: "hobbies_sports",
        phonics: "/ˈlɪsnɪŋ tə ˈmjuːzɪk/",
        visualKey: "listen_music",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a boy wearing headphones listening to music happily on a pure white background",
      },
      {
        word: "watching TV",
        meaningVi: "đang xem ti-vi",
        category: "hobbies_sports",
        phonics: "/ˈwɒtʃɪŋ ˌtiː ˈviː/",
        visualKey: "watch_tv",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child watching cartoons on a television screen on a pure white background",
      },
      {
        word: "playing basketball",
        meaningVi: "đang chơi bóng rổ",
        category: "hobbies_sports",
        phonics: "/ˈpleɪɪŋ ˈbɑːskɪtbɔːl/",
        visualKey: "play_basketball",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a kid dribbling a basketball on a pure white background",
      },
      {
        word: "drawing a picture",
        meaningVi: "đang vẽ một bức tranh",
        category: "hobbies_sports",
        phonics: "/ˈdrɔːɪŋ ə ˈpɪktʃə/",
        visualKey: "draw_picture",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a girl drawing a colorful landscape picture on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "I'm ___.",
        usageVi: "Nói về việc bản thân đang làm ngay lúc này",
        question: "Hi, Linh! Where are you?",
        answer: "I'm in my room. I'm reading.",
        exampleVi: "Chào Linh! Bạn đang ở đâu thế? - Mình đang ở trong phòng. Mình đang đọc sách.",
        visualKey: "reading_book",
      },
      {
        pattern: "What are you doing? - I'm ___.",
        usageVi: "Hỏi và trả lời xem bạn đang làm gì",
        question: "What are you doing, Minh?",
        answer: "I'm listening to music.",
        exampleVi: "Bạn đang làm gì vậy Minh? - Mình đang nghe nhạc.",
        visualKey: "listen_music",
      },
    ],
  },
  {
    id: "gs-g3-u19",
    bookId: "global-success",
    grade: 3,
    semester: 2,
    unitNumber: 19,
    title: "Unit 19: Outdoor activities",
    topicVi: "Hoạt động ngoài trời",
    phonicsFocus: ["pl", "/pl/", "fl", "/fl/"],
    vocabulary: [
      {
        word: "cycling",
        meaningVi: "đạp xe",
        category: "hobbies_sports",
        phonics: "/ˈsaɪklɪŋ/",
        visualKey: "cycling",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child wearing a helmet cycling in the park on a pure white background",
      },
      {
        word: "skating",
        meaningVi: "trượt pa-tanh",
        category: "hobbies_sports",
        phonics: "/ˈskeɪtɪŋ/",
        visualKey: "roller_skating",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy boy roller skating with knee pads on a pure white background",
      },
      {
        word: "skipping",
        meaningVi: "nhảy dây",
        category: "hobbies_sports",
        phonics: "/ˈskɪpɪŋ/",
        visualKey: "skipping_rope",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful girl jumping with a skipping rope on a pure white background",
      },
      {
        word: "flying a kite",
        meaningVi: "thả diều",
        category: "hobbies_sports",
        phonics: "/ˈflaɪɪŋ ə kaɪt/",
        visualKey: "fly_kite",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a boy flying a high kite on a breezy day on a pure white background",
      },
      {
        word: "playing badminton",
        meaningVi: "chơi cầu lông",
        category: "hobbies_sports",
        phonics: "/ˈpleɪɪŋ ˈbædmɪntən/",
        visualKey: "play_badminton",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a girl hitting a shuttlecock with a badminton racket on a pure white background",
      },
      {
        word: "walking",
        meaningVi: "đi dạo bộ",
        category: "actions",
        phonics: "/ˈwɔːkɪŋ/",
        visualKey: "walking_park",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child walking cheerfully in a park on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What's he / she doing? - He's / She's ___.",
        usageVi: "Hỏi và trả lời một người bạn đang làm gì ở công viên",
        question: "What's Nam doing in the park?",
        answer: "He's skating.",
        exampleVi: "Nam đang làm gì ở trong công viên thế? - Bạn ấy đang trượt pa-tanh.",
        visualKey: "roller_skating",
      },
      {
        pattern: "What's she doing? - She's ___.",
        usageVi: "Hỏi và trả lời hoạt động ngoài trời của bạn nữ",
        question: "Look at Mai! What's she doing?",
        answer: "She's skipping.",
        exampleVi: "Nhìn Mai kìa! Bạn ấy đang làm gì thế? - Bạn ấy đang nhảy dây.",
        visualKey: "skipping_rope",
      },
    ],
  },
  {
    id: "gs-g3-u20",
    bookId: "global-success",
    grade: 3,
    semester: 2,
    unitNumber: 20,
    title: "Unit 20: At the zoo",
    topicVi: "Khám phá sở thú",
    phonicsFocus: ["a", "/æ/", "a", "/ɑː/"],
    vocabulary: [
      {
        word: "tiger",
        meaningVi: "con hổ",
        category: "animals",
        phonics: "/ˈtaɪɡə/",
        visualKey: "tiger",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an orange striped tiger at the zoo on a pure white background",
      },
      {
        word: "monkey",
        meaningVi: "con khỉ",
        category: "animals",
        phonics: "/ˈmʌŋki/",
        visualKey: "monkey",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a brown monkey swinging on a tree branch on a pure white background",
      },
      {
        word: "elephant",
        meaningVi: "con voi",
        category: "animals",
        phonics: "/ˈelɪfənt/",
        visualKey: "elephant",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly elephant lifting its trunk on a pure white background",
      },
      {
        word: "peacock",
        meaningVi: "con công",
        category: "animals",
        phonics: "/ˈpiːkɒk/",
        visualKey: "peacock",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful peacock spreading its blue and green tail feathers on a pure white background",
      },
      {
        word: "swinging",
        meaningVi: "đang đu cành cây",
        category: "actions",
        phonics: "/ˈswɪŋɪŋ/",
        visualKey: "monkey_swinging",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a playful monkey swinging on a vine on a pure white background",
      },
      {
        word: "climbing",
        meaningVi: "đang trèo cây",
        category: "actions",
        phonics: "/ˈklaɪmɪŋ/",
        visualKey: "climbing_tree",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a zoo animal climbing up a tree trunk on a pure white background",
      },
      {
        word: "counting",
        meaningVi: "đang tập đếm",
        category: "actions",
        phonics: "/ˈkaʊntɪŋ/",
        visualKey: "counting_numbers",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a clever circus horse counting 1 2 3 blocks on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What can you see? - I can see a ___.",
        usageVi: "Hỏi và trả lời về con vật nhìn thấy ở sở thú",
        question: "What can you see at the zoo, Bill?",
        answer: "I can see a peacock and an elephant.",
        exampleVi: "Bạn nhìn thấy gì ở sở thú vậy Bill? - Mình nhìn thấy một con công và một con voi.",
        visualKey: "peacock",
      },
      {
        pattern: "What is the ___ doing? - It's ___.",
        usageVi: "Hỏi và trả lời con vật đang làm hành động gì",
        question: "What is the monkey doing, Mary?",
        answer: "It's swinging on a tree.",
        exampleVi: "Con khỉ đang làm gì vậy Mary? - Nó đang đu mình trên cây.",
        visualKey: "monkey_swinging",
      },
    ],
  },

  // =========================================================================
  // GRADE 4 — UNITS 1 TO 20 (SEMESTER 1: 1–10, SEMESTER 2: 11–20)
  // =========================================================================
  {
    id: "gs-g4-u1",
    bookId: "global-success",
    grade: 4,
    semester: 1,
    unitNumber: 1,
    title: "Unit 1: My friends",
    topicVi: "Bạn bè quốc tế của em",
    phonicsFocus: ["a", "/ə/", "i", "/ɪ/"],
    vocabulary: [
      {
        word: "Viet Nam",
        meaningVi: "Việt Nam",
        category: "countries",
        phonics: "/ˌvjetˈnæm/",
        visualKey: "flag_vietnam",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a waving red flag of Viet Nam with a yellow star on a pure white background",
      },
      {
        word: "America",
        meaningVi: "nước Mỹ",
        category: "countries",
        phonics: "/əˈmerɪkə/",
        visualKey: "flag_america",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a waving flag of the United States of America on a pure white background",
      },
      {
        word: "Australia",
        meaningVi: "nước Úc",
        category: "countries",
        phonics: "/ɒˈstreɪliə/",
        visualKey: "flag_australia",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a waving flag of Australia with a cute kangaroo icon on a pure white background",
      },
      {
        word: "Britain",
        meaningVi: "nước Anh",
        category: "countries",
        phonics: "/ˈbrɪtn/",
        visualKey: "flag_britain",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a waving British Union Jack flag on a pure white background",
      },
      {
        word: "Japan",
        meaningVi: "Nhật Bản",
        category: "countries",
        phonics: "/dʒəˈpæn/",
        visualKey: "flag_japan",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a waving Japanese flag on a pure white background",
      },
      {
        word: "Singapore",
        meaningVi: "Xin-ga-po",
        category: "countries",
        phonics: "/ˌsɪŋəˈpɔː/",
        visualKey: "flag_singapore",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a waving Singapore flag on a pure white background",
      },
      {
        word: "Malaysia",
        meaningVi: "Ma-lai-xi-a",
        category: "countries",
        phonics: "/məˈleɪʒə/",
        visualKey: "flag_malaysia",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a waving Malaysia flag on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Where are you from? - I'm from ___.",
        usageVi: "Hỏi và trả lời bạn đến từ đất nước nào",
        question: "Hi, I'm Minh. Where are you from, Mary?",
        answer: "Hi, Minh. I'm from America.",
        exampleVi: "Chào, mình là Minh. Bạn đến từ đâu vậy Mary? - Chào Minh. Mình đến từ nước Mỹ.",
        visualKey: "flag_america",
      },
      {
        pattern: "Where's he / she from? - He's / She's from ___.",
        usageVi: "Hỏi và trả lời một người bạn khác đến từ quốc gia nào",
        question: "Where's Ben from, Mai?",
        answer: "He's from Australia.",
        exampleVi: "Ben đến từ đâu vậy Mai? - Cậu ấy đến từ nước Úc.",
        visualKey: "flag_australia",
      },
    ],
  },
  {
    id: "gs-g4-u2",
    bookId: "global-success",
    grade: 4,
    semester: 1,
    unitNumber: 2,
    title: "Unit 2: Time and daily routines",
    topicVi: "Thời gian và hoạt động hằng ngày",
    phonicsFocus: ["t", "/t/", "d", "/d/"],
    vocabulary: [
      {
        word: "get up",
        meaningVi: "thức dậy",
        category: "daily_routines",
        phonics: "/ɡet ʌp/",
        visualKey: "get_up",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy child stretching out of bed in the morning on a pure white background",
      },
      {
        word: "have breakfast",
        meaningVi: "ăn sáng",
        category: "daily_routines",
        phonics: "/hæv ˈbrekfəst/",
        visualKey: "have_breakfast",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a student eating breakfast toast and milk at a table on a pure white background",
      },
      {
        word: "go to school",
        meaningVi: "đi học",
        category: "daily_routines",
        phonics: "/ɡəʊ tə skuːl/",
        visualKey: "go_to_school",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling pupil with a backpack walking to school on a pure white background",
      },
      {
        word: "go to bed",
        meaningVi: "đi ngủ",
        category: "daily_routines",
        phonics: "/ɡəʊ tə bed/",
        visualKey: "go_to_bed",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child sleeping peacefully in bed with moon and stars icon on a pure white background",
      },
      {
        word: "fifteen",
        meaningVi: "mười lăm phút",
        category: "time_days",
        phonics: "/ˌfɪfˈtiːn/",
        visualKey: "clock_6_15",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a wall clock showing 6:15 on a pure white background",
      },
      {
        word: "thirty",
        meaningVi: "ba mươi phút / rưỡi",
        category: "time_days",
        phonics: "/ˈθɜːti/",
        visualKey: "clock_6_30",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a wall clock showing 6:30 on a pure white background",
      },
      {
        word: "forty-five",
        meaningVi: "bốn mươi lăm phút",
        category: "time_days",
        phonics: "/ˌfɔːti ˈfaɪv/",
        visualKey: "clock_6_45",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a wall clock showing 6:45 on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What time is it? - It's ___.",
        usageVi: "Hỏi và trả lời bây giờ là mấy giờ",
        question: "What time is it, Lucy?",
        answer: "It's six thirty.",
        exampleVi: "Bây giờ là mấy giờ vậy Lucy? - Bây giờ là sáu giờ ba mươi phút.",
        visualKey: "clock_6_30",
      },
      {
        pattern: "What time do you ___? - I ___ at ___.",
        usageVi: "Hỏi và trả lời thời gian thực hiện sinh hoạt hằng ngày",
        question: "What time do you get up, Nam?",
        answer: "I get up at six o'clock.",
        exampleVi: "Bạn thức dậy lúc mấy giờ vậy Nam? - Mình thức dậy lúc sáu giờ đúng.",
        visualKey: "get_up",
      },
    ],
  },
  {
    id: "gs-g4-u3",
    bookId: "global-success",
    grade: 4,
    semester: 1,
    unitNumber: 3,
    title: "Unit 3: My week",
    topicVi: "Tuần lễ của em",
    phonicsFocus: ["u", "/juː/", "u", "/ʌ/"],
    vocabulary: [
      {
        word: "Monday",
        meaningVi: "thứ Hai",
        category: "time_days",
        phonics: "/ˈmʌndeɪ/",
        visualKey: "day_monday",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a flip calendar page reading MONDAY on a pure white background",
      },
      {
        word: "Tuesday",
        meaningVi: "thứ Ba",
        category: "time_days",
        phonics: "/ˈtjuːzdeɪ/",
        visualKey: "day_tuesday",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a flip calendar page reading TUESDAY on a pure white background",
      },
      {
        word: "Wednesday",
        meaningVi: "thứ Tư",
        category: "time_days",
        phonics: "/ˈwenzdeɪ/",
        visualKey: "day_wednesday",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a flip calendar page reading WEDNESDAY on a pure white background",
      },
      {
        word: "Thursday",
        meaningVi: "thứ Năm",
        category: "time_days",
        phonics: "/ˈθɜːzdeɪ/",
        visualKey: "day_thursday",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a flip calendar page reading THURSDAY on a pure white background",
      },
      {
        word: "Friday",
        meaningVi: "thứ Sáu",
        category: "time_days",
        phonics: "/ˈfraɪdeɪ/",
        visualKey: "day_friday",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a flip calendar page reading FRIDAY on a pure white background",
      },
      {
        word: "Saturday",
        meaningVi: "thứ Bảy",
        category: "time_days",
        phonics: "/ˈsætədeɪ/",
        visualKey: "day_saturday",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a weekend calendar page reading SATURDAY on a pure white background",
      },
      {
        word: "Sunday",
        meaningVi: "Chủ nhật",
        category: "time_days",
        phonics: "/ˈsʌndeɪ/",
        visualKey: "day_sunday",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sunny calendar page reading SUNDAY on a pure white background",
      },
      {
        word: "do housework",
        meaningVi: "làm việc nhà",
        category: "daily_routines",
        phonics: "/duː ˈhaʊswɜːk/",
        visualKey: "do_housework",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a helpful child sweeping the floor with a broom on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What day is it today? - It's ___.",
        usageVi: "Hỏi và trả lời hôm nay là thứ mấy",
        question: "What day is it today, Mai?",
        answer: "It's Wednesday.",
        exampleVi: "Hôm nay là thứ mấy vậy Mai? - Hôm nay là thứ Tư.",
        visualKey: "day_wednesday",
      },
      {
        pattern: "What do you do on ___? - I ___.",
        usageVi: "Hỏi và trả lời về việc làm vào các ngày trong tuần",
        question: "What do you do on Sundays, Ben?",
        answer: "I do housework in the morning and listen to music in the afternoon.",
        exampleVi: "Bạn làm gì vào Chủ nhật vậy Ben? - Mình làm việc nhà vào buổi sáng và nghe nhạc vào buổi chiều.",
        visualKey: "do_housework",
      },
    ],
  },
  {
    id: "gs-g4-u4",
    bookId: "global-success",
    grade: 4,
    semester: 1,
    unitNumber: 4,
    title: "Unit 4: My birthday party",
    topicVi: "Tiệc sinh nhật của em",
    phonicsFocus: ["j", "/dʒ/", "w", "/w/"],
    vocabulary: [
      {
        word: "January",
        meaningVi: "tháng Một",
        category: "time_days",
        phonics: "/ˈdʒænjuəri/",
        visualKey: "month_january",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a festive calendar card showing JANUARY on a pure white background",
      },
      {
        word: "February",
        meaningVi: "tháng Hai",
        category: "time_days",
        phonics: "/ˈfebruəri/",
        visualKey: "month_february",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a calendar card showing FEBRUARY on a pure white background",
      },
      {
        word: "March",
        meaningVi: "tháng Ba",
        category: "time_days",
        phonics: "/mɑːtʃ/",
        visualKey: "month_march",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a spring calendar card showing MARCH on a pure white background",
      },
      {
        word: "April",
        meaningVi: "tháng Tư",
        category: "time_days",
        phonics: "/ˈeɪprəl/",
        visualKey: "month_april",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a calendar card showing APRIL on a pure white background",
      },
      {
        word: "May",
        meaningVi: "tháng Năm",
        category: "time_days",
        phonics: "/meɪ/",
        visualKey: "month_may",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sunny calendar card showing MAY on a pure white background",
      },
      {
        word: "grapes",
        meaningVi: "nho",
        category: "food_drink",
        phonics: "/ɡreɪps/",
        visualKey: "grapes",
        imagePrompt:
          "Cute flat vector primary textbook clipart of fresh purple grapes on a party plate on a pure white background",
      },
      {
        word: "chips",
        meaningVi: "khoai tây chiên",
        category: "food_drink",
        phonics: "/tʃɪps/",
        visualKey: "chips",
        imagePrompt:
          "Cute flat vector primary textbook clipart of crispy golden potato chips in a bowl on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "When's your birthday? - It's in ___.",
        usageVi: "Hỏi và trả lời sinh nhật vào tháng mấy",
        question: "When's your birthday, Linh?",
        answer: "It's in March.",
        exampleVi: "Sinh nhật của bạn vào khi nào vậy Linh? - Sinh nhật mình vào tháng Ba.",
        visualKey: "month_march",
      },
      {
        pattern: "What do you want to eat / drink? - I want some ___.",
        usageVi: "Hỏi và trả lời muốn ăn hoặc uống gì trong bữa tiệc",
        question: "What do you want to eat, Bill?",
        answer: "I want some chips and grapes.",
        exampleVi: "Bạn muốn ăn gì vậy Bill? - Mình muốn một ít khoai tây chiên và nho.",
        visualKey: "grapes",
      },
    ],
  },
  {
    id: "gs-g4-u5",
    bookId: "global-success",
    grade: 4,
    semester: 1,
    unitNumber: 5,
    title: "Unit 5: Things we can do",
    topicVi: "Những việc chúng mình có thể làm",
    phonicsFocus: ["y", "/j/", "n", "/n/"],
    vocabulary: [
      {
        word: "play the guitar",
        meaningVi: "chơi đàn ghi-ta",
        category: "hobbies_sports",
        phonics: "/pleɪ ðə ɡɪˈtɑː/",
        visualKey: "play_guitar",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling boy strumming an acoustic guitar on a pure white background",
      },
      {
        word: "play the piano",
        meaningVi: "chơi đàn pi-a-nô",
        category: "hobbies_sports",
        phonics: "/pleɪ ðə piˈænəʊ/",
        visualKey: "play_piano",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a girl playing a wooden upright piano on a pure white background",
      },
      {
        word: "ride a bike",
        meaningVi: "đi xe đạp",
        category: "hobbies_sports",
        phonics: "/raɪd ə baɪk/",
        visualKey: "ride_bike",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child riding a bicycle with a helmet on a pure white background",
      },
      {
        word: "ride a horse",
        meaningVi: "cưỡi ngựa",
        category: "hobbies_sports",
        phonics: "/raɪd ə hɔːs/",
        visualKey: "ride_horse",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a brave kid riding a gentle brown pony on a pure white background",
      },
      {
        word: "roller skate",
        meaningVi: "trượt pa-tanh",
        category: "hobbies_sports",
        phonics: "/ˈrəʊlə skeɪt/",
        visualKey: "roller_skating",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a girl roller skating cheerfully on a pure white background",
      },
      {
        word: "swim",
        meaningVi: "bơi",
        category: "hobbies_sports",
        phonics: "/swɪm/",
        visualKey: "swimming",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a boy swimming in a pool with swim goggles on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Can you ___? - Yes, I can. / No, I can't.",
        usageVi: "Hỏi và trả lời về khả năng của bạn",
        question: "Can you ride a horse, Minh?",
        answer: "No, I can't, but I can ride a bike.",
        exampleVi: "Bạn có biết cưỡi ngựa không Minh? - Không, mình không biết, nhưng mình biết đi xe đạp.",
        visualKey: "ride_bike",
      },
      {
        pattern: "Can he / she ___? - Yes, he / she can. / No, he / she can't, but he / she can ___.",
        usageVi: "Hỏi và trả lời về năng khiếu của một người bạn khác",
        question: "Can Lucy play the guitar, Mai?",
        answer: "No, she can't, but she can play the piano.",
        exampleVi: "Lucy có biết chơi đàn ghi-ta không Mai? - Không, nhưng bạn ấy biết chơi đàn pi-a-nô.",
        visualKey: "play_piano",
      },
    ],
  },
  {
    id: "gs-g4-u6",
    bookId: "global-success",
    grade: 4,
    semester: 1,
    unitNumber: 6,
    title: "Unit 6: Our school facilities",
    topicVi: "Cơ sở vật chất trường em",
    phonicsFocus: ["s", "/s/", "es", "/ɪz/"],
    vocabulary: [
      {
        word: "mountains",
        meaningVi: "vùng núi",
        category: "nature",
        phonics: "/ˈmaʊntɪnz/",
        visualKey: "mountains",
        imagePrompt:
          "Cute flat vector primary textbook clipart of green mountains under a blue sky on a pure white background",
      },
      {
        word: "village",
        meaningVi: "ngôi làng",
        category: "places",
        phonics: "/ˈvɪlɪdʒ/",
        visualKey: "village",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a peaceful countryside village with trees on a pure white background",
      },
      {
        word: "city",
        meaningVi: "thành phố",
        category: "places",
        phonics: "/ˈsɪti/",
        visualKey: "city_skyline",
        imagePrompt:
          "Cute flat vector primary textbook clipart of modern city buildings and trees on a pure white background",
      },
      {
        word: "town",
        meaningVi: "thị trấn",
        category: "places",
        phonics: "/taʊn/",
        visualKey: "town",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a neat small town street with shops on a pure white background",
      },
      {
        word: "building",
        meaningVi: "tòa nhà",
        category: "places",
        phonics: "/ˈbɪldɪŋ/",
        visualKey: "school_building",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a three-storey school building on a pure white background",
      },
      {
        word: "computer room",
        meaningVi: "phòng máy tính",
        category: "places",
        phonics: "/kəmˈpjuːtə ruːm/",
        visualKey: "computer_room",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a modern school computer room on a pure white background",
      },
      {
        word: "garden",
        meaningVi: "vườn trường",
        category: "places",
        phonics: "/ˈɡɑːdn/",
        visualKey: "garden",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a school flower garden with benches on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Where's your school? - It's in the ___.",
        usageVi: "Hỏi và trả lời vị trí ngôi trường (ở thành phố, làng quê, vùng núi...)",
        question: "Where's your school, Nam?",
        answer: "It's in the city.",
        exampleVi: "Trường của bạn ở đâu vậy Nam? - Trường mình ở trong thành phố.",
        visualKey: "city_skyline",
      },
      {
        pattern: "How many ___ are there at your school? - There is one. / There are ___.",
        usageVi: "Hỏi số lượng các khu nhà, sân chơi, phòng học trong trường",
        question: "How many buildings are there at your school, Lucy?",
        answer: "There are three buildings and two gardens.",
        exampleVi: "Có bao nhiêu tòa nhà ở trường bạn vậy Lucy? - Có ba tòa nhà và hai khu vườn.",
        visualKey: "school_building",
      },
    ],
  },
  {
    id: "gs-g4-u7",
    bookId: "global-success",
    grade: 4,
    semester: 1,
    unitNumber: 7,
    title: "Unit 7: Our timetables",
    topicVi: "Thời khóa biểu của chúng mình",
    phonicsFocus: ["sc", "/s/", "sk", "/sk/"],
    vocabulary: [
      {
        word: "Vietnamese",
        meaningVi: "môn Tiếng Việt",
        category: "school_things",
        phonics: "/ˌvjetnəˈmiːz/",
        visualKey: "subject_vietnamese",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a Vietnamese language textbook with a lotus icon on a pure white background",
      },
      {
        word: "English",
        meaningVi: "môn Tiếng Anh",
        category: "school_things",
        phonics: "/ˈɪŋɡlɪʃ/",
        visualKey: "subject_english",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an English textbook labeled ABC English on a pure white background",
      },
      {
        word: "maths",
        meaningVi: "môn Toán",
        category: "school_things",
        phonics: "/mæθs/",
        visualKey: "subject_maths",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a maths book with plus, minus, ruler and numbers on a pure white background",
      },
      {
        word: "science",
        meaningVi: "môn Khoa học",
        category: "school_things",
        phonics: "/ˈsaɪəns/",
        visualKey: "subject_science",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a science magnifying glass, leaf and beaker on a pure white background",
      },
      {
        word: "history and geography",
        meaningVi: "môn Lịch sử và Địa lý",
        category: "school_things",
        phonics: "/ˈhɪstri ənd dʒiˈɒɡrəfi/",
        visualKey: "subject_history_geography",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a desktop globe and history scroll book on a pure white background",
      },
      {
        word: "music",
        meaningVi: "môn Âm nhạc",
        category: "school_things",
        phonics: "/ˈmjuːzɪk/",
        visualKey: "subject_music",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful musical notes and a tambourine on a pure white background",
      },
      {
        word: "art",
        meaningVi: "môn Mỹ thuật",
        category: "school_things",
        phonics: "/ɑːt/",
        visualKey: "subject_art",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a watercolor paint palette and brush on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What subjects do you have today? - I have ___.",
        usageVi: "Hỏi và trả lời hôm nay có những môn học nào",
        question: "What subjects do you have today, Mai?",
        answer: "I have Vietnamese, maths and English.",
        exampleVi: "Hôm nay bạn có những môn học gì vậy Mai? - Mình có Tiếng Việt, Toán và Tiếng Anh.",
        visualKey: "subject_english",
      },
      {
        pattern: "When do you have ___? - I have it on ___.",
        usageVi: "Hỏi và trả lời môn học nào đó có vào những thứ mấy",
        question: "When do you have science, Minh?",
        answer: "I have it on Tuesdays and Fridays.",
        exampleVi: "Khi nào bạn có môn Khoa học vậy Minh? - Mình học môn đó vào thứ Ba và thứ Sáu.",
        visualKey: "subject_science",
      },
    ],
  },
  {
    id: "gs-g4-u8",
    bookId: "global-success",
    grade: 4,
    semester: 1,
    unitNumber: 8,
    title: "Unit 8: My favourite subjects",
    topicVi: "Môn học yêu thích của em",
    phonicsFocus: ["ke", "/k/", "te", "/t/"],
    vocabulary: [
      {
        word: "IT",
        meaningVi: "môn Tin học",
        category: "school_things",
        phonics: "/ˌaɪ ˈtiː/",
        visualKey: "subject_it",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a desktop computer monitor and mouse for IT class on a pure white background",
      },
      {
        word: "PE",
        meaningVi: "môn Thể dục",
        category: "school_things",
        phonics: "/ˌpiː ˈiː/",
        visualKey: "subject_pe",
        imagePrompt:
          "Cute flat vector primary textbook clipart of sports sneakers, whistle and ball for PE class on a pure white background",
      },
      {
        word: "English teacher",
        meaningVi: "giáo viên Tiếng Anh",
        category: "jobs",
        phonics: "/ˈɪŋɡlɪʃ ˈtiːtʃə/",
        visualKey: "english_teacher",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an English teacher pointing to Hello on a board on a pure white background",
      },
      {
        word: "maths teacher",
        meaningVi: "giáo viên Toán",
        category: "jobs",
        phonics: "/mæθs ˈtiːtʃə/",
        visualKey: "maths_teacher",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a maths teacher holding a triangle ruler by numbers on a pure white background",
      },
      {
        word: "painter",
        meaningVi: "họa sĩ",
        category: "jobs",
        phonics: "/ˈpeɪntə/",
        visualKey: "painter_artist",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful artist wearing a beret holding a palette and brush on a pure white background",
      },
      {
        word: "favourite",
        meaningVi: "yêu thích nhất",
        category: "adjectives",
        phonics: "/ˈfeɪvərɪt/",
        visualKey: "heart_star",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a glowing gold star inside a pink heart badge on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What's your favourite subject? - It's ___.",
        usageVi: "Hỏi và trả lời môn học yêu thích nhất",
        question: "What's your favourite subject, Ben?",
        answer: "It's PE.",
        exampleVi: "Môn học yêu thích nhất của bạn là gì vậy Ben? - Đó là môn Thể dục.",
        visualKey: "subject_pe",
      },
      {
        pattern: "Why do you like ___? - Because I want to be a / an ___.",
        usageVi: "Giải thích lý do yêu thích một môn học gắn với ước mơ nghề nghiệp",
        question: "Why do you like English, Linh?",
        answer: "Because I want to be an English teacher.",
        exampleVi: "Tại sao bạn thích môn Tiếng Anh vậy Linh? - Bởi vì mình muốn trở thành một giáo viên Tiếng Anh.",
        visualKey: "english_teacher",
      },
    ],
  },
  {
    id: "gs-g4-u9",
    bookId: "global-success",
    grade: 4,
    semester: 1,
    unitNumber: 9,
    title: "Unit 9: Our sports day",
    topicVi: "Ngày hội thể thao trường em",
    phonicsFocus: ["y", "/aɪ/", "ug", "/ʌɡ/"],
    vocabulary: [
      {
        word: "June",
        meaningVi: "tháng Sáu",
        category: "time_days",
        phonics: "/dʒuːn/",
        visualKey: "month_june",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a summer calendar page showing JUNE on a pure white background",
      },
      {
        word: "July",
        meaningVi: "tháng Bảy",
        category: "time_days",
        phonics: "/dʒuˈlaɪ/",
        visualKey: "month_july",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a calendar page showing JULY on a pure white background",
      },
      {
        word: "August",
        meaningVi: "tháng Tám",
        category: "time_days",
        phonics: "/ˈɔːɡəst/",
        visualKey: "month_august",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a calendar page showing AUGUST on a pure white background",
      },
      {
        word: "September",
        meaningVi: "tháng Chín",
        category: "time_days",
        phonics: "/sepˈtembə/",
        visualKey: "month_september",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an autumn back-to-school calendar page showing SEPTEMBER on a pure white background",
      },
      {
        word: "October",
        meaningVi: "tháng Mười",
        category: "time_days",
        phonics: "/ɒkˈtəʊbə/",
        visualKey: "month_october",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a calendar page showing OCTOBER on a pure white background",
      },
      {
        word: "November",
        meaningVi: "tháng Mười một",
        category: "time_days",
        phonics: "/nəʊˈvembə/",
        visualKey: "month_november",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a calendar page showing NOVEMBER on a pure white background",
      },
      {
        word: "December",
        meaningVi: "tháng Mười hai",
        category: "time_days",
        phonics: "/dɪˈsembə/",
        visualKey: "month_december",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a winter calendar page showing DECEMBER on a pure white background",
      },
      {
        word: "sports day",
        meaningVi: "ngày hội thể thao",
        category: "festivals",
        phonics: "/ˈspɔːts deɪ/",
        visualKey: "sports_day",
        imagePrompt:
          "Cute flat vector primary textbook clipart of primary students cheering under a SPORTS DAY banner with a trophy on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Is your sports day in ___? - Yes, it is. / No, it isn't. It's in ___.",
        usageVi: "Hỏi xác nhận ngày hội thể thao diễn ra vào tháng nào",
        question: "Is your sports day in October, Bill?",
        answer: "No, it isn't. It's in November.",
        exampleVi: "Ngày hội thể thao trường bạn vào tháng Mười phải không Bill? - Không phải. Nó diễn ra vào tháng Mười một.",
        visualKey: "sports_day",
      },
      {
        pattern: "When's your sports day? - It's in ___.",
        usageVi: "Hỏi trực tiếp tháng tổ chức ngày hội thể thao",
        question: "When's your sports day, Mary?",
        answer: "It's in December.",
        exampleVi: "Ngày hội thể thao trường bạn vào khi nào vậy Mary? - Nó diễn ra vào tháng Mười hai.",
        visualKey: "month_december",
      },
    ],
  },
  {
    id: "gs-g4-u10",
    bookId: "global-success",
    grade: 4,
    semester: 1,
    unitNumber: 10,
    title: "Unit 10: Our summer holidays",
    topicVi: "Kỳ nghỉ hè của chúng mình",
    phonicsFocus: ["ere", "/eə/", "ere", "/ɪə/"],
    vocabulary: [
      {
        word: "beach",
        meaningVi: "bãi biển",
        category: "places",
        phonics: "/biːtʃ/",
        visualKey: "beach",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sunny sandy beach with umbrella and palm tree on a pure white background",
      },
      {
        word: "campsite",
        meaningVi: "khu cắm trại",
        category: "places",
        phonics: "/ˈkæmpsaɪt/",
        visualKey: "campsite",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a green forest campsite with tent and pine trees on a pure white background",
      },
      {
        word: "countryside",
        meaningVi: "vùng nông thôn",
        category: "places",
        phonics: "/ˈkʌntrisaɪd/",
        visualKey: "countryside",
        imagePrompt:
          "Cute flat vector primary textbook clipart of scenic green rice fields and cottages in the countryside on a pure white background",
      },
      {
        word: "London",
        meaningVi: "thủ đô Luân Đôn",
        category: "countries",
        phonics: "/ˈlʌndən/",
        visualKey: "london_big_ben",
        imagePrompt:
          "Cute flat vector primary textbook clipart of Big Ben clock tower in London on a pure white background",
      },
      {
        word: "Sydney",
        meaningVi: "thành phố Xít-ni",
        category: "countries",
        phonics: "/ˈsɪdni/",
        visualKey: "sydney_opera",
        imagePrompt:
          "Cute flat vector primary textbook clipart of Sydney Opera House white sails by blue water on a pure white background",
      },
      {
        word: "Tokyo",
        meaningVi: "thủ đô Tô-ky-ô",
        category: "countries",
        phonics: "/ˈtəʊkiəʊ/",
        visualKey: "tokyo_tower",
        imagePrompt:
          "Cute flat vector primary textbook clipart of red-and-white Tokyo Tower with cherry blossoms on a pure white background",
      },
      {
        word: "Bangkok",
        meaningVi: "thủ đô Băng Cốc",
        category: "countries",
        phonics: "/bæŋˈkɒk/",
        visualKey: "bangkok_temple",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a golden Thai temple spire in Bangkok on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Were you ___ last weekend? - Yes, I was. / No, I wasn't.",
        usageVi: "Hỏi bạn đã ở một địa điểm nào đó vào cuối tuần trước phải không",
        question: "Were you on the beach last weekend, Nam?",
        answer: "Yes, I was.",
        exampleVi: "Cuối tuần trước bạn đã ở bãi biển phải không Nam? - Đúng vậy.",
        visualKey: "beach",
      },
      {
        pattern: "Where were you last summer? - I was in ___.",
        usageVi: "Hỏi và trả lời kỳ nghỉ hè năm ngoái đã đi đâu",
        question: "Where were you last summer, Lucy?",
        answer: "I was in London.",
        exampleVi: "Mùa hè năm ngoái bạn đã ở đâu vậy Lucy? - Mình đã ở Luân Đôn.",
        visualKey: "london_big_ben",
      },
    ],
  },
  {
    id: "gs-g4-u11",
    bookId: "global-success",
    grade: 4,
    semester: 2,
    unitNumber: 11,
    title: "Unit 11: My home",
    topicVi: "Nơi em sinh sống",
    phonicsFocus: ["ig", "/ɪɡ/", "ee", "/iː/"],
    vocabulary: [
      {
        word: "street",
        meaningVi: "phố / đường phố",
        category: "places",
        phonics: "/striːt/",
        visualKey: "city_street",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a neat tree-lined city street with houses on a pure white background",
      },
      {
        word: "road",
        meaningVi: "con đường",
        category: "places",
        phonics: "/rəʊd/",
        visualKey: "road",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a suburban road with street sign on a pure white background",
      },
      {
        word: "lane",
        meaningVi: "ngõ / hẻm nhỏ",
        category: "places",
        phonics: "/leɪn/",
        visualKey: "quiet_lane",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a peaceful narrow residential lane with flower pots on a pure white background",
      },
      {
        word: "busy",
        meaningVi: "nhộn nhịp / đông đúc",
        category: "adjectives",
        phonics: "/ˈbɪzi/",
        visualKey: "busy_street",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a lively busy street with cars and shops on a pure white background",
      },
      {
        word: "quiet",
        meaningVi: "yên tĩnh",
        category: "adjectives",
        phonics: "/ˈkwaɪət/",
        visualKey: "quiet_village",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a calm quiet house surrounded by trees and birds on a pure white background",
      },
      {
        word: "noisy",
        meaningVi: "ồn ào",
        category: "adjectives",
        phonics: "/ˈnɔɪzi/",
        visualKey: "noisy_traffic",
        imagePrompt:
          "Cute flat vector primary textbook clipart of honking cars with sound waves on a road on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Where do you live? - I live in / at ___.",
        usageVi: "Hỏi và trả lời địa chỉ đường phố nơi mình ở",
        question: "Where do you live, Mai?",
        answer: "I live at 81 Tran Hung Dao Street.",
        exampleVi: "Bạn sống ở đâu vậy Mai? - Mình sống ở số 81 phố Trần Hưng Đạo.",
        visualKey: "city_street",
      },
      {
        pattern: "What's the ___ like? - It's a ___.",
        usageVi: "Hỏi và miêu tả đặc điểm khu phố hoặc con đường",
        question: "What's the street like, Minh?",
        answer: "It's a busy street.",
        exampleVi: "Con phố đó như thế nào vậy Minh? - Đó là một con phố nhộn nhịp.",
        visualKey: "busy_street",
      },
    ],
  },
  {
    id: "gs-g4-u12",
    bookId: "global-success",
    grade: 4,
    semester: 2,
    unitNumber: 12,
    title: "Unit 12: Jobs",
    topicVi: "Nghề nghiệp và nơi làm việc",
    phonicsFocus: ["ar", "/ɑː/", "ur", "/ɜː/"],
    vocabulary: [
      {
        word: "policeman",
        meaningVi: "cảnh sát",
        category: "jobs",
        phonics: "/pəˈliːsmən/",
        visualKey: "policeman",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly policeman saluting in uniform on a pure white background",
      },
      {
        word: "office worker",
        meaningVi: "nhân viên văn phòng",
        category: "jobs",
        phonics: "/ˈɒfɪs ˈwɜːkə/",
        visualKey: "office_worker",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling office worker working on a laptop on a pure white background",
      },
      {
        word: "actor",
        meaningVi: "diễn viên",
        category: "jobs",
        phonics: "/ˈæktə/",
        visualKey: "actor",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful stage actor with a movie clapperboard on a pure white background",
      },
      {
        word: "hospital",
        meaningVi: "bệnh viện",
        category: "places",
        phonics: "/ˈhɒspɪtl/",
        visualKey: "hospital",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a clean hospital building with a red cross sign on a pure white background",
      },
      {
        word: "factory",
        meaningVi: "nhà máy",
        category: "places",
        phonics: "/ˈfæktri/",
        visualKey: "factory",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a modern factory building with gears icon on a pure white background",
      },
      {
        word: "nursing home",
        meaningVi: "viện dưỡng lão",
        category: "places",
        phonics: "/ˈnɜːsɪŋ həʊm/",
        visualKey: "nursing_home",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a warm sunny nursing home building with garden on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What does he / she do? - He's / She's a / an ___.",
        usageVi: "Hỏi và trả lời nghề nghiệp của bố mẹ",
        question: "What does your father do, Linh?",
        answer: "He's an office worker.",
        exampleVi: "Bố của bạn làm nghề gì vậy Linh? - Bố mình là nhân viên văn phòng.",
        visualKey: "office_worker",
      },
      {
        pattern: "Where does he / she work? - He / She works at / on / in a ___.",
        usageVi: "Hỏi và trả lời nơi làm việc của một người",
        question: "Where does your mother work, Bill?",
        answer: "She's a nurse. She works at a nursing home.",
        exampleVi: "Mẹ của bạn làm việc ở đâu vậy Bill? - Mẹ mình là y tá. Mẹ làm việc ở viện dưỡng lão.",
        visualKey: "nursing_home",
      },
    ],
  },
  {
    id: "gs-g4-u13",
    bookId: "global-success",
    grade: 4,
    semester: 2,
    unitNumber: 13,
    title: "Unit 13: Appearance",
    topicVi: "Ngoại hình con người",
    phonicsFocus: ["l", "/l/", "r", "/r/"],
    vocabulary: [
      {
        word: "tall",
        meaningVi: "cao",
        category: "adjectives",
        phonics: "/tɔːl/",
        visualKey: "tall_person",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a tall smiling boy standing next to a height chart on a pure white background",
      },
      {
        word: "short",
        meaningVi: "thấp / ngắn",
        category: "adjectives",
        phonics: "/ʃɔːt/",
        visualKey: "short_person",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute short boy smiling cheerfully on a pure white background",
      },
      {
        word: "slim",
        meaningVi: "mảnh khảnh / thon gọn",
        category: "adjectives",
        phonics: "/slɪm/",
        visualKey: "slim_girl",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a slim sporty girl waving on a pure white background",
      },
      {
        word: "long hair",
        meaningVi: "tóc dài",
        category: "body_parts",
        phonics: "/lɒŋ heə/",
        visualKey: "long_hair",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a girl with long flowing black hair on a pure white background",
      },
      {
        word: "round face",
        meaningVi: "khuôn mặt tròn",
        category: "body_parts",
        phonics: "/raʊnd feɪs/",
        visualKey: "round_face",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling child with a cute round face on a pure white background",
      },
      {
        word: "big eyes",
        meaningVi: "đôi mắt to",
        category: "body_parts",
        phonics: "/bɪɡ aɪz/",
        visualKey: "big_eyes",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful girl with big bright eyes on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What does he / she look like? - He's / She's ___.",
        usageVi: "Hỏi và miêu tả vóc dáng của một người",
        question: "What does your brother look like, Mai?",
        answer: "He's tall and slim.",
        exampleVi: "Anh trai của bạn trông như thế nào vậy Mai? - Anh ấy cao và mảnh khảnh.",
        visualKey: "tall_person",
      },
      {
        pattern: "What does he / she look like? - He / She has ___.",
        usageVi: "Miêu tả đặc điểm khuôn mặt, mái tóc, đôi mắt",
        question: "What does your sister look like, Ben?",
        answer: "She has long hair and big eyes.",
        exampleVi: "Chị gái của bạn trông như thế nào vậy Ben? - Chị ấy có mái tóc dài và đôi mắt to.",
        visualKey: "long_hair",
      },
    ],
  },
  {
    id: "gs-g4-u14",
    bookId: "global-success",
    grade: 4,
    semester: 2,
    unitNumber: 14,
    title: "Unit 14: Daily activities",
    topicVi: "Hoạt động thường ngày ở nhà",
    phonicsFocus: ["sh", "/ʃ/", "ch", "/tʃ/"],
    vocabulary: [
      {
        word: "wash the clothes",
        meaningVi: "giặt quần áo",
        category: "daily_routines",
        phonics: "/wɒʃ ðə kləʊðz/",
        visualKey: "wash_clothes",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child putting laundry into a washing basket with bubbles on a pure white background",
      },
      {
        word: "clean the floor",
        meaningVi: "lau nhà",
        category: "daily_routines",
        phonics: "/kliːn ðə flɔː/",
        visualKey: "clean_floor",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling boy mopping the floor until it sparkles on a pure white background",
      },
      {
        word: "help with the cooking",
        meaningVi: "phụ giúp nấu ăn",
        category: "daily_routines",
        phonics: "/help wɪð ðə ˈkʊkɪŋ/",
        visualKey: "help_cooking",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a girl helping her mother wash vegetables in the kitchen on a pure white background",
      },
      {
        word: "wash the dishes",
        meaningVi: "rửa bát đĩa",
        category: "daily_routines",
        phonics: "/wɒʃ ðə ˈdɪʃɪz/",
        visualKey: "wash_dishes",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a helpful child washing plates in a foamy sink on a pure white background",
      },
      {
        word: "in the morning",
        meaningVi: "vào buổi sáng",
        category: "time_days",
        phonics: "/ɪn ðə ˈmɔːnɪŋ/",
        visualKey: "morning_sunrise",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful morning sun rising over hills on a pure white background",
      },
      {
        word: "in the evening",
        meaningVi: "vào buổi tối",
        category: "time_days",
        phonics: "/ɪn ði ˈiːvnɪŋ/",
        visualKey: "evening_moon",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a crescent moon and stars in a cozy evening sky on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "When do you ___? - I ___ in the ___.",
        usageVi: "Hỏi bạn làm một hoạt động nào đó vào buổi nào trong ngày",
        question: "When do you watch TV, Nam?",
        answer: "I watch TV in the evening.",
        exampleVi: "Khi nào bạn xem ti-vi vậy Nam? - Mình xem ti-vi vào buổi tối.",
        visualKey: "evening_moon",
      },
      {
        pattern: "What do you do in the ___? - I ___.",
        usageVi: "Hỏi và trả lời về việc nhà em làm vào buổi sáng, chiều, tối",
        question: "What do you do on Sunday morning, Lucy?",
        answer: "I clean the floor and wash the dishes.",
        exampleVi: "Bạn làm gì vào sáng Chủ nhật vậy Lucy? - Mình lau nhà và rửa bát đĩa.",
        visualKey: "clean_floor",
      },
    ],
  },
  {
    id: "gs-g4-u15",
    bookId: "global-success",
    grade: 4,
    semester: 2,
    unitNumber: 15,
    title: "Unit 15: My family's weekends",
    topicVi: "Ngày cuối tuần của gia đình em",
    phonicsFocus: ["g", "/ɡ/", "j", "/dʒ/"],
    vocabulary: [
      {
        word: "cinema",
        meaningVi: "rạp chiếu phim",
        category: "places",
        phonics: "/ˈsɪnəmə/",
        visualKey: "cinema",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cinema building with popcorn and film reel sign on a pure white background",
      },
      {
        word: "shopping centre",
        meaningVi: "trung tâm mua sắm",
        category: "places",
        phonics: "/ˈʃɒpɪŋ sentə/",
        visualKey: "shopping_centre",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a modern shopping mall entrance with glass doors on a pure white background",
      },
      {
        word: "sports centre",
        meaningVi: "trung tâm thể thao",
        category: "places",
        phonics: "/ˈspɔːts sentə/",
        visualKey: "sports_centre",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a community sports centre building with sports icons on a pure white background",
      },
      {
        word: "swimming pool",
        meaningVi: "hồ bơi",
        category: "places",
        phonics: "/ˈswɪmɪŋ puːl/",
        visualKey: "swimming_pool",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a clean blue swimming pool with ladder on a pure white background",
      },
      {
        word: "do yoga",
        meaningVi: "tập yoga",
        category: "hobbies_sports",
        phonics: "/duː ˈjəʊɡə/",
        visualKey: "do_yoga",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a mother practicing yoga on a purple mat on a pure white background",
      },
      {
        word: "watch films",
        meaningVi: "xem phim",
        category: "hobbies_sports",
        phonics: "/wɒtʃ fɪlmz/",
        visualKey: "watch_films",
        imagePrompt:
          "Cute flat vector primary textbook clipart of happy kids watching a movie with popcorn buckets on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Where does he / she go on Saturdays? - He / She goes to the ___.",
        usageVi: "Hỏi người thân đi đâu vào ngày cuối tuần",
        question: "Where does your mother go on Saturdays, Mai?",
        answer: "She goes to the sports centre.",
        exampleVi: "Mẹ bạn đi đâu vào các ngày thứ Bảy vậy Mai? - Mẹ mình đến trung tâm thể thao.",
        visualKey: "sports_centre",
      },
      {
        pattern: "What does he / she do on Sundays? - He / She ___.",
        usageVi: "Hỏi người thân làm gì vào ngày Chủ nhật",
        question: "What does your brother do on Sundays, Minh?",
        answer: "He watches films at the cinema.",
        exampleVi: "Anh trai bạn làm gì vào Chủ nhật vậy Minh? - Anh ấy xem phim ở rạp chiếu phim.",
        visualKey: "cinema",
      },
    ],
  },
  {
    id: "gs-g4-u16",
    bookId: "global-success",
    grade: 4,
    semester: 2,
    unitNumber: 16,
    title: "Unit 16: Weather",
    topicVi: "Thời tiết và kế hoạch đi chơi",
    phonicsFocus: ["ook", "/ʊk/", "ood", "/ʊd/"],
    vocabulary: [
      {
        word: "sunny",
        meaningVi: "có nắng",
        category: "weather",
        phonics: "/ˈsʌni/",
        visualKey: "weather_sunny",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright radiant yellow sun icon on a pure white background",
      },
      {
        word: "rainy",
        meaningVi: "có mưa",
        category: "weather",
        phonics: "/ˈreɪni/",
        visualKey: "weather_rainy",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly grey cloud with blue raindrops on a pure white background",
      },
      {
        word: "windy",
        meaningVi: "có gió",
        category: "weather",
        phonics: "/ˈwɪndi/",
        visualKey: "weather_windy",
        imagePrompt:
          "Cute flat vector primary textbook clipart of swirling wind breeze blowing green leaves on a pure white background",
      },
      {
        word: "cloudy",
        meaningVi: "nhiều mây",
        category: "weather",
        phonics: "/ˈklaʊdi/",
        visualKey: "weather_cloudy",
        imagePrompt:
          "Cute flat vector primary textbook clipart of fluffy white and light blue clouds on a pure white background",
      },
      {
        word: "bookshop",
        meaningVi: "hiệu sách",
        category: "places",
        phonics: "/ˈbʊkʃɒp/",
        visualKey: "bookshop",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cozy bookshop storefront displaying colorful books on a pure white background",
      },
      {
        word: "bakery",
        meaningVi: "tiệm bánh mì",
        category: "places",
        phonics: "/ˈbeɪkəri/",
        visualKey: "bakery",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute bakery shop window with croissants and bread on a pure white background",
      },
      {
        word: "water park",
        meaningVi: "công viên nước",
        category: "places",
        phonics: "/ˈwɔːtə pɑːk/",
        visualKey: "water_park",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful twisting water slides splashing into a pool on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What was the weather like last weekend? - It was ___.",
        usageVi: "Hỏi và trả lời thời tiết cuối tuần trước như thế nào",
        question: "What was the weather like in Ha Noi last weekend, Linh?",
        answer: "It was sunny and windy.",
        exampleVi: "Thời tiết ở Hà Nội cuối tuần trước thế nào vậy Linh? - Trời có nắng và có gió.",
        visualKey: "weather_sunny",
      },
      {
        pattern: "Do you want to go to the ___? - Great! Let's go. / Sorry, I can't.",
        usageVi: "Rủ bạn cùng đi đến một địa điểm khi thời tiết đẹp",
        question: "It's sunny today. Do you want to go to the water park, Bill?",
        answer: "Great! Let's go.",
        exampleVi: "Hôm nay trời nắng đẹp. Bạn có muốn đi công viên nước không Bill? - Tuyệt lắm! Chúng mình đi thôi.",
        visualKey: "water_park",
      },
    ],
  },
  {
    id: "gs-g4-u17",
    bookId: "global-success",
    grade: 4,
    semester: 2,
    unitNumber: 17,
    title: "Unit 17: In the city",
    topicVi: "Biển báo và chỉ đường trong thành phố",
    phonicsFocus: ["trọng âm từ 2 âm tiết: 'bookshop", "'campsite"],
    vocabulary: [
      {
        word: "turn left",
        meaningVi: "rẽ trái",
        category: "actions",
        phonics: "/tɜːn left/",
        visualKey: "sign_turn_left",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a blue circular road sign with a white left-turn arrow on a pure white background",
      },
      {
        word: "turn right",
        meaningVi: "rẽ phải",
        category: "actions",
        phonics: "/tɜːn raɪt/",
        visualKey: "sign_turn_right",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a blue circular road sign with a white right-turn arrow on a pure white background",
      },
      {
        word: "go straight",
        meaningVi: "đi thẳng",
        category: "actions",
        phonics: "/ɡəʊ streɪt/",
        visualKey: "sign_go_straight",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a blue circular road sign with a white straight-ahead arrow on a pure white background",
      },
      {
        word: "stop",
        meaningVi: "dừng lại",
        category: "actions",
        phonics: "/stɒp/",
        visualKey: "sign_stop",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a red octagonal STOP traffic sign and traffic light on a pure white background",
      },
      {
        word: "supermarket",
        meaningVi: "siêu thị",
        category: "places",
        phonics: "/ˈsuːpəmɑːkɪt/",
        visualKey: "supermarket",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright supermarket building with a shopping cart icon on a pure white background",
      },
      {
        word: "gift shop",
        meaningVi: "cửa hàng quà tặng",
        category: "places",
        phonics: "/ˈɡɪft ʃɒp/",
        visualKey: "gift_shop",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a charming gift shop storefront with wrapped gift boxes on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What does it say? - It says '___'.",
        usageVi: "Hỏi và giải thích ý nghĩa biển báo giao thông",
        question: "Look at that sign, Ben! What does it say?",
        answer: "It says 'stop'.",
        exampleVi: "Nhìn biển báo kia kìa Ben! Nó ghi gì thế? - Nó báo hiệu 'dừng lại'.",
        visualKey: "sign_stop",
      },
      {
        pattern: "How can I get to the ___? - ___.",
        usageVi: "Hỏi và chỉ đường đến một địa điểm trong thành phố",
        question: "How can I get to the bookshop, Nam?",
        answer: "Go straight and turn right.",
        exampleVi: "Làm thế nào để mình đi tới hiệu sách vậy Nam? - Hãy đi thẳng rồi rẽ phải.",
        visualKey: "sign_turn_right",
      },
    ],
  },
  {
    id: "gs-g4-u18",
    bookId: "global-success",
    grade: 4,
    semester: 2,
    unitNumber: 18,
    title: "Unit 18: At the shopping centre",
    topicVi: "Ở trung tâm mua sắm",
    phonicsFocus: ["be'hind", "be'tween"],
    vocabulary: [
      {
        word: "near",
        meaningVi: "ở gần",
        category: "adjectives",
        phonics: "/nɪə/",
        visualKey: "prep_near",
        imagePrompt:
          "Cute flat vector primary textbook clipart showing a bakery right next to a bookshop on a pure white background",
      },
      {
        word: "opposite",
        meaningVi: "đối diện",
        category: "adjectives",
        phonics: "/ˈɒpəzɪt/",
        visualKey: "prep_opposite",
        imagePrompt:
          "Cute flat vector primary textbook clipart showing two cute shops facing opposite each other across a walkway on a pure white background",
      },
      {
        word: "behind",
        meaningVi: "ở phía sau",
        category: "adjectives",
        phonics: "/bɪˈhaɪnd/",
        visualKey: "prep_behind",
        imagePrompt:
          "Cute flat vector primary textbook clipart showing a gift shop located behind a fountain on a pure white background",
      },
      {
        word: "between",
        meaningVi: "ở giữa (hai vật)",
        category: "adjectives",
        phonics: "/bɪˈtwiːn/",
        visualKey: "prep_between",
        imagePrompt:
          "Cute flat vector primary textbook clipart showing a bookshop between a bakery and a gift shop on a pure white background",
      },
      {
        word: "skirt",
        meaningVi: "chân váy",
        category: "clothes",
        phonics: "/skɜːt/",
        visualKey: "skirt",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute pleated pink skirt on a hanger on a pure white background",
      },
      {
        word: "thousand dong",
        meaningVi: "nghìn đồng",
        category: "numbers",
        phonics: "/ˈθaʊznd dɒŋ/",
        visualKey: "price_tag",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a yellow shopping price tag reading 50,000 VND on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Where's the ___? - It's ___ the ___.",
        usageVi: "Hỏi vị trí các cửa hàng trong trung tâm thương mại",
        question: "Where's the gift shop, Mai?",
        answer: "It's opposite the bookshop.",
        exampleVi: "Cửa hàng quà tặng ở đâu vậy Mai? - Nó ở đối diện hiệu sách.",
        visualKey: "prep_opposite",
      },
      {
        pattern: "How much is the ___? - It's ___ dong.",
        usageVi: "Hỏi và trả lời giá tiền của món đồ",
        question: "How much is the T-shirt, Ms Hoa?",
        answer: "It's sixty thousand dong.",
        exampleVi: "Chiếc áo phông này giá bao nhiêu vậy cô Hoa? - Nó có giá sáu mươi nghìn đồng.",
        visualKey: "price_tag",
      },
    ],
  },
  {
    id: "gs-g4-u19",
    bookId: "global-success",
    grade: 4,
    semester: 2,
    unitNumber: 19,
    title: "Unit 19: The animal world",
    topicVi: "Thế giới động vật hoang dã",
    phonicsFocus: ["'loudly", "'quickly"],
    vocabulary: [
      {
        word: "giraffes",
        meaningVi: "những chú hươu cao cổ",
        category: "animals",
        phonics: "/dʒəˈrɑːfs/",
        visualKey: "giraffes",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two tall friendly yellow giraffes with brown spots on a pure white background",
      },
      {
        word: "hippos",
        meaningVi: "những chú hà mã",
        category: "animals",
        phonics: "/ˈhɪpəʊz/",
        visualKey: "hippos",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two cute chubby grey hippos smiling on a pure white background",
      },
      {
        word: "lions",
        meaningVi: "những chú sư tử",
        category: "animals",
        phonics: "/ˈlaɪənz/",
        visualKey: "lions",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two majestic cartoon lions with golden manes on a pure white background",
      },
      {
        word: "crocodiles",
        meaningVi: "những con cá sấu",
        category: "animals",
        phonics: "/ˈkrɒkədaɪlz/",
        visualKey: "crocodiles",
        imagePrompt:
          "Cute flat vector primary textbook clipart of friendly green cartoon crocodiles by water on a pure white background",
      },
      {
        word: "run quickly",
        meaningVi: "chạy nhanh",
        category: "actions",
        phonics: "/rʌn ˈkwɪkli/",
        visualKey: "run_quickly",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a giraffe running fast with speed lines on a pure white background",
      },
      {
        word: "roar loudly",
        meaningVi: "gầm vang lớn",
        category: "actions",
        phonics: "/rɔː ˈlaʊdli/",
        visualKey: "roar_loudly",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cartoon lion roaring with bold sound lines on a pure white background",
      },
      {
        word: "sing merrily",
        meaningVi: "hót líu lo vui vẻ",
        category: "actions",
        phonics: "/sɪŋ ˈmerəli/",
        visualKey: "sing_merrily",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful birds singing cheerfully with musical notes on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What are these animals? - They're ___.",
        usageVi: "Hỏi và gọi tên các loài động vật hoang dã",
        question: "What are these animals, Lucy?",
        answer: "They're giraffes.",
        exampleVi: "Những con vật này là con gì vậy Lucy? - Chúng là những chú hươu cao cổ.",
        visualKey: "giraffes",
      },
      {
        pattern: "Why do you like ___? - Because they ___.",
        usageVi: "Giải thích lý do yêu thích một loài vật nào đó",
        question: "Why do you like peacocks, Linh?",
        answer: "Because they dance beautifully.",
        exampleVi: "Tại sao bạn thích chim công vậy Linh? - Bởi vì chúng múa rất đẹp.",
        visualKey: "peacock",
      },
    ],
  },
  {
    id: "gs-g4-u20",
    bookId: "global-success",
    grade: 4,
    semester: 2,
    unitNumber: 20,
    title: "Unit 20: At summer camp",
    topicVi: "Ở trại hè vui nhộn",
    phonicsFocus: ["'visit", "e'mail"],
    vocabulary: [
      {
        word: "putting up a tent",
        meaningVi: "dựng lều trại",
        category: "actions",
        phonics: "/ˈpʊtɪŋ ʌp ə tent/",
        visualKey: "put_up_tent",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two kids pitching an orange camping tent together on a pure white background",
      },
      {
        word: "building a campfire",
        meaningVi: "đốt lửa trại",
        category: "actions",
        phonics: "/ˈbɪldɪŋ ə ˈkæmpfaɪə/",
        visualKey: "build_campfire",
        imagePrompt:
          "Cute flat vector primary textbook clipart of scouts arranging wood logs for a campfire on a pure white background",
      },
      {
        word: "telling a story",
        meaningVi: "kể chuyện",
        category: "actions",
        phonics: "/ˈtelɪŋ ə ˈstɔːri/",
        visualKey: "tell_story",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child telling an exciting story to friends at camp on a pure white background",
      },
      {
        word: "taking a photo",
        meaningVi: "chụp ảnh",
        category: "actions",
        phonics: "/ˈteɪkɪŋ ə ˈfəʊtəʊ/",
        visualKey: "take_photo",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling girl taking a photo with a camera on a pure white background",
      },
      {
        word: "playing tug of war",
        meaningVi: "chơi kéo co",
        category: "hobbies_sports",
        phonics: "/ˈpleɪɪŋ tʌɡ əv wɔː/",
        visualKey: "tug_of_war",
        imagePrompt:
          "Cute flat vector primary textbook clipart of excited children playing tug of war with a thick rope on a pure white background",
      },
      {
        word: "playing card games",
        meaningVi: "chơi bài / thẻ trò chơi",
        category: "hobbies_sports",
        phonics: "/ˈpleɪɪŋ kɑːd ɡeɪmz/",
        visualKey: "card_games",
        imagePrompt:
          "Cute flat vector primary textbook clipart of kids sitting on grass playing fun picture card games on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What's he / she doing? - He's / She's ___.",
        usageVi: "Hỏi và trả lời một bạn đang làm gì ở trại hè",
        question: "What's Mai doing at the campsite?",
        answer: "She's taking a photo.",
        exampleVi: "Mai đang làm gì ở khu cắm trại thế? - Bạn ấy đang chụp ảnh.",
        visualKey: "take_photo",
      },
      {
        pattern: "What are they doing? - They're ___.",
        usageVi: "Hỏi và trả lời một nhóm bạn đang làm gì ở trại hè",
        question: "What are Nam and Minh doing?",
        answer: "They're putting up a tent.",
        exampleVi: "Nam và Minh đang làm gì vậy? - Các bạn ấy đang dựng lều trại.",
        visualKey: "put_up_tent",
      },
    ],
  },

  // =========================================================================
  // GRADE 5 — UNITS 1 TO 20 (SEMESTER 1: 1–10, SEMESTER 2: 11–20)
  // =========================================================================
  {
    id: "gs-g5-u1",
    bookId: "global-success",
    grade: 5,
    semester: 1,
    unitNumber: 1,
    title: "Unit 1: All about me!",
    topicVi: "Tất cả về bản thân em!",
    phonicsFocus: ["'dolphin", "'tennis"],
    vocabulary: [
      {
        word: "dolphin",
        meaningVi: "cá heo",
        category: "animals",
        phonics: "/ˈdɒlfɪn/",
        visualKey: "dolphin",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful blue dolphin leaping above waves on a pure white background",
      },
      {
        word: "sandwich",
        meaningVi: "bánh mì kẹp",
        category: "food_drink",
        phonics: "/ˈsænwɪtʃ/",
        visualKey: "sandwich",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a fresh triangle sandwich with lettuce, cheese and tomato on a pure white background",
      },
      {
        word: "table tennis",
        meaningVi: "môn bóng bàn",
        category: "hobbies_sports",
        phonics: "/ˈteɪbl tenɪs/",
        visualKey: "play_table_tennis",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two ping pong paddles and a ball on a table tennis table on a pure white background",
      },
      {
        word: "pink",
        meaningVi: "màu hồng",
        category: "colours",
        phonics: "/pɪŋk/",
        visualKey: "colour_pink",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pastel pink paint splash on a pure white background",
      },
      {
        word: "countryside",
        meaningVi: "miền quê",
        category: "places",
        phonics: "/ˈkʌntrisaɪd/",
        visualKey: "countryside",
        imagePrompt:
          "Cute flat vector primary textbook clipart of peaceful green hills and a cottage in the countryside on a pure white background",
      },
      {
        word: "city",
        meaningVi: "thành phố",
        category: "places",
        phonics: "/ˈsɪti/",
        visualKey: "city_skyline",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful modern city buildings on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Can you tell me about yourself? - I'm in ___. I live in the ___.",
        usageVi: "Yêu cầu bạn giới thiệu đôi nét về lớp học và nơi sống",
        question: "Can you tell me about yourself, Minh?",
        answer: "I'm in Class 5A. I live in the city.",
        exampleVi: "Bạn có thể kể cho mình nghe về bản thân không Minh? - Mình học lớp 5A. Mình sống ở thành phố.",
        visualKey: "city_skyline",
      },
      {
        pattern: "What's your favourite ___? - It's ___.",
        usageVi: "Hỏi và trả lời về màu sắc, con vật, món ăn hoặc môn thể thao yêu thích",
        question: "What's your favourite animal, Lucy?",
        answer: "It's a dolphin.",
        exampleVi: "Con vật yêu thích của bạn là gì vậy Lucy? - Đó là cá heo.",
        visualKey: "dolphin",
      },
    ],
  },
  {
    id: "gs-g5-u2",
    bookId: "global-success",
    grade: 5,
    semester: 1,
    unitNumber: 2,
    title: "Unit 2: Our homes",
    topicVi: "Ngôi nhà và địa chỉ của chúng mình",
    phonicsFocus: ["'fifteen", "six'teen"],
    vocabulary: [
      {
        word: "flat",
        meaningVi: "căn hộ chung cư",
        category: "rooms_house",
        phonics: "/flæt/",
        visualKey: "apartment_flat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cozy modern apartment flat balcony window on a pure white background",
      },
      {
        word: "building",
        meaningVi: "tòa nhà chung cư",
        category: "places",
        phonics: "/ˈbɪldɪŋ/",
        visualKey: "apartment_building",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a tall residential apartment building on a pure white background",
      },
      {
        word: "tower",
        meaningVi: "tòa tháp cao tầng",
        category: "places",
        phonics: "/ˈtaʊə/",
        visualKey: "city_tower",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sleek modern glass residential tower on a pure white background",
      },
      {
        word: "house",
        meaningVi: "ngôi nhà riêng",
        category: "rooms_house",
        phonics: "/haʊs/",
        visualKey: "house",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a two-storey house with a garden gate on a pure white background",
      },
      {
        word: "address",
        meaningVi: "địa chỉ nhà",
        category: "places",
        phonics: "/əˈdres/",
        visualKey: "house_address_sign",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a blue street number plaque reading 65 Le Loi Street on a pure white background",
      },
      {
        word: "kilometre",
        meaningVi: "ki-lô-mét (km)",
        category: "numbers",
        phonics: "/ˈkɪləmiːtə/",
        visualKey: "distance_km",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a road milestone sign reading 5 km on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Do you live in this / that ___? - Yes, I do. / No, I don't.",
        usageVi: "Hỏi xác nhận bạn có sống trong ngôi nhà hay tòa nhà đó không",
        question: "Do you live in that tower, Ben?",
        answer: "Yes, I do. It's Lotus Tower.",
        exampleVi: "Bạn có sống ở tòa tháp kia không Ben? - Đúng vậy. Đó là tòa tháp Hoa Sen.",
        visualKey: "city_tower",
      },
      {
        pattern: "What's your address? - It's ___.",
        usageVi: "Hỏi và trả lời cụ thể về địa chỉ nơi ở",
        question: "What's your address, Mai?",
        answer: "It's 65 Le Loi Street.",
        exampleVi: "Địa chỉ nhà của bạn là gì vậy Mai? - Là số 65 đường Lê Lợi.",
        visualKey: "house_address_sign",
      },
    ],
  },
  {
    id: "gs-g5-u3",
    bookId: "global-success",
    grade: 5,
    semester: 1,
    unitNumber: 3,
    title: "Unit 3: My foreign friends",
    topicVi: "Những người bạn nước ngoài của em",
    phonicsFocus: ["'friendly", "'active"],
    vocabulary: [
      {
        word: "American",
        meaningVi: "người Mỹ / quốc tịch Mỹ",
        category: "countries",
        phonics: "/əˈmerɪkən/",
        visualKey: "nationality_american",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling American boy holding a small USA flag badge on a pure white background",
      },
      {
        word: "Australian",
        meaningVi: "người Úc / quốc tịch Úc",
        category: "countries",
        phonics: "/ɒˈstreɪliən/",
        visualKey: "nationality_australian",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful Australian girl with an Australia flag pin on a pure white background",
      },
      {
        word: "Japanese",
        meaningVi: "người Nhật / quốc tịch Nhật",
        category: "countries",
        phonics: "/ˌdʒæpəˈniːz/",
        visualKey: "nationality_japanese",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a polite Japanese student holding a small Japan flag badge on a pure white background",
      },
      {
        word: "Malaysian",
        meaningVi: "người Ma-lai-xi-a",
        category: "countries",
        phonics: "/məˈleɪʒn/",
        visualKey: "nationality_malaysian",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling Malaysian student with a Malaysia flag badge on a pure white background",
      },
      {
        word: "active",
        meaningVi: "năng động",
        category: "adjectives",
        phonics: "/ˈæktɪv/",
        visualKey: "active_kid",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an energetic sporty boy jumping with a ball on a pure white background",
      },
      {
        word: "clever",
        meaningVi: "thông minh",
        category: "adjectives",
        phonics: "/ˈklevə/",
        visualKey: "clever_idea",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright student with a glowing lightbulb idea above head on a pure white background",
      },
      {
        word: "friendly",
        meaningVi: "thân thiện",
        category: "adjectives",
        phonics: "/ˈfrendli/",
        visualKey: "friendly_handshake",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two smiling children shaking hands warmly on a pure white background",
      },
      {
        word: "helpful",
        meaningVi: "hay giúp đỡ người khác",
        category: "adjectives",
        phonics: "/ˈhelpfl/",
        visualKey: "helpful_student",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a kind schoolgirl helping a classmate carry books on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What nationality is he / she? - He's / She's ___.",
        usageVi: "Hỏi và trả lời quốc tịch của một người bạn nước ngoài",
        question: "What nationality is your new friend, Nam?",
        answer: "He's Australian.",
        exampleVi: "Người bạn mới của bạn mang quốc tịch gì vậy Nam? - Cậu ấy là người Úc.",
        visualKey: "nationality_australian",
      },
      {
        pattern: "What's he / she like? - He's / She's ___.",
        usageVi: "Hỏi và miêu tả tính cách của một người bạn",
        question: "What's Mary like, Linh?",
        answer: "She's very friendly and helpful.",
        exampleVi: "Tính cách của Mary như thế nào vậy Linh? - Bạn ấy rất thân thiện và hay giúp đỡ mọi người.",
        visualKey: "helpful_student",
      },
    ],
  },
  {
    id: "gs-g5-u4",
    bookId: "global-success",
    grade: 5,
    semester: 1,
    unitNumber: 4,
    title: "Unit 4: Our free-time activities",
    topicVi: "Hoạt động lúc rảnh rỗi của chúng mình",
    phonicsFocus: ["'always", "'usually"],
    vocabulary: [
      {
        word: "play the violin",
        meaningVi: "chơi đàn vi-ô-lông",
        category: "hobbies_sports",
        phonics: "/pleɪ ðə ˌvaɪəˈlɪn/",
        visualKey: "violin",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a girl gracefully playing a wooden violin with musical notes on a pure white background",
      },
      {
        word: "surf the Internet",
        meaningVi: "lướt mạng In-tơ-nét",
        category: "hobbies_sports",
        phonics: "/sɜːf ði ˈɪntənet/",
        visualKey: "surf_internet",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a student browsing educational websites on a laptop on a pure white background",
      },
      {
        word: "go for a walk",
        meaningVi: "đi dạo bộ",
        category: "hobbies_sports",
        phonics: "/ɡəʊ fər ə wɔːk/",
        visualKey: "go_for_walk",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child walking a puppy along a park path on a pure white background",
      },
      {
        word: "water the flowers",
        meaningVi: "tưới hoa",
        category: "daily_routines",
        phonics: "/ˈwɔːtə ðə ˈflaʊəz/",
        visualKey: "water_flowers",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling boy watering colorful flowers with a watering can on a pure white background",
      },
      {
        word: "always",
        meaningVi: "luôn luôn",
        category: "time_days",
        phonics: "/ˈɔːlweɪz/",
        visualKey: "freq_always",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a weekly tracker bar with 7 out of 7 gold stars filled on a pure white background",
      },
      {
        word: "usually",
        meaningVi: "thường xuyên",
        category: "time_days",
        phonics: "/ˈjuːʒuəli/",
        visualKey: "freq_usually",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a weekly tracker bar with 5 out of 7 gold stars filled on a pure white background",
      },
      {
        word: "sometimes",
        meaningVi: "thỉnh thoảng",
        category: "time_days",
        phonics: "/ˈsʌmtaɪmz/",
        visualKey: "freq_sometimes",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a weekly tracker bar with 2 out of 7 gold stars filled on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What do you like doing in your free time? - I like ___.",
        usageVi: "Hỏi và trả lời thích làm gì vào thời gian rảnh",
        question: "What do you like doing in your free time, Lucy?",
        answer: "I like playing the violin.",
        exampleVi: "Bạn thích làm gì vào lúc rảnh rỗi vậy Lucy? - Mình thích chơi đàn vi-ô-lông.",
        visualKey: "violin",
      },
      {
        pattern: "What do you do at the weekend? - I always / usually / sometimes ___.",
        usageVi: "Hỏi về thói quen cuối tuần kèm trạng từ chỉ tần suất",
        question: "What do you do at the weekend, Minh?",
        answer: "I usually water the flowers and surf the Internet.",
        exampleVi: "Bạn làm gì vào cuối tuần vậy Minh? - Mình thường tưới hoa và lướt mạng In-tơ-nét.",
        visualKey: "water_flowers",
      },
    ],
  },
  {
    id: "gs-g5-u5",
    bookId: "global-success",
    grade: 5,
    semester: 1,
    unitNumber: 5,
    title: "Unit 5: My future job",
    topicVi: "Nghề nghiệp tương lai của em",
    phonicsFocus: ["'teacher", "re'porter"],
    vocabulary: [
      {
        word: "firefighter",
        meaningVi: "lính cứu hỏa",
        category: "jobs",
        phonics: "/ˈfaɪəfaɪtə/",
        visualKey: "firefighter",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a brave firefighter in red helmet holding a water hose on a pure white background",
      },
      {
        word: "gardener",
        meaningVi: "người làm vườn",
        category: "jobs",
        phonics: "/ˈɡɑːdnə/",
        visualKey: "gardener",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful gardener tending potted flowers and plants on a pure white background",
      },
      {
        word: "reporter",
        meaningVi: "phóng viên",
        category: "jobs",
        phonics: "/rɪˈpɔːtə/",
        visualKey: "reporter",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a TV news reporter holding a press microphone on a pure white background",
      },
      {
        word: "writer",
        meaningVi: "nhà văn",
        category: "jobs",
        phonics: "/ˈraɪtə/",
        visualKey: "writer",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an author writing children's storybooks at a desk on a pure white background",
      },
      {
        word: "teach children",
        meaningVi: "dạy học cho trẻ em",
        category: "actions",
        phonics: "/tiːtʃ ˈtʃɪldrən/",
        visualKey: "teach_children",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a caring teacher teaching happy children in class on a pure white background",
      },
      {
        word: "report the news",
        meaningVi: "đưa tin thời sự",
        category: "actions",
        phonics: "/rɪˈpɔːt ðə njuːz/",
        visualKey: "report_news",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a journalist broadcasting news in front of a camera on a pure white background",
      },
      {
        word: "grow flowers",
        meaningVi: "trồng hoa",
        category: "actions",
        phonics: "/ɡrəʊ ˈflaʊəz/",
        visualKey: "grow_flowers",
        imagePrompt:
          "Cute flat vector primary textbook clipart of blooming sunflowers and roses being planted in soil on a pure white background",
      },
      {
        word: "write stories",
        meaningVi: "viết truyện",
        category: "actions",
        phonics: "/raɪt ˈstɔːriz/",
        visualKey: "write_stories",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an open storybook with magical illustrations and a fountain pen on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What would you like to be in the future? - I'd like to be a ___.",
        usageVi: "Hỏi và trả lời về ước mơ nghề nghiệp trong tương lai",
        question: "What would you like to be in the future, Bill?",
        answer: "I'd like to be a firefighter.",
        exampleVi: "Bạn muốn làm nghề gì trong tương lai vậy Bill? - Mình muốn trở thành lính cứu hỏa.",
        visualKey: "firefighter",
      },
      {
        pattern: "Why would you like to be a ___? - Because I'd like to ___.",
        usageVi: "Hỏi và giải thích lý do muốn theo đuổi một nghề nghiệp",
        question: "Why would you like to be a writer, Mai?",
        answer: "Because I'd like to write stories for children.",
        exampleVi: "Tại sao bạn muốn trở thành nhà văn vậy Mai? - Bởi vì mình muốn viết truyện cho thiếu nhi.",
        visualKey: "writer",
      },
    ],
  },
  {
    id: "gs-g5-u6",
    bookId: "global-success",
    grade: 5,
    semester: 1,
    unitNumber: 6,
    title: "Unit 6: Our school rooms",
    topicVi: "Các phòng học và tầng lầu ở trường",
    phonicsFocus: ["up'stairs", "down'stairs"],
    vocabulary: [
      {
        word: "ground floor",
        meaningVi: "tầng trệt / tầng một",
        category: "places",
        phonics: "/ˌɡraʊnd ˈflɔː/",
        visualKey: "ground_floor",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a school building cross-section highlighting the ground floor entrance on a pure white background",
      },
      {
        word: "first floor",
        meaningVi: "tầng lầu một (tầng 2)",
        category: "places",
        phonics: "/ˌfɜːst ˈflɔː/",
        visualKey: "first_floor",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a school building highlighting the 1st floor above ground floor on a pure white background",
      },
      {
        word: "second floor",
        meaningVi: "tầng lầu hai (tầng 3)",
        category: "places",
        phonics: "/ˌsekənd ˈflɔː/",
        visualKey: "second_floor",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a school building highlighting the 2nd floor on a pure white background",
      },
      {
        word: "third floor",
        meaningVi: "tầng lầu ba (tầng 4)",
        category: "places",
        phonics: "/ˌθɜːd ˈflɔː/",
        visualKey: "third_floor",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a school building highlighting the top 3rd floor on a pure white background",
      },
      {
        word: "go upstairs",
        meaningVi: "đi lên cầu thang",
        category: "actions",
        phonics: "/ɡəʊ ˌʌpˈsteəz/",
        visualKey: "go_upstairs",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a student walking up school stairs with an upward arrow on a pure white background",
      },
      {
        word: "go downstairs",
        meaningVi: "đi xuống cầu thang",
        category: "actions",
        phonics: "/ɡəʊ ˌdaʊnˈsteəz/",
        visualKey: "go_downstairs",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a student walking down stairs safely with a downward arrow on a pure white background",
      },
      {
        word: "go along the corridor",
        meaningVi: "đi dọc theo hành lang",
        category: "actions",
        phonics: "/ɡəʊ əˈlɒŋ ðə ˈkɒrɪdɔː/",
        visualKey: "go_along_corridor",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright school corridor hallway with classroom doors on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Where's the ___? - It's on the ___.",
        usageVi: "Hỏi và trả lời một phòng chức năng nằm ở tầng mấy",
        question: "Where's the music room, Nam?",
        answer: "It's on the second floor.",
        exampleVi: "Phòng âm nhạc ở đâu vậy Nam? - Nó ở trên tầng lầu hai.",
        visualKey: "second_floor",
      },
      {
        pattern: "Could you tell me the way to the ___, please? - ___.",
        usageVi: "Hỏi và chỉ đường lịch sự tới một phòng trong trường",
        question: "Could you tell me the way to the computer room, please?",
        answer: "Go upstairs, go along the corridor and turn left.",
        exampleVi: "Bạn làm ơn chỉ cho mình đường tới phòng máy tính được không? - Hãy đi lên cầu thang, đi dọc hành lang rồi rẽ trái.",
        visualKey: "go_along_corridor",
      },
    ],
  },
  {
    id: "gs-g5-u7",
    bookId: "global-success",
    grade: 5,
    semester: 1,
    unitNumber: 7,
    title: "Unit 7: Our favourite school activities",
    topicVi: "Các hoạt động học tập yêu thích ở trường",
    phonicsFocus: ["'solving", "en'joy"],
    vocabulary: [
      {
        word: "do projects",
        meaningVi: "làm dự án học tập",
        category: "school_things",
        phonics: "/duː ˈprɒdʒekts/",
        visualKey: "do_projects",
        imagePrompt:
          "Cute flat vector primary textbook clipart of students collaborating on a colorful poster project board on a pure white background",
      },
      {
        word: "solve maths problems",
        meaningVi: "giải các bài toán",
        category: "school_things",
        phonics: "/sɒlv mæθs ˈprɒbləmz/",
        visualKey: "solve_maths",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a clever student solving equations on a chalkboard on a pure white background",
      },
      {
        word: "read books",
        meaningVi: "đọc sách",
        category: "hobbies_sports",
        phonics: "/riːd bʊks/",
        visualKey: "reading_book",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy schoolgirl reading books in the library on a pure white background",
      },
      {
        word: "play games",
        meaningVi: "chơi trò chơi học tập",
        category: "hobbies_sports",
        phonics: "/pleɪ ɡeɪmz/",
        visualKey: "play_class_games",
        imagePrompt:
          "Cute flat vector primary textbook clipart of happy classmates playing a word board game together on a pure white background",
      },
      {
        word: "interesting",
        meaningVi: "thú vị",
        category: "adjectives",
        phonics: "/ˈɪntrəstɪŋ/",
        visualKey: "interesting_book",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an open book glowing with stars and adventure icons on a pure white background",
      },
      {
        word: "useful",
        meaningVi: "hữu ích / bổ ích",
        category: "adjectives",
        phonics: "/ˈjuːsfl/",
        visualKey: "useful_tools",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a thumbs-up badge with a lightbulb and gear on a pure white background",
      },
      {
        word: "good for group work",
        meaningVi: "tốt cho làm việc nhóm",
        category: "adjectives",
        phonics: "/ɡʊd fə ˈɡruːp wɜːk/",
        visualKey: "group_work",
        imagePrompt:
          "Cute flat vector primary textbook clipart of three kids putting hands together in teamwork on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What school activity does he / she like? - He / She likes ___.",
        usageVi: "Hỏi và trả lời một người bạn thích hoạt động học tập nào ở trường",
        question: "What school activity does Minh like, Mai?",
        answer: "He likes solving maths problems.",
        exampleVi: "Minh thích hoạt động học tập nào ở trường vậy Mai? - Cậu ấy thích giải các bài toán.",
        visualKey: "solve_maths",
      },
      {
        pattern: "Why does he / she like ___? - Because he / she thinks it's ___.",
        usageVi: "Giải thích lý do bạn yêu thích hoạt động đó",
        question: "Why does Linh like doing projects?",
        answer: "Because she thinks it's interesting and good for group work.",
        exampleVi: "Tại sao Linh thích làm dự án? - Bởi vì bạn ấy nghĩ nó thú vị và tốt cho làm việc nhóm.",
        visualKey: "do_projects",
      },
    ],
  },
  {
    id: "gs-g5-u8",
    bookId: "global-success",
    grade: 5,
    semester: 1,
    unitNumber: 8,
    title: "Unit 8: In our classroom",
    topicVi: "Đồ dùng và vị trí trong lớp học",
    phonicsFocus: ["a'bove", "be'side"],
    vocabulary: [
      {
        word: "set square",
        meaningVi: "thước ê-ke",
        category: "school_things",
        phonics: "/ˈset skweə/",
        visualKey: "set_square",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a transparent green triangle geometry set square ruler on a pure white background",
      },
      {
        word: "glue stick",
        meaningVi: "hồ dán khô",
        category: "school_things",
        phonics: "/ˈɡluː stɪk/",
        visualKey: "glue_stick",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute yellow and blue school glue stick tube on a pure white background",
      },
      {
        word: "crayon",
        meaningVi: "bút sáp màu",
        category: "school_things",
        phonics: "/ˈkreɪən/",
        visualKey: "crayon",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful wax crayons in a small pack on a pure white background",
      },
      {
        word: "pencil sharpener",
        meaningVi: "cái gọt bút chì",
        category: "school_things",
        phonics: "/ˈpensl ʃɑːpnə/",
        visualKey: "pencil_sharpener",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute pastel plastic pencil sharpener on a pure white background",
      },
      {
        word: "beside",
        meaningVi: "ở bên cạnh",
        category: "adjectives",
        phonics: "/bɪˈsaɪd/",
        visualKey: "prep_beside",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a glue stick placed right beside a notebook on a pure white background",
      },
      {
        word: "under",
        meaningVi: "ở bên dưới",
        category: "adjectives",
        phonics: "/ˈʌndə/",
        visualKey: "prep_under",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a school bag placed under a wooden study desk on a pure white background",
      },
      {
        word: "above",
        meaningVi: "ở phía trên",
        category: "adjectives",
        phonics: "/əˈbʌv/",
        visualKey: "prep_above",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a wall picture hanging above a classroom bookcase on a pure white background",
      },
      {
        word: "in front of",
        meaningVi: "ở phía trước",
        category: "adjectives",
        phonics: "/ɪn ˈfrʌnt əv/",
        visualKey: "prep_in_front_of",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pencil case sitting in front of a textbook on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Where are the ___? - They're ___ the ___.",
        usageVi: "Hỏi và trả lời vị trí các đồ dùng học tập trong lớp",
        question: "Where are the crayons, Ben?",
        answer: "They're beside the notebooks.",
        exampleVi: "Những chiếc bút sáp màu ở đâu vậy Ben? - Chúng ở bên cạnh những quyển vở.",
        visualKey: "crayon",
      },
      {
        pattern: "Whose ___ is this? - It's ___'s.",
        usageVi: "Hỏi và trả lời món đồ dùng học tập này thuộc sở hữu của ai",
        question: "Whose set square is this, Ms Hoa?",
        answer: "It's Mai's.",
        exampleVi: "Chiếc thước ê-ke này là của ai vậy cô Hoa? - Đó là của Mai.",
        visualKey: "set_square",
      },
    ],
  },
  {
    id: "gs-g5-u9",
    bookId: "global-success",
    grade: 5,
    semester: 1,
    unitNumber: 9,
    title: "Unit 9: Our outdoor activities",
    topicVi: "Hoạt động dã ngoại ngoài trời",
    phonicsFocus: ["'theatre", "a'quarium"],
    vocabulary: [
      {
        word: "aquarium",
        meaningVi: "thủy cung",
        category: "places",
        phonics: "/əˈkweəriəm/",
        visualKey: "aquarium",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an underwater glass aquarium tunnel with colorful fish on a pure white background",
      },
      {
        word: "funfair",
        meaningVi: "khu hội chợ vui chơi",
        category: "places",
        phonics: "/ˈfʌnfeə/",
        visualKey: "funfair",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful Ferris wheel and carousel at a funfair on a pure white background",
      },
      {
        word: "theatre",
        meaningVi: "nhà hát",
        category: "places",
        phonics: "/ˈθɪətə/",
        visualKey: "theatre",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a theatre stage with red velvet curtains on a pure white background",
      },
      {
        word: "campsite",
        meaningVi: "khu cắm trại",
        category: "places",
        phonics: "/ˈkæmpsaɪt/",
        visualKey: "campsite",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sunny green campsite with tents and trees on a pure white background",
      },
      {
        word: "watch the fish",
        meaningVi: "ngắm đàn cá bơi",
        category: "actions",
        phonics: "/wɒtʃ ðə fɪʃ/",
        visualKey: "watch_fish",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two children looking happily at tropical fish in a tank on a pure white background",
      },
      {
        word: "dance around the campfire",
        meaningVi: "nhảy múa quanh lửa trại",
        category: "actions",
        phonics: "/dɑːns əˈraʊnd ðə ˈkæmpfaɪə/",
        visualKey: "dance_campfire",
        imagePrompt:
          "Cute flat vector primary textbook clipart of happy kids holding hands dancing around a warm campfire on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Were you at the ___ yesterday? - Yes, we were. / No, we weren't.",
        usageVi: "Hỏi các bạn đã ở một địa điểm vui chơi ngày hôm qua phải không",
        question: "Were you at the aquarium yesterday, Nam and Minh?",
        answer: "Yes, we were.",
        exampleVi: "Hôm qua các bạn đã ở thủy cung phải không Nam và Minh? - Đúng rồi.",
        visualKey: "aquarium",
      },
      {
        pattern: "What did you do yesterday? - We ___.",
        usageVi: "Hỏi và kể lại hoạt động đã làm ngày hôm qua (thì quá khứ đơn)",
        question: "What did you do at the campsite yesterday, Lucy?",
        answer: "We listened to music and danced around the campfire.",
        exampleVi: "Hôm qua các bạn đã làm gì ở khu cắm trại vậy Lucy? - Chúng mình đã nghe nhạc và nhảy múa quanh lửa trại.",
        visualKey: "dance_campfire",
      },
    ],
  },
  {
    id: "gs-g5-u10",
    bookId: "global-success",
    grade: 5,
    semester: 1,
    unitNumber: 10,
    title: "Unit 10: Our school trip",
    topicVi: "Chuyến tham quan dã ngoại của trường",
    phonicsFocus: ["No'vember", "De'cember"],
    vocabulary: [
      {
        word: "Ba Na Hills",
        meaningVi: "Khu du lịch Bà Nà Hills",
        category: "places",
        phonics: "/bɑː nɑː hɪlz/",
        visualKey: "ba_na_hills",
        imagePrompt:
          "Cute flat vector primary textbook clipart of Golden Bridge held by giant stone hands at Ba Na Hills on a pure white background",
      },
      {
        word: "Bai Dinh Pagoda",
        meaningVi: "Chùa Bái Đính",
        category: "places",
        phonics: "/baɪ dɪn pəˈɡəʊdə/",
        visualKey: "bai_dinh_pagoda",
        imagePrompt:
          "Cute flat vector primary textbook clipart of traditional Vietnamese temple roofs at Bai Dinh Pagoda on a pure white background",
      },
      {
        word: "Hoan Kiem Lake",
        meaningVi: "Hồ Hoàn Kiếm",
        category: "places",
        phonics: "/həʊɑːn kɪem leɪk/",
        visualKey: "hoan_kiem_lake",
        imagePrompt:
          "Cute flat vector primary textbook clipart of Turtle Tower in the middle of Hoan Kiem Lake in Hanoi on a pure white background",
      },
      {
        word: "Suoi Tien Theme Park",
        meaningVi: "Công viên Suối Tiên",
        category: "places",
        phonics: "/suːɔɪ tɪen ˈθiːm pɑːk/",
        visualKey: "suoi_tien_park",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful Vietnamese dragon gate amusement park on a pure white background",
      },
      {
        word: "plant trees",
        meaningVi: "trồng cây xanh",
        category: "actions",
        phonics: "/plɑːnt triːz/",
        visualKey: "plant_trees",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two school kids planting a young green sapling tree in soil on a pure white background",
      },
      {
        word: "visit the old buildings",
        meaningVi: "tham quan các tòa kiến trúc cổ",
        category: "actions",
        phonics: "/ˈvɪzɪt ði əʊld ˈbɪldɪŋz/",
        visualKey: "visit_old_buildings",
        imagePrompt:
          "Cute flat vector primary textbook clipart of students touring historic heritage buildings with a teacher on a pure white background",
      },
      {
        word: "walk around the lake",
        meaningVi: "đi dạo quanh hồ",
        category: "actions",
        phonics: "/wɔːk əˈraʊnd ðə leɪk/",
        visualKey: "walk_around_lake",
        imagePrompt:
          "Cute flat vector primary textbook clipart of classmates walking happily along a scenic lakeside path on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Did they go to ___? - Yes, they did. / No, they didn't.",
        usageVi: "Hỏi xác nhận các bạn đã đi tham quan địa danh nào đó phải không",
        question: "Did Mai and Nam go to Ba Na Hills last weekend?",
        answer: "Yes, they did.",
        exampleVi: "Mai và Nam đã đi Bà Nà Hills cuối tuần trước phải không? - Đúng vậy.",
        visualKey: "ba_na_hills",
      },
      {
        pattern: "What did they do there? - They ___.",
        usageVi: "Hỏi và kể lại các hoạt động các bạn đã làm trong chuyến đi của trường",
        question: "What did they do at Hoan Kiem Lake, Mr Long?",
        answer: "They walked around the lake and visited the old buildings.",
        exampleVi: "Các bạn ấy đã làm gì ở Hồ Hoàn Kiếm vậy thầy Long? - Các bạn đã đi dạo quanh hồ và tham quan các tòa nhà cổ.",
        visualKey: "hoan_kiem_lake",
      },
    ],
  },
  {
    id: "gs-g5-u11",
    bookId: "global-success",
    grade: 5,
    semester: 2,
    unitNumber: 11,
    title: "Unit 11: Family time",
    topicVi: "Chuyến du lịch cùng gia đình",
    phonicsFocus: ["ngữ điệu câu hỏi Yes/No lên giọng cuối câu"],
    vocabulary: [
      {
        word: "buy souvenirs",
        meaningVi: "mua quà lưu niệm",
        category: "actions",
        phonics: "/baɪ ˌsuːvəˈnɪəz/",
        visualKey: "buy_souvenirs",
        imagePrompt:
          "Cute flat vector primary textbook clipart of handicraft souvenirs, seashell keychains and postcards at a stall on a pure white background",
      },
      {
        word: "collect seashells",
        meaningVi: "nhặt vỏ sò",
        category: "actions",
        phonics: "/kəˈlekt ˈsiːʃelz/",
        visualKey: "collect_seashells",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful seashells and a starfish in a beach bucket on a pure white background",
      },
      {
        word: "eat seafood",
        meaningVi: "ăn hải sản",
        category: "food_drink",
        phonics: "/iːt ˈsiːfuːd/",
        visualKey: "eat_seafood",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a platter of cooked shrimp, crab and fish on a pure white background",
      },
      {
        word: "take a boat trip around the bay",
        meaningVi: "đi thuyền tham quan quanh vịnh",
        category: "actions",
        phonics: "/teɪk ə bəʊt trɪp əˈraʊnd ðə beɪ/",
        visualKey: "boat_trip_bay",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a tour boat cruising emerald bay waters with limestone islands on a pure white background",
      },
      {
        word: "walk on the beach",
        meaningVi: "đi dạo trên bãi biển",
        category: "actions",
        phonics: "/wɔːk ɒn ðə biːtʃ/",
        visualKey: "walk_on_beach",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy family walking barefoot along a sandy beach on a pure white background",
      },
      {
        word: "see some interesting places",
        meaningVi: "tham quan những danh lam thú vị",
        category: "actions",
        phonics: "/siː sʌm ˈɪntrəstɪŋ ˈpleɪsɪz/",
        visualKey: "sightseeing",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a family sightseeing scenic landmarks with a map and camera on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Did you ___? - Yes, I did. I ___ with my family.",
        usageVi: "Hỏi bạn đã trải nghiệm hoạt động gì cùng gia đình trong kỳ nghỉ",
        question: "Did you swim in Ha Long Bay, Mai?",
        answer: "Yes, I did. I swam in the sea with my family.",
        exampleVi: "Bạn có bơi ở Vịnh Hạ Long không Mai? - Có chứ. Mình đã bơi ở biển cùng với gia đình.",
        visualKey: "walk_on_beach",
      },
      {
        pattern: "What did your family do in ___? - We ___.",
        usageVi: "Hỏi cả gia đình đã làm những gì ở điểm du lịch",
        question: "What did your family do in Ha Long, Minh?",
        answer: "We took a boat trip around the bay and ate seafood.",
        exampleVi: "Gia đình bạn đã làm gì ở Hạ Long vậy Minh? - Gia đình mình đã đi thuyền quanh vịnh và ăn hải sản.",
        visualKey: "boat_trip_bay",
      },
    ],
  },
  {
    id: "gs-g5-u12",
    bookId: "global-success",
    grade: 5,
    semester: 2,
    unitNumber: 12,
    title: "Unit 12: Our Tet holiday",
    topicVi: "Ngày Tết cổ truyền của chúng mình",
    phonicsFocus: ["nhịp điệu câu (Sentence rhythm)"],
    vocabulary: [
      {
        word: "decorate the house",
        meaningVi: "trang trí nhà cửa",
        category: "festivals",
        phonics: "/ˈdekəreɪt ðə haʊs/",
        visualKey: "decorate_house_tet",
        imagePrompt:
          "Cute flat vector primary textbook clipart of Vietnamese children hanging red lanterns to decorate the house for Tet on a pure white background",
      },
      {
        word: "make banh chung",
        meaningVi: "gói bánh chưng",
        category: "festivals",
        phonics: "/meɪk bæn tʃʊŋ/",
        visualKey: "banh_chung",
        imagePrompt:
          "Cute flat vector primary textbook clipart of green square Vietnamese Tet banh chung wrapped in dong leaves and bamboo strings on a pure white background",
      },
      {
        word: "make spring rolls",
        meaningVi: "làm nem rán / chả giò",
        category: "food_drink",
        phonics: "/meɪk ˈsprɪŋ rəʊlz/",
        visualKey: "spring_rolls",
        imagePrompt:
          "Cute flat vector primary textbook clipart of crispy golden Vietnamese spring rolls on a festive plate on a pure white background",
      },
      {
        word: "buy a branch of peach blossoms",
        meaningVi: "mua một cành hoa đào",
        category: "festivals",
        phonics: "/baɪ ə brɑːntʃ əv piːtʃ ˈblɒsəmz/",
        visualKey: "peach_blossoms",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a blooming pink Vietnamese Tet peach blossom branch in a vase on a pure white background",
      },
      {
        word: "do the shopping",
        meaningVi: "đi mua sắm Tết",
        category: "daily_routines",
        phonics: "/duː ðə ˈʃɒpɪŋ/",
        visualKey: "tet_shopping",
        imagePrompt:
          "Cute flat vector primary textbook clipart of mother and child carrying festive gift bags from a Tet market on a pure white background",
      },
      {
        word: "fireworks show",
        meaningVi: "màn bắn pháo hoa",
        category: "festivals",
        phonics: "/ˈfaɪəwɜːks ʃəʊ/",
        visualKey: "fireworks_show",
        imagePrompt:
          "Cute flat vector primary textbook clipart of sparkling colorful New Year fireworks bursting in the sky on a pure white background",
      },
      {
        word: "flower festival",
        meaningVi: "lễ hội hoa xuân",
        category: "festivals",
        phonics: "/ˈflaʊə ˈfestɪvl/",
        visualKey: "flower_festival",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a vibrant Tet spring flower street display with apricot and peach flowers on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Will you ___ for Tet? - Yes, I will. / No, I won't. I'll ___.",
        usageVi: "Hỏi bạn sẽ làm việc gì để chuẩn bị đón Tết",
        question: "Will you decorate the house for Tet, Linh?",
        answer: "Yes, I will. And I'll buy a branch of peach blossoms.",
        exampleVi: "Bạn sẽ trang trí nhà cửa đón Tết chứ Linh? - Có chứ. Và mình sẽ mua một cành hoa đào nữa.",
        visualKey: "peach_blossoms",
      },
      {
        pattern: "Where will you go at Tet? - I'll go to ___.",
        usageVi: "Hỏi bạn sẽ đi đâu vào dịp Tết Nguyên đán",
        question: "Where will you go at Tet, Nam?",
        answer: "I'll go to my grandparents' house in the countryside.",
        exampleVi: "Bạn sẽ đi đâu vào dịp Tết vậy Nam? - Mình sẽ về thăm nhà ông bà ở quê.",
        visualKey: "banh_chung",
      },
    ],
  },
  {
    id: "gs-g5-u13",
    bookId: "global-success",
    grade: 5,
    semester: 2,
    unitNumber: 13,
    title: "Unit 13: Our special days",
    topicVi: "Những ngày lễ đặc biệt của chúng em",
    phonicsFocus: ["trọng âm câu (Sentence stress)"],
    vocabulary: [
      {
        word: "Children's Day",
        meaningVi: "Ngày Quốc tế Thiếu nhi (1/6)",
        category: "festivals",
        phonics: "/ˈtʃɪldrənz deɪ/",
        visualKey: "childrens_day",
        imagePrompt:
          "Cute flat vector primary textbook clipart of happy kids holding balloons under a June 1st Children's Day banner on a pure white background",
      },
      {
        word: "Teachers' Day",
        meaningVi: "Ngày Nhà giáo Việt Nam (20/11)",
        category: "festivals",
        phonics: "/ˈtiːtʃəz deɪ/",
        visualKey: "teachers_day",
        imagePrompt:
          "Cute flat vector primary textbook clipart of students presenting a flower bouquet to their teacher on Teachers' Day on a pure white background",
      },
      {
        word: "Mid-Autumn Festival",
        meaningVi: "Tết Trung thu",
        category: "festivals",
        phonics: "/ˌmɪd ˈɔːtəm ˈfestɪvl/",
        visualKey: "mid_autumn_festival",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a glowing star lantern and mooncakes for Mid-Autumn Festival on a pure white background",
      },
      {
        word: "burger",
        meaningVi: "bánh mì kẹp thịt bơ-gơ",
        category: "food_drink",
        phonics: "/ˈbɜːɡə/",
        visualKey: "burger",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a tasty sesame bun burger with lettuce and cheese on a pure white background",
      },
      {
        word: "milk tea",
        meaningVi: "trà sữa",
        category: "food_drink",
        phonics: "/ˈmɪlk tiː/",
        visualKey: "milk_tea",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cup of bubble milk tea with tapioca pearls and a wide straw on a pure white background",
      },
      {
        word: "apple juice",
        meaningVi: "nước ép táo",
        category: "food_drink",
        phonics: "/ˈæpl dʒuːs/",
        visualKey: "apple_juice",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a glass of golden apple juice next to a red apple on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What will you do on ___? - We'll ___.",
        usageVi: "Hỏi các bạn sẽ tổ chức hoạt động gì vào ngày lễ đặc biệt",
        question: "What will you do on Children's Day, Mai?",
        answer: "We'll sing, dance and have a party.",
        exampleVi: "Các bạn sẽ làm gì vào ngày Quốc tế Thiếu nhi vậy Mai? - Chúng mình sẽ ca hát, nhảy múa và mở tiệc liên hoan.",
        visualKey: "childrens_day",
      },
      {
        pattern: "What food / drinks will you have at the party? - We'll have ___.",
        usageVi: "Hỏi về các món ăn, thức uống sẽ có trong bữa tiệc",
        question: "What food and drinks will you have at the party, Bill?",
        answer: "We'll have pizza, burgers and apple juice.",
        exampleVi: "Các bạn sẽ có đồ ăn và thức uống gì ở bữa tiệc vậy Bill? - Chúng mình sẽ có pi-za, bánh bơ-gơ và nước ép táo.",
        visualKey: "burger",
      },
    ],
  },
  {
    id: "gs-g5-u14",
    bookId: "global-success",
    grade: 5,
    semester: 2,
    unitNumber: 14,
    title: "Unit 14: Staying healthy",
    topicVi: "Giữ gìn lối sống khỏe mạnh",
    phonicsFocus: ["trọng âm câu hỏi Wh-questions"],
    vocabulary: [
      {
        word: "do morning exercise",
        meaningVi: "tập thể dục buổi sáng",
        category: "health",
        phonics: "/duː ˈmɔːnɪŋ ˈeksəsaɪz/",
        visualKey: "morning_exercise",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy boy stretching arms doing morning exercises in sunshine on a pure white background",
      },
      {
        word: "eat healthy food",
        meaningVi: "ăn thực phẩm lành mạnh",
        category: "health",
        phonics: "/iːt ˈhelθi fuːd/",
        visualKey: "healthy_food",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a balanced meal plate with vegetables, fruit, fish and grains on a pure white background",
      },
      {
        word: "drink fresh juice",
        meaningVi: "uống nước trái cây tươi",
        category: "health",
        phonics: "/drɪŋk freʃ dʒuːs/",
        visualKey: "fresh_juice",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child drinking fresh orange and carrot juice on a pure white background",
      },
      {
        word: "play sports",
        meaningVi: "chơi thể thao",
        category: "hobbies_sports",
        phonics: "/pleɪ spɔːts/",
        visualKey: "play_sports",
        imagePrompt:
          "Cute flat vector primary textbook clipart of active kids playing football and badminton outdoors on a pure white background",
      },
      {
        word: "every day",
        meaningVi: "mỗi ngày / hằng ngày",
        category: "time_days",
        phonics: "/ˈevri deɪ/",
        visualKey: "every_day_calendar",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a 7-day weekly calendar with green checkmarks on every day on a pure white background",
      },
      {
        word: "twice a week",
        meaningVi: "hai lần một tuần",
        category: "time_days",
        phonics: "/twaɪs ə wiːk/",
        visualKey: "twice_a_week",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a 7-day calendar with two days highlighted with stars on a pure white background",
      },
      {
        word: "three times a week",
        meaningVi: "ba lần một tuần",
        category: "time_days",
        phonics: "/θriː taɪmz ə wiːk/",
        visualKey: "three_times_week",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a 7-day calendar with three days highlighted with stars on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "How does he / she stay healthy? - He / She ___.",
        usageVi: "Hỏi bí quyết giữ gìn sức khỏe của một người bạn",
        question: "How does your brother stay healthy, Lucy?",
        answer: "He does morning exercise every day and eats healthy food.",
        exampleVi: "Anh trai của bạn giữ gìn sức khỏe bằng cách nào vậy Lucy? - Anh ấy tập thể dục buổi sáng mỗi ngày và ăn thực phẩm lành mạnh.",
        visualKey: "morning_exercise",
      },
      {
        pattern: "How often does he / she ___? - ___.",
        usageVi: "Hỏi mức độ thường xuyên tập thể thao hoặc rèn luyện sức khỏe",
        question: "How often does Nam play badminton, Minh?",
        answer: "Three times a week.",
        exampleVi: "Nam chơi cầu lông bao lâu một lần vậy Minh? - Ba lần một tuần.",
        visualKey: "three_times_week",
      },
    ],
  },
  {
    id: "gs-g5-u15",
    bookId: "global-success",
    grade: 5,
    semester: 2,
    unitNumber: 15,
    title: "Unit 15: Our health",
    topicVi: "Chăm sóc sức khỏe của chúng ta",
    phonicsFocus: ["ngữ điệu câu khuyên nhủ (Advice intonation)"],
    vocabulary: [
      {
        word: "headache",
        meaningVi: "đau đầu",
        category: "health",
        phonics: "/ˈhedeɪk/",
        visualKey: "headache",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a boy holding his forehead with a gentle headache icon on a pure white background",
      },
      {
        word: "toothache",
        meaningVi: "đau răng",
        category: "health",
        phonics: "/ˈtuːθeɪk/",
        visualKey: "toothache",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child holding a swollen cheek with a tooth icon on a pure white background",
      },
      {
        word: "sore throat",
        meaningVi: "đau họng",
        category: "health",
        phonics: "/ˌsɔː ˈθrəʊt/",
        visualKey: "sore_throat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a girl wearing a scarf touching her throat gently on a pure white background",
      },
      {
        word: "stomach ache",
        meaningVi: "đau bụng",
        category: "health",
        phonics: "/ˈstʌmək eɪk/",
        visualKey: "stomach_ache",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a boy holding his tummy with a stomach ache swirl icon on a pure white background",
      },
      {
        word: "go to the dentist",
        meaningVi: "đi khám nha sĩ",
        category: "health",
        phonics: "/ɡəʊ tə ðə ˈdentɪst/",
        visualKey: "go_to_dentist",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly dentist with a smiling tooth mascot sign on a pure white background",
      },
      {
        word: "have a rest",
        meaningVi: "nghỉ ngơi",
        category: "health",
        phonics: "/hæv ə rest/",
        visualKey: "have_a_rest",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child resting comfortably in bed under a warm blanket on a pure white background",
      },
      {
        word: "drink warm water",
        meaningVi: "uống nước ấm",
        category: "health",
        phonics: "/drɪŋk wɔːm ˈwɔːtə/",
        visualKey: "drink_warm_water",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a mug of warm water with gentle steam curls on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What's the matter? - I have a ___.",
        usageVi: "Hỏi thăm khi thấy bạn không khỏe và nói triệu chứng bệnh",
        question: "What's the matter, Ben?",
        answer: "I have a toothache.",
        exampleVi: "Bạn có chuyện gì thế Ben? - Mình bị đau răng.",
        visualKey: "toothache",
      },
      {
        pattern: "You should ___. - Thanks for your advice.",
        usageVi: "Đưa ra lời khuyên chăm sóc sức khỏe và cảm ơn",
        question: "I have a sore throat, Ms Hoa.",
        answer: "You should drink warm water and have a rest.",
        exampleVi: "Em bị đau họng, thưa cô Hoa. - Em nên uống nước ấm và nghỉ ngơi nhé.",
        visualKey: "drink_warm_water",
      },
    ],
  },
  {
    id: "gs-g5-u16",
    bookId: "global-success",
    grade: 5,
    semester: 2,
    unitNumber: 16,
    title: "Unit 16: Seasons and the weather",
    topicVi: "Bốn mùa, thời tiết và trang phục",
    phonicsFocus: ["ngữ điệu liệt kê và câu hỏi thời tiết"],
    vocabulary: [
      {
        word: "spring",
        meaningVi: "mùa xuân",
        category: "weather",
        phonics: "/sprɪŋ/",
        visualKey: "season_spring",
        imagePrompt:
          "Cute flat vector primary textbook clipart of blooming pink spring blossoms and butterflies on a pure white background",
      },
      {
        word: "summer",
        meaningVi: "mùa hè",
        category: "weather",
        phonics: "/ˈsʌmə/",
        visualKey: "season_summer",
        imagePrompt:
          "Cute flat vector primary textbook clipart of bright summer sun, palm tree and beach ball on a pure white background",
      },
      {
        word: "autumn",
        meaningVi: "mùa thu",
        category: "weather",
        phonics: "/ˈɔːtəm/",
        visualKey: "season_autumn",
        imagePrompt:
          "Cute flat vector primary textbook clipart of golden and orange autumn maple leaves falling gently on a pure white background",
      },
      {
        word: "winter",
        meaningVi: "mùa đông",
        category: "weather",
        phonics: "/ˈwɪntə/",
        visualKey: "season_winter",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute snowman with scarf and snowflakes on a pure white background",
      },
      {
        word: "jumper",
        meaningVi: "áo len chui đầu",
        category: "clothes",
        phonics: "/ˈdʒʌmpə/",
        visualKey: "jumper_sweater",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cozy knitted wool jumper sweater on a pure white background",
      },
      {
        word: "trousers",
        meaningVi: "quần dài",
        category: "clothes",
        phonics: "/ˈtraʊzəz/",
        visualKey: "trousers",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a neat pair of long casual trousers on a pure white background",
      },
      {
        word: "blouse",
        meaningVi: "áo kiểu nữ",
        category: "clothes",
        phonics: "/blaʊz/",
        visualKey: "blouse",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pretty pastel collared blouse with buttons on a pure white background",
      },
      {
        word: "jeans",
        meaningVi: "quần bò / quần jean",
        category: "clothes",
        phonics: "/dʒiːnz/",
        visualKey: "jeans",
        imagePrompt:
          "Cute flat vector primary textbook clipart of blue denim jeans with pockets on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "How's the weather in ___ in ___? - It's ___.",
        usageVi: "Hỏi thời tiết đặc trưng của một địa phương theo từng mùa",
        question: "How's the weather in Ha Noi in winter, Mai?",
        answer: "It's cold and dry.",
        exampleVi: "Thời tiết ở Hà Nội vào mùa đông như thế nào vậy Mai? - Trời lạnh và khô.",
        visualKey: "season_winter",
      },
      {
        pattern: "What do you usually wear in ___? - I wear ___.",
        usageVi: "Hỏi và trả lời trang phục thường mặc vào mỗi mùa",
        question: "What do you usually wear in winter, Nam?",
        answer: "I wear a jumper and jeans.",
        exampleVi: "Bạn thường mặc gì vào mùa đông vậy Nam? - Mình mặc áo len và quần bò.",
        visualKey: "jumper_sweater",
      },
    ],
  },
  {
    id: "gs-g5-u17",
    bookId: "global-success",
    grade: 5,
    semester: 2,
    unitNumber: 17,
    title: "Unit 17: Stories for children",
    topicVi: "Những câu chuyện cổ tích và ngụ ngôn",
    phonicsFocus: ["ngữ điệu kể chuyện (Storytelling intonation)"],
    vocabulary: [
      {
        word: "hare",
        meaningVi: "thỏ rừng",
        category: "animals",
        phonics: "/heə/",
        visualKey: "story_hare",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a speedy storybook brown hare wearing a sporty headband on a pure white background",
      },
      {
        word: "tortoise",
        meaningVi: "rùa cạn",
        category: "animals",
        phonics: "/ˈtɔːtəs/",
        visualKey: "story_tortoise",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a determined smiling tortoise walking steadily toward a finish flag on a pure white background",
      },
      {
        word: "ant",
        meaningVi: "con kiến",
        category: "animals",
        phonics: "/ænt/",
        visualKey: "story_ant",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a hardworking cartoon ant carrying grain on a pure white background",
      },
      {
        word: "grasshopper",
        meaningVi: "châu chấu",
        category: "animals",
        phonics: "/ˈɡrɑːshɒpə/",
        visualKey: "story_grasshopper",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a green cartoon grasshopper playing a tiny violin on a pure white background",
      },
      {
        word: "crow",
        meaningVi: "con quạ",
        category: "animals",
        phonics: "/krəʊ/",
        visualKey: "story_crow",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a black fable crow perched on a branch with a piece of cheese on a pure white background",
      },
      {
        word: "work hard",
        meaningVi: "làm việc chăm chỉ",
        category: "actions",
        phonics: "/wɜːk hɑːd/",
        visualKey: "work_hard",
        imagePrompt:
          "Cute flat vector primary textbook clipart of busy little ants storing food together industriously on a pure white background",
      },
      {
        word: "sing beautifully",
        meaningVi: "hát rất hay",
        category: "actions",
        phonics: "/sɪŋ ˈbjuːtɪfli/",
        visualKey: "sing_beautifully",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a storybook princess singing with birds and musical notes on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Who are the main characters in the story? - They're ___.",
        usageVi: "Hỏi và trả lời các nhân vật chính trong câu chuyện thiếu nhi",
        question: "Who are the main characters in the story, Linh?",
        answer: "They're the fox and the crow.",
        exampleVi: "Ai là những nhân vật chính trong câu chuyện vậy Linh? - Đó là cáo và quạ.",
        visualKey: "story_crow",
      },
      {
        pattern: "How did he / she ___? - He / She ___.",
        usageVi: "Hỏi nhân vật trong truyện đã thực hiện hành động như thế nào",
        question: "How did the ant work in the story, Minh?",
        answer: "He worked very hard.",
        exampleVi: "Chú kiến trong truyện đã làm việc như thế nào vậy Minh? - Chú ấy đã làm việc rất chăm chỉ.",
        visualKey: "story_ant",
      },
    ],
  },
  {
    id: "gs-g5-u18",
    bookId: "global-success",
    grade: 5,
    semester: 2,
    unitNumber: 18,
    title: "Unit 18: Means of transport",
    topicVi: "Phương tiện giao thông và địa danh du lịch",
    phonicsFocus: ["trọng âm câu chỉ phương tiện đi lại"],
    vocabulary: [
      {
        word: "Ha Noi Opera House",
        meaningVi: "Nhà hát Lớn Hà Nội",
        category: "places",
        phonics: "/hɑː nɔɪ ˈɒprə haʊs/",
        visualKey: "hanoi_opera_house",
        imagePrompt:
          "Cute flat vector primary textbook clipart of the yellow neoclassical Ha Noi Opera House building on a pure white background",
      },
      {
        word: "Dragon Bridge",
        meaningVi: "Cầu Rồng (Đà Nẵng)",
        category: "places",
        phonics: "/ˈdræɡən brɪdʒ/",
        visualKey: "dragon_bridge",
        imagePrompt:
          "Cute flat vector primary textbook clipart of the golden Dragon Bridge spanning blue river in Da Nang on a pure white background",
      },
      {
        word: "Ngo Mon Square",
        meaningVi: "Quảng trường Ngọ Môn (Huế)",
        category: "places",
        phonics: "/ŋəʊ mɒn skweə/",
        visualKey: "ngo_mon_square",
        imagePrompt:
          "Cute flat vector primary textbook clipart of historic Ngo Mon Imperial Gate in Hue on a pure white background",
      },
      {
        word: "on foot",
        meaningVi: "đi bộ",
        category: "transport",
        phonics: "/ɒn fʊt/",
        visualKey: "on_foot",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two tourists walking happily with backpacks on a pure white background",
      },
      {
        word: "by bicycle",
        meaningVi: "bằng xe đạp",
        category: "transport",
        phonics: "/baɪ ˈbaɪsɪkl/",
        visualKey: "by_bicycle",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pastel touring bicycle with a basket on a pure white background",
      },
      {
        word: "by bus",
        meaningVi: "bằng xe buýt",
        category: "transport",
        phonics: "/baɪ bʌs/",
        visualKey: "bus",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a modern city passenger bus on a pure white background",
      },
      {
        word: "by taxi",
        meaningVi: "bằng xe tắc-xi",
        category: "transport",
        phonics: "/baɪ ˈtæksi/",
        visualKey: "taxi",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright yellow taxi cab with a TAXI roof sign on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Where do you want to visit? - I want to visit ___.",
        usageVi: "Hỏi bạn muốn ghé thăm danh thắng nào",
        question: "Where do you want to visit, Lucy?",
        answer: "I want to visit Ha Noi Opera House.",
        exampleVi: "Bạn muốn ghé thăm nơi nào vậy Lucy? - Mình muốn tham quan Nhà hát Lớn Hà Nội.",
        visualKey: "hanoi_opera_house",
      },
      {
        pattern: "How can I get to ___? - You can get there ___.",
        usageVi: "Hỏi và trả lời cách di chuyển đến địa điểm đó bằng phương tiện gì",
        question: "How can I get to Dragon Bridge, Nam?",
        answer: "You can get there by bus or by taxi.",
        exampleVi: "Làm thế nào để mình đi tới Cầu Rồng vậy Nam? - Bạn có thể đến đó bằng xe buýt hoặc bằng xe tắc-xi.",
        visualKey: "dragon_bridge",
      },
    ],
  },
  {
    id: "gs-g5-u19",
    bookId: "global-success",
    grade: 5,
    semester: 2,
    unitNumber: 19,
    title: "Unit 19: Places of interest",
    topicVi: "Cảm nhận về danh lam thắng cảnh và khoảng cách",
    phonicsFocus: ["trọng âm từ 3 âm tiết: fan'tastic", "ex'citing"],
    vocabulary: [
      {
        word: "Hoi An Old Town",
        meaningVi: "Phố cổ Hội An",
        category: "places",
        phonics: "/hɔɪ æn əʊld taʊn/",
        visualKey: "hoi_an_old_town",
        imagePrompt:
          "Cute flat vector primary textbook clipart of yellow heritage houses and glowing colorful lanterns in Hoi An Old Town on a pure white background",
      },
      {
        word: "Ban Gioc Waterfall",
        meaningVi: "Thác Bản Giốc",
        category: "nature",
        phonics: "/bɑːn dʒɒk ˈwɔːtəfɔːl/",
        visualKey: "ban_gioc_waterfall",
        imagePrompt:
          "Cute flat vector primary textbook clipart of cascading white Ban Gioc Waterfall amidst lush green mountains on a pure white background",
      },
      {
        word: "peaceful",
        meaningVi: "yên bình / thanh bình",
        category: "adjectives",
        phonics: "/ˈpiːsfl/",
        visualKey: "peaceful_view",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a serene lotus pond and ancient roof at sunset on a pure white background",
      },
      {
        word: "fantastic",
        meaningVi: "tuyệt vời / kỳ diệu",
        category: "adjectives",
        phonics: "/fænˈtæstɪk/",
        visualKey: "fantastic_stars",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy tourist giving two thumbs up with sparkling stars on a pure white background",
      },
      {
        word: "exciting",
        meaningVi: "sôi động / hào hứng",
        category: "adjectives",
        phonics: "/ɪkˈsaɪtɪŋ/",
        visualKey: "exciting_city",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an exciting modern skyline with festive lights on a pure white background",
      },
      {
        word: "one hundred",
        meaningVi: "một trăm (100)",
        category: "numbers",
        phonics: "/wʌn ˈhʌndrəd/",
        visualKey: "number_100_km",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a green highway distance sign showing 100 km on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What do you think of ___? - I think it's ___.",
        usageVi: "Hỏi và nêu cảm nghĩ, đánh giá về một danh lam thắng cảnh",
        question: "What do you think of Hoi An Old Town, Mary?",
        answer: "I think it's peaceful and beautiful.",
        exampleVi: "Bạn nghĩ sao về Phố cổ Hội An vậy Mary? - Mình nghĩ nơi đó rất thanh bình và xinh đẹp.",
        visualKey: "hoi_an_old_town",
      },
      {
        pattern: "How far is it from ___ to ___? - It's about ___ kilometres.",
        usageVi: "Hỏi và trả lời khoảng cách bao xa giữa hai địa điểm",
        question: "How far is it from Da Nang to Hoi An, Minh?",
        answer: "It's about twenty-nine kilometres.",
        exampleVi: "Từ Đà Nẵng tới Hội An bao xa vậy Minh? - Khoảng hai mươi chín ki-lô-mét.",
        visualKey: "number_100_km",
      },
    ],
  },
  {
    id: "gs-g5-u20",
    bookId: "global-success",
    grade: 5,
    semester: 2,
    unitNumber: 20,
    title: "Unit 20: Our summer holidays",
    topicVi: "Dự định mùa hè sắp tới của chúng em",
    phonicsFocus: ["ngữ điệu câu dự định tương lai (going to)"],
    vocabulary: [
      {
        word: "Phu Quoc Island",
        meaningVi: "Đảo Phú Quốc",
        category: "places",
        phonics: "/fuː kwɒk ˈaɪlənd/",
        visualKey: "phu_quoc_island",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a tropical palm island surrounded by turquoise sea in Phu Quoc on a pure white background",
      },
      {
        word: "Phong Nha Cave",
        meaningVi: "Động Phong Nha",
        category: "nature",
        phonics: "/fɒŋ njɑː keɪv/",
        visualKey: "phong_nha_cave",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a boat entering glowing Phong Nha limestone cave with stalactites on a pure white background",
      },
      {
        word: "Huong River",
        meaningVi: "Sông Hương",
        category: "nature",
        phonics: "/hʊəŋ ˈrɪvə/",
        visualKey: "huong_river",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a traditional boat floating gently on Huong River in Hue on a pure white background",
      },
      {
        word: "go camping",
        meaningVi: "đi cắm trại",
        category: "hobbies_sports",
        phonics: "/ɡəʊ ˈkæmpɪŋ/",
        visualKey: "go_camping",
        imagePrompt:
          "Cute flat vector primary textbook clipart of happy kids with backpacks camping by a tent in nature on a pure white background",
      },
      {
        word: "join a music club",
        meaningVi: "tham gia câu lạc bộ âm nhạc",
        category: "hobbies_sports",
        phonics: "/dʒɔɪn ə ˈmjuːzɪk klʌb/",
        visualKey: "music_club",
        imagePrompt:
          "Cute flat vector primary textbook clipart of children playing guitar, keyboard and singing in a music club on a pure white background",
      },
      {
        word: "practise swimming",
        meaningVi: "luyện tập bơi lội",
        category: "hobbies_sports",
        phonics: "/ˈpræktɪs ˈswɪmɪŋ/",
        visualKey: "swimming",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a student practising swimming strokes in a clear pool on a pure white background",
      },
      {
        word: "visit an eco-farm",
        meaningVi: "tham quan nông trại sinh thái",
        category: "actions",
        phonics: "/ˈvɪzɪt ən ˈiːkəʊ fɑːm/",
        visualKey: "eco_farm",
        imagePrompt:
          "Cute flat vector primary textbook clipart of children picking fresh organic vegetables at a sunny eco-farm on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Where are you going to visit this summer? - I'm going to visit ___.",
        usageVi: "Hỏi và trả lời dự định sẽ đi tham quan nơi nào vào mùa hè này",
        question: "Where are you going to visit this summer, Mai?",
        answer: "I'm going to visit Phu Quoc Island.",
        exampleVi: "Mùa hè này bạn dự định sẽ đi thăm nơi nào vậy Mai? - Mình dự định sẽ đi thăm Đảo Phú Quốc.",
        visualKey: "phu_quoc_island",
      },
      {
        pattern: "What are you going to do this summer? - I'm going to ___.",
        usageVi: "Hỏi và trả lời kế hoạch hoạt động cho kỳ nghỉ hè sắp tới",
        question: "What are you going to do this summer, Ben?",
        answer: "I'm going to join a music club and practise swimming.",
        exampleVi: "Mùa hè này bạn dự định làm gì vậy Ben? - Mình dự định tham gia câu lạc bộ âm nhạc và luyện tập bơi lội.",
        visualKey: "music_club",
      },
    ],
  },
];
