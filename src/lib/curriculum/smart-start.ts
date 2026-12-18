import type { BookSeriesMeta, CurriculumUnit } from "../../types/exam";

export const SMART_START_META: BookSeriesMeta = {
  id: "smart-start",
  name: "Tiếng Anh i-Learn Smart Start",
  shortName: "i-Learn Smart Start",
  publisher: "NXB ĐH Sư phạm TP.HCM × Đại Trường Phát",
  regionNote: "Phổ biến số 1 tại TP.HCM & các tỉnh phía Nam (chuẩn Cambridge YLE)",
  characters: [
    {
      name: "Tom",
      gender: "boy",
      visualDesc:
        "Cheerful primary school boy with short brown hair, wearing a red-and-white T-shirt and blue shorts, Alfie's best friend",
    },
    {
      name: "Alfie",
      gender: "boy",
      visualDesc:
        "Cute friendly little blue alien boy from planet Alpha with two small round antennae and a bright yellow star shirt",
    },
    {
      name: "Lucy",
      gender: "girl",
      visualDesc:
        "Tom's lively younger sister with golden-brown pigtails, wearing a pink top and denim skirt",
    },
    {
      name: "Ben",
      gender: "boy",
      visualDesc:
        "Friendly boy with curly brown hair and a green striped polo shirt, Tom's brother and playmate",
    },
    {
      name: "Mai",
      gender: "girl",
      visualDesc:
        "Bright Vietnamese primary school girl with a neat black ponytail, wearing a yellow blouse and blue skirt",
    },
    {
      name: "Nick",
      gender: "boy",
      visualDesc:
        "Sporty primary school boy with spiky light-brown hair, wearing an orange jersey and sneakers",
    },
    {
      name: "Jill",
      gender: "girl",
      visualDesc:
        "Smiling schoolgirl with braided auburn hair and freckles, wearing a purple cardigan and white collar shirt",
    },
    {
      name: "Mr Brown",
      gender: "adult_male",
      visualDesc:
        "Kind father and teacher figure with short brown hair, round glasses, wearing a light blue collared shirt",
    },
  ],
};

export const SMART_START_UNITS: CurriculumUnit[] = [
  // ============================================================================
  // GRADE 1 — SEMESTER 1 (Units 1–5) & SEMESTER 2 (Units 6–10)
  // ============================================================================
  {
    id: "ss-g1-u1",
    bookId: "smart-start",
    grade: 1,
    semester: 1,
    unitNumber: 1,
    title: "Unit 1: Family",
    topicVi: "Gia đình và lời chào hỏi",
    phonicsFocus: ["/æ/ - a (ant)", "/b/ - b (boy)"],
    vocabulary: [
      {
        word: "father",
        meaningVi: "bố, ba",
        category: "family",
        phonics: "/ˈfɑːðər/",
        visualKey: "family_father",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling father waving hand, isolated on a pure white background",
      },
      {
        word: "mother",
        meaningVi: "mẹ, má",
        category: "family",
        phonics: "/ˈmʌðər/",
        visualKey: "family_mother",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a gentle smiling mother in a pastel dress, isolated on a pure white background",
      },
      {
        word: "brother",
        meaningVi: "anh trai, em trai",
        category: "family",
        phonics: "/ˈbrʌðər/",
        visualKey: "family_brother",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful young brother in a red T-shirt waving, isolated on a pure white background",
      },
      {
        word: "sister",
        meaningVi: "chị gái, em gái",
        category: "family",
        phonics: "/ˈsɪstər/",
        visualKey: "family_sister",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy little sister with pigtails in a pink top, isolated on a pure white background",
      },
      {
        word: "baby",
        meaningVi: "em bé",
        category: "family",
        phonics: "/ˈbeɪbi/",
        visualKey: "family_baby",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling chubby baby sitting in a yellow onesie, isolated on a pure white background",
      },
      {
        word: "ant",
        meaningVi: "con kiến",
        category: "animals",
        phonics: "/ænt/",
        visualKey: "animal_ant",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly small red cartoon ant smiling, isolated on a pure white background",
      },
      {
        word: "boy",
        meaningVi: "cậu bé",
        category: "greetings",
        phonics: "/bɔɪ/",
        visualKey: "person_boy",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy primary school boy waving hello, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "This is my (mother).",
        usageVi: "Giới thiệu các thành viên trong gia đình",
        question: "Who is this, Tom?",
        answer: "This is my mother.",
        exampleVi: "Đây là ai vậy Tom? - Đây là mẹ của mình.",
        visualKey: "family_mother",
      },
      {
        pattern: "Hello, (Lucy)! / Nice to meet you.",
        usageVi: "Chào hỏi và làm quen lịch sự",
        question: "Hello, I'm Mai. Nice to meet you!",
        answer: "Hello, Mai! I'm Lucy. Nice to meet you, too.",
        exampleVi: "Xin chào, mình là Mai. Rất vui được gặp bạn! - Chào Mai! Mình là Lucy. Mình cũng rất vui được gặp bạn.",
        visualKey: "person_boy",
      },
    ],
  },
  {
    id: "ss-g1-u2",
    bookId: "smart-start",
    grade: 1,
    semester: 1,
    unitNumber: 2,
    title: "Unit 2: School",
    topicVi: "Đồ dùng học tập và khẩu lệnh lớp học",
    phonicsFocus: ["/k/ - c (cap)", "/d/ - d (door)"],
    vocabulary: [
      {
        word: "pencil",
        meaningVi: "bút chì",
        category: "school_things",
        phonics: "/ˈpensl/",
        visualKey: "school_pencil",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright yellow wooden pencil with a pink eraser tip, isolated on a pure white background",
      },
      {
        word: "book",
        meaningVi: "quyển sách",
        category: "school_things",
        phonics: "/bʊk/",
        visualKey: "school_book",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful closed textbook with a star on the cover, isolated on a pure white background",
      },
      {
        word: "bag",
        meaningVi: "cặp sách, ba lô",
        category: "school_things",
        phonics: "/bæɡ/",
        visualKey: "school_bag",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a blue and yellow primary school backpack, isolated on a pure white background",
      },
      {
        word: "eraser",
        meaningVi: "cục tẩy, cục gôm",
        category: "school_things",
        phonics: "/ɪˈreɪzər/",
        visualKey: "school_eraser",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pink and blue rectangular rubber eraser, isolated on a pure white background",
      },
      {
        word: "pen",
        meaningVi: "bút mực",
        category: "school_things",
        phonics: "/pen/",
        visualKey: "school_pen",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a shiny blue ballpoint pen for kids, isolated on a pure white background",
      },
      {
        word: "door",
        meaningVi: "cánh cửa",
        category: "rooms_house",
        phonics: "/dɔːr/",
        visualKey: "school_door",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a wooden classroom door with a small glass window, isolated on a pure white background",
      },
      {
        word: "cap",
        meaningVi: "mũ lưỡi trai",
        category: "clothes",
        phonics: "/kæp/",
        visualKey: "clothes_cap",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright red baseball cap, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "It's a (pencil).",
        usageVi: "Nhận biết và gọi tên đồ dùng học tập",
        question: "What's this, Ben?",
        answer: "It's a pencil.",
        exampleVi: "Đây là cái gì vậy Ben? - Đó là một cây bút chì.",
        visualKey: "school_pencil",
      },
      {
        pattern: "Open your book! / Close your book!",
        usageVi: "Nghe và thực hiện khẩu lệnh trong lớp học",
        question: "Class, open your book, please!",
        answer: "Yes, Mr Brown!",
        exampleVi: "Cả lớp, hãy mở sách ra nhé! - Vâng ạ, thầy Brown!",
        visualKey: "school_book",
      },
    ],
  },
  {
    id: "ss-g1-u3",
    bookId: "smart-start",
    grade: 1,
    semester: 1,
    unitNumber: 3,
    title: "Unit 3: Colors",
    topicVi: "Màu sắc quanh em",
    phonicsFocus: ["/e/ - e (elephant)", "/f/ - f (food)"],
    vocabulary: [
      {
        word: "red",
        meaningVi: "màu đỏ",
        category: "colours",
        phonics: "/red/",
        visualKey: "color_red",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a glossy bright red paint splash, isolated on a pure white background",
      },
      {
        word: "yellow",
        meaningVi: "màu vàng",
        category: "colours",
        phonics: "/ˈjeloʊ/",
        visualKey: "color_yellow",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright sunny yellow paint splash, isolated on a pure white background",
      },
      {
        word: "blue",
        meaningVi: "màu xanh dương",
        category: "colours",
        phonics: "/bluː/",
        visualKey: "color_blue",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sky blue paint splash, isolated on a pure white background",
      },
      {
        word: "green",
        meaningVi: "màu xanh lá cây",
        category: "colours",
        phonics: "/ɡriːn/",
        visualKey: "color_green",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a fresh leaf-green paint splash, isolated on a pure white background",
      },
      {
        word: "pink",
        meaningVi: "màu hồng",
        category: "colours",
        phonics: "/pɪŋk/",
        visualKey: "color_pink",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pastel pink paint splash, isolated on a pure white background",
      },
      {
        word: "white",
        meaningVi: "màu trắng",
        category: "colours",
        phonics: "/waɪt/",
        visualKey: "color_white",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a white paint tube squeezing clean white paint with soft gray outline, isolated on a pure white background",
      },
      {
        word: "flower",
        meaningVi: "bông hoa",
        category: "nature",
        phonics: "/ˈflaʊər/",
        visualKey: "nature_flower",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a blooming pink flower with green leaves, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What color is it? - It's (red).",
        usageVi: "Hỏi và trả lời về màu sắc của đồ vật",
        question: "What color is your bag, Lucy?",
        answer: "It's pink.",
        exampleVi: "Cặp sách của bạn màu gì vậy Lucy? - Nó màu hồng.",
        visualKey: "color_pink",
      },
      {
        pattern: "It's a (pink) flower.",
        usageVi: "Miêu tả đồ vật kèm màu sắc",
        question: "Look, Mai! What's this?",
        answer: "It's a yellow flower.",
        exampleVi: "Nhìn kìa Mai! Đây là gì vậy? - Đó là một bông hoa màu vàng.",
        visualKey: "nature_flower",
      },
    ],
  },
  {
    id: "ss-g1-u4",
    bookId: "smart-start",
    grade: 1,
    semester: 1,
    unitNumber: 4,
    title: "Unit 4: My Body",
    topicVi: "Các bộ phận trên cơ thể",
    phonicsFocus: ["/ɡ/ - g (girl)", "/h/ - h (hop)", "/ɪ/ - i (insect)"],
    vocabulary: [
      {
        word: "head",
        meaningVi: "cái đầu",
        category: "body_parts",
        phonics: "/hed/",
        visualKey: "body_head",
        imagePrompt:
          "Cute flat vector primary textbook clipart pointing to a smiling child's head, isolated on a pure white background",
      },
      {
        word: "leg",
        meaningVi: "cẳng chân",
        category: "body_parts",
        phonics: "/leɡ/",
        visualKey: "body_leg",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child's leg wearing a sneaker, isolated on a pure white background",
      },
      {
        word: "arm",
        meaningVi: "cánh tay",
        category: "body_parts",
        phonics: "/ɑːrm/",
        visualKey: "body_arm",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child's raised arm, isolated on a pure white background",
      },
      {
        word: "hand",
        meaningVi: "bàn tay",
        category: "body_parts",
        phonics: "/hænd/",
        visualKey: "body_hand",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an open child's hand showing five fingers, isolated on a pure white background",
      },
      {
        word: "foot",
        meaningVi: "bàn chân",
        category: "body_parts",
        phonics: "/fʊt/",
        visualKey: "body_foot",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute bare cartoon foot, isolated on a pure white background",
      },
      {
        word: "eye",
        meaningVi: "con mắt",
        category: "body_parts",
        phonics: "/aɪ/",
        visualKey: "body_eye",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright friendly cartoon eye with eyelashes, isolated on a pure white background",
      },
      {
        word: "nose",
        meaningVi: "cái mũi",
        category: "body_parts",
        phonics: "/noʊz/",
        visualKey: "body_nose",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute small child's nose diagram, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Touch your (head)!",
        usageVi: "Yêu cầu chạm vào một bộ phận cơ thể",
        question: "Ben, touch your nose!",
        answer: "OK! This is my nose.",
        exampleVi: "Ben ơi, hãy chạm vào mũi của bạn đi! - Được thôi! Đây là mũi của mình.",
        visualKey: "body_nose",
      },
      {
        pattern: "Clap your hands! / Point to your (arm)!",
        usageVi: "Thực hiện trò chơi vận động cơ thể",
        question: "Lucy, clap your hands!",
        answer: "Look, Tom! I can clap my hands.",
        exampleVi: "Lucy ơi, hãy vỗ tay nào! - Nhìn kìa Tom! Mình có thể vỗ tay.",
        visualKey: "body_hand",
      },
    ],
  },
  {
    id: "ss-g1-u5",
    bookId: "smart-start",
    grade: 1,
    semester: 1,
    unitNumber: 5,
    title: "Unit 5: Animals",
    topicVi: "Thú cưng và động vật quen thuộc",
    phonicsFocus: ["/dʒ/ - j (juice)", "/k/ - k (kite)", "/l/ - l (love)"],
    vocabulary: [
      {
        word: "cat",
        meaningVi: "con mèo",
        category: "animals",
        phonics: "/kæt/",
        visualKey: "animal_cat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an orange tabby kitten sitting happily, isolated on a pure white background",
      },
      {
        word: "dog",
        meaningVi: "con chó",
        category: "animals",
        phonics: "/dɔːɡ/",
        visualKey: "animal_dog",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly golden puppy wagging its tail, isolated on a pure white background",
      },
      {
        word: "bird",
        meaningVi: "con chim",
        category: "animals",
        phonics: "/bɜːrd/",
        visualKey: "animal_bird",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a small blue songbird chirping, isolated on a pure white background",
      },
      {
        word: "monkey",
        meaningVi: "con khỉ",
        category: "animals",
        phonics: "/ˈmʌŋki/",
        visualKey: "animal_monkey",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a playful brown monkey holding a banana, isolated on a pure white background",
      },
      {
        word: "bear",
        meaningVi: "con gấu",
        category: "animals",
        phonics: "/ber/",
        visualKey: "animal_bear",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a chubby brown bear cub smiling, isolated on a pure white background",
      },
      {
        word: "mouse",
        meaningVi: "con chuột",
        category: "animals",
        phonics: "/maʊs/",
        visualKey: "animal_mouse",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a tiny gray mouse with big pink ears, isolated on a pure white background",
      },
      {
        word: "snake",
        meaningVi: "con rắn",
        category: "animals",
        phonics: "/sneɪk/",
        visualKey: "animal_snake",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly green cartoon snake coiled up smiling, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "I like (cats).",
        usageVi: "Nói về con vật mà em yêu thích",
        question: "What animals do you like, Mai?",
        answer: "I like cats and birds.",
        exampleVi: "Bạn thích con vật nào vậy Mai? - Mình thích mèo và chim.",
        visualKey: "animal_cat",
      },
      {
        pattern: "What's that? - It's a (monkey).",
        usageVi: "Hỏi và trả lời về con vật ở xa",
        question: "Look, Nick! What's that?",
        answer: "It's a monkey.",
        exampleVi: "Nhìn kìa Nick! Kia là con gì vậy? - Đó là một con khỉ.",
        visualKey: "animal_monkey",
      },
    ],
  },
  {
    id: "ss-g1-u6",
    bookId: "smart-start",
    grade: 1,
    semester: 2,
    unitNumber: 6,
    title: "Unit 6: Activities",
    topicVi: "Các hoạt động vận động hằng ngày",
    phonicsFocus: ["/m/ - m (mouse)", "/n/ - n (nose)"],
    vocabulary: [
      {
        word: "swim",
        meaningVi: "bơi lội",
        category: "actions",
        phonics: "/swɪm/",
        visualKey: "action_swim",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a kid wearing goggles swimming in blue water splashes, isolated on a pure white background",
      },
      {
        word: "sing",
        meaningVi: "ca hát",
        category: "actions",
        phonics: "/sɪŋ/",
        visualKey: "action_sing",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy girl singing into a microphone with musical notes, isolated on a pure white background",
      },
      {
        word: "run",
        meaningVi: "chạy",
        category: "actions",
        phonics: "/rʌn/",
        visualKey: "action_run",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an energetic boy in sneakers running fast, isolated on a pure white background",
      },
      {
        word: "hop",
        meaningVi: "nhảy lò cò",
        category: "actions",
        phonics: "/hɒp/",
        visualKey: "action_hop",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a joyful child hopping on one foot, isolated on a pure white background",
      },
      {
        word: "jump",
        meaningVi: "nhảy bật lên",
        category: "actions",
        phonics: "/dʒʌmp/",
        visualKey: "action_jump",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling kid jumping up high with arms raised, isolated on a pure white background",
      },
      {
        word: "fly",
        meaningVi: "bay",
        category: "actions",
        phonics: "/flaɪ/",
        visualKey: "action_fly",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful little bird flying with wings spread wide, isolated on a pure white background",
      },
      {
        word: "walk",
        meaningVi: "đi bộ",
        category: "actions",
        phonics: "/wɔːk/",
        visualKey: "action_walk",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a schoolboy walking happily with a backpack, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "I can (swim).",
        usageVi: "Nói về hoạt động em có thể làm",
        question: "Look at me, Jill!",
        answer: "Wow, Tom! You can swim.",
        exampleVi: "Nhìn mình này Jill! - Chà, Tom! Bạn biết bơi đấy.",
        visualKey: "action_swim",
      },
      {
        pattern: "Can you (sing)? - Yes, I can. / No, I can't.",
        usageVi: "Hỏi bạn có biết làm hoạt động nào đó không",
        question: "Can you sing, Lucy?",
        answer: "Yes, I can!",
        exampleVi: "Bạn có biết hát không Lucy? - Có, mình biết hát!",
        visualKey: "action_sing",
      },
    ],
  },
  {
    id: "ss-g1-u7",
    bookId: "smart-start",
    grade: 1,
    semester: 2,
    unitNumber: 7,
    title: "Unit 7: Numbers",
    topicVi: "Số đếm từ 1 đến 10 và tuổi",
    phonicsFocus: ["/ɒ/ - o (octopus)", "/p/ - p (pig)"],
    vocabulary: [
      {
        word: "one",
        meaningVi: "số một (1)",
        category: "numbers",
        phonics: "/wʌn/",
        visualKey: "number_1",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful bold number 1 character with eyes, isolated on a pure white background",
      },
      {
        word: "two",
        meaningVi: "số hai (2)",
        category: "numbers",
        phonics: "/tuː/",
        visualKey: "number_2",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright orange number 2 block, isolated on a pure white background",
      },
      {
        word: "three",
        meaningVi: "số ba (3)",
        category: "numbers",
        phonics: "/θriː/",
        visualKey: "number_3",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright green number 3 block, isolated on a pure white background",
      },
      {
        word: "five",
        meaningVi: "số năm (5)",
        category: "numbers",
        phonics: "/faɪv/",
        visualKey: "number_5",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful blue number 5 block, isolated on a pure white background",
      },
      {
        word: "six",
        meaningVi: "số sáu (6)",
        category: "numbers",
        phonics: "/sɪks/",
        visualKey: "number_6",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a purple number 6 with six little stars, isolated on a pure white background",
      },
      {
        word: "eight",
        meaningVi: "số tám (8)",
        category: "numbers",
        phonics: "/eɪt/",
        visualKey: "number_8",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright red number 8 block, isolated on a pure white background",
      },
      {
        word: "nine",
        meaningVi: "số chín (9)",
        category: "numbers",
        phonics: "/naɪn/",
        visualKey: "number_9",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a teal number 9 block, isolated on a pure white background",
      },
      {
        word: "ten",
        meaningVi: "số mười (10)",
        category: "numbers",
        phonics: "/ten/",
        visualKey: "number_10",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a golden yellow number 10 with confetti, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "How old are you? - I'm (six).",
        usageVi: "Hỏi và trả lời về tuổi",
        question: "How old are you, Ben?",
        answer: "I'm six.",
        exampleVi: "Bạn bao nhiêu tuổi vậy Ben? - Mình sáu tuổi.",
        visualKey: "number_6",
      },
      {
        pattern: "There are (eight) birds.",
        usageVi: "Đếm số lượng đồ vật hoặc con vật",
        question: "Count the birds, Mai!",
        answer: "One, two, three, four, five! Five birds.",
        exampleVi: "Hãy đếm những chú chim nhé Mai! - Một, hai, ba, bốn, năm! Năm chú chim.",
        visualKey: "number_5",
      },
    ],
  },
  {
    id: "ss-g1-u8",
    bookId: "smart-start",
    grade: 1,
    semester: 2,
    unitNumber: 8,
    title: "Unit 8: Food",
    topicVi: "Món ăn nhẹ và trái cây yêu thích",
    phonicsFocus: ["/kw/ - q (queen)", "/r/ - r (rabbit)", "/s/ - s (sofa)"],
    vocabulary: [
      {
        word: "banana",
        meaningVi: "quả chuối",
        category: "food_drink",
        phonics: "/bəˈnænə/",
        visualKey: "food_banana",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a ripe yellow peeled banana, isolated on a pure white background",
      },
      {
        word: "cookie",
        meaningVi: "bánh quy",
        category: "food_drink",
        phonics: "/ˈkʊki/",
        visualKey: "food_cookie",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a round golden chocolate chip cookie, isolated on a pure white background",
      },
      {
        word: "sandwich",
        meaningVi: "bánh mì kẹp",
        category: "food_drink",
        phonics: "/ˈsænwɪtʃ/",
        visualKey: "food_sandwich",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a triangle sandwich with lettuce, cheese, and tomato, isolated on a pure white background",
      },
      {
        word: "apple",
        meaningVi: "quả táo",
        category: "food_drink",
        phonics: "/ˈæpl/",
        visualKey: "food_apple",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a shiny red apple with a green leaf, isolated on a pure white background",
      },
      {
        word: "orange",
        meaningVi: "quả cam",
        category: "food_drink",
        phonics: "/ˈɔːrɪndʒ/",
        visualKey: "food_orange",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a juicy bright orange fruit with a green leaf, isolated on a pure white background",
      },
      {
        word: "ice cream",
        meaningVi: "kem ốc quế",
        category: "food_drink",
        phonics: "/ˈaɪs kriːm/",
        visualKey: "food_ice_cream",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pink strawberry ice cream cone, isolated on a pure white background",
      },
      {
        word: "juice",
        meaningVi: "nước ép trái cây",
        category: "food_drink",
        phonics: "/dʒuːs/",
        visualKey: "drink_juice",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a glass of orange juice with a striped straw, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "I want a (cookie).",
        usageVi: "Nói món ăn hoặc thức uống mà em muốn",
        question: "What do you want, Tom?",
        answer: "I want a sandwich and juice, please.",
        exampleVi: "Con muốn ăn gì nào Tom? - Con muốn một chiếc bánh mì kẹp và nước ép ạ.",
        visualKey: "food_sandwich",
      },
      {
        pattern: "Do you want an (apple)? - Yes, please. / No, thank you.",
        usageVi: "Mời bạn đồ ăn một cách lịch sự",
        question: "Do you want an apple, Jill?",
        answer: "Yes, please! Thank you, Mai.",
        exampleVi: "Bạn có muốn ăn một quả táo không Jill? - Có, cho mình xin nhé! Cảm ơn Mai.",
        visualKey: "food_apple",
      },
    ],
  },
  {
    id: "ss-g1-u9",
    bookId: "smart-start",
    grade: 1,
    semester: 2,
    unitNumber: 9,
    title: "Unit 9: Toys",
    topicVi: "Đồ chơi của em",
    phonicsFocus: ["/t/ - t (tiger)", "/ʌ/ - u (umbrella)", "/v/ - v (violin)"],
    vocabulary: [
      {
        word: "car",
        meaningVi: "ô tô đồ chơi",
        category: "toys",
        phonics: "/kɑːr/",
        visualKey: "toy_car",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a small shiny red toy car, isolated on a pure white background",
      },
      {
        word: "ball",
        meaningVi: "quả bóng",
        category: "toys",
        phonics: "/bɔːl/",
        visualKey: "toy_ball",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful striped beach ball, isolated on a pure white background",
      },
      {
        word: "teddy bear",
        meaningVi: "gấu bông",
        category: "toys",
        phonics: "/ˈtedi ber/",
        visualKey: "toy_teddy_bear",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a soft brown plush teddy bear with a red bow tie, isolated on a pure white background",
      },
      {
        word: "doll",
        meaningVi: "búp bê",
        category: "toys",
        phonics: "/dɒl/",
        visualKey: "toy_doll",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute rag doll wearing a blue polka-dot dress, isolated on a pure white background",
      },
      {
        word: "robot",
        meaningVi: "người máy đồ chơi",
        category: "toys",
        phonics: "/ˈroʊbɒt/",
        visualKey: "toy_robot",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly silver and blue toy robot with glowing eyes, isolated on a pure white background",
      },
      {
        word: "kite",
        meaningVi: "con diều",
        category: "toys",
        phonics: "/kaɪt/",
        visualKey: "toy_kite",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a diamond-shaped rainbow kite with tail ribbons, isolated on a pure white background",
      },
      {
        word: "yo-yo",
        meaningVi: "con quay yo-yo",
        category: "toys",
        phonics: "/ˈjoʊ joʊ/",
        visualKey: "toy_yoyo",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright green and yellow toy yo-yo with string, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "I have a (teddy bear).",
        usageVi: "Kể về món đồ chơi mà em có",
        question: "What toys do you have, Lucy?",
        answer: "I have a teddy bear and a doll.",
        exampleVi: "Bạn có đồ chơi gì vậy Lucy? - Mình có một chú gấu bông và một con búp bê.",
        visualKey: "toy_teddy_bear",
      },
      {
        pattern: "How many (cars)? - (Three) cars.",
        usageVi: "Hỏi và đếm số lượng đồ chơi",
        question: "How many cars, Nick?",
        answer: "Three cars!",
        exampleVi: "Có bao nhiêu chiếc ô tô đồ chơi vậy Nick? - Ba chiếc ô tô!",
        visualKey: "toy_car",
      },
    ],
  },
  {
    id: "ss-g1-u10",
    bookId: "smart-start",
    grade: 1,
    semester: 2,
    unitNumber: 10,
    title: "Unit 10: My House",
    topicVi: "Các phòng trong ngôi nhà của em",
    phonicsFocus: ["/w/ - w (watch)", "/ks/ - x (fox)", "/j/ - y (yo-yo)", "/z/ - z (zebra)"],
    vocabulary: [
      {
        word: "house",
        meaningVi: "ngôi nhà",
        category: "rooms_house",
        phonics: "/haʊs/",
        visualKey: "house_building",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cozy house with a red roof and small chimney, isolated on a pure white background",
      },
      {
        word: "living room",
        meaningVi: "phòng khách",
        category: "rooms_house",
        phonics: "/ˈlɪvɪŋ ruːm/",
        visualKey: "room_living_room",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cozy living room with a sofa and lamp, isolated on a pure white background",
      },
      {
        word: "bedroom",
        meaningVi: "phòng ngủ",
        category: "rooms_house",
        phonics: "/ˈbedruːm/",
        visualKey: "room_bedroom",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a neat kids bedroom with a pillow bed and star rug, isolated on a pure white background",
      },
      {
        word: "kitchen",
        meaningVi: "phòng bếp",
        category: "rooms_house",
        phonics: "/ˈkɪtʃɪn/",
        visualKey: "room_kitchen",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright kitchen counter with a stove and fridge, isolated on a pure white background",
      },
      {
        word: "bathroom",
        meaningVi: "phòng tắm",
        category: "rooms_house",
        phonics: "/ˈbæθruːm/",
        visualKey: "room_bathroom",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a clean white bathtub with bubbles and sink, isolated on a pure white background",
      },
      {
        word: "yard",
        meaningVi: "cái sân",
        category: "rooms_house",
        phonics: "/jɑːrd/",
        visualKey: "room_yard",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sunny green front yard with a white picket fence, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "This is my (living room).",
        usageVi: "Giới thiệu các phòng trong nhà",
        question: "Welcome to my house, Mai!",
        answer: "Wow, it's nice! Is this your living room, Lucy?",
        exampleVi: "Chào mừng đến nhà mình nhé Mai! - Chà, đẹp quá! Đây có phải phòng khách nhà bạn không Lucy?",
        visualKey: "room_living_room",
      },
      {
        pattern: "Where's (Father)? - He's in the (kitchen).",
        usageVi: "Hỏi người thân đang ở phòng nào",
        question: "Where's Mr Brown, Tom?",
        answer: "He's in the yard.",
        exampleVi: "Chú Brown đang ở đâu vậy Tom? - Bố mình đang ở ngoài sân.",
        visualKey: "room_yard",
      },
    ],
  },

  // ============================================================================
  // GRADE 2 — SEMESTER 1 (Units 1–5) & SEMESTER 2 (Units 6–10)
  // ============================================================================
  {
    id: "ss-g2-u1",
    bookId: "smart-start",
    grade: 2,
    semester: 1,
    unitNumber: 1,
    title: "Unit 1: Feelings",
    topicVi: "Cảm xúc và trạng thái của em",
    phonicsFocus: ["/n/ - n (nut)", "/ɒ/ - o (octopus)"],
    vocabulary: [
      {
        word: "happy",
        meaningVi: "vui vẻ, hạnh phúc",
        category: "adjectives",
        phonics: "/ˈhæpi/",
        visualKey: "feeling_happy",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a beaming happy child with a big smile, isolated on a pure white background",
      },
      {
        word: "sad",
        meaningVi: "buồn bã",
        category: "adjectives",
        phonics: "/sæd/",
        visualKey: "feeling_sad",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pouting sad child with a tiny tear, isolated on a pure white background",
      },
      {
        word: "fine",
        meaningVi: "khỏe, ổn",
        category: "adjectives",
        phonics: "/faɪn/",
        visualKey: "feeling_fine",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful kid giving a thumbs up gesture, isolated on a pure white background",
      },
      {
        word: "scared",
        meaningVi: "sợ hãi",
        category: "adjectives",
        phonics: "/skerd/",
        visualKey: "feeling_scared",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a startled child holding cheeks in mild surprise, isolated on a pure white background",
      },
      {
        word: "bored",
        meaningVi: "chán nản",
        category: "adjectives",
        phonics: "/bɔːrd/",
        visualKey: "feeling_bored",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bored kid resting chin on hand, isolated on a pure white background",
      },
      {
        word: "hungry",
        meaningVi: "đói bụng",
        category: "adjectives",
        phonics: "/ˈhʌŋɡri/",
        visualKey: "feeling_hungry",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a hungry child rubbing tummy dreaming of food, isolated on a pure white background",
      },
      {
        word: "thirsty",
        meaningVi: "khát nước",
        category: "adjectives",
        phonics: "/ˈθɜːrsti/",
        visualKey: "feeling_thirsty",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a thirsty kid holding an empty water cup, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "How are you? - I'm (happy).",
        usageVi: "Hỏi thăm cảm xúc và trạng thái hiện tại",
        question: "Hi, Tom! How are you today?",
        answer: "I'm happy, thank you! How are you, Mai?",
        exampleVi: "Chào Tom! Hôm nay bạn thế nào? - Mình rất vui, cảm ơn nhé! Còn bạn thế nào Mai?",
        visualKey: "feeling_happy",
      },
      {
        pattern: "(Ben)'s (hungry).",
        usageVi: "Nói về cảm xúc hoặc trạng thái của bạn khác",
        question: "Look at Ben! How is he?",
        answer: "Ben's hungry and thirsty.",
        exampleVi: "Nhìn Ben kìa! Cậu ấy làm sao vậy? - Ben đang đói bụng và khát nước.",
        visualKey: "feeling_hungry",
      },
    ],
  },
  {
    id: "ss-g2-u2",
    bookId: "smart-start",
    grade: 2,
    semester: 1,
    unitNumber: 2,
    title: "Unit 2: Shapes",
    topicVi: "Các hình dạng cơ bản",
    phonicsFocus: ["/p/ - p (pen)", "/kw/ - q (queen)"],
    vocabulary: [
      {
        word: "circle",
        meaningVi: "hình tròn",
        category: "adjectives",
        phonics: "/ˈsɜːrkl/",
        visualKey: "shape_circle",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright red geometric circle with a smiling face, isolated on a pure white background",
      },
      {
        word: "square",
        meaningVi: "hình vuông",
        category: "adjectives",
        phonics: "/skwer/",
        visualKey: "shape_square",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright blue geometric square block, isolated on a pure white background",
      },
      {
        word: "triangle",
        meaningVi: "hình tam giác",
        category: "adjectives",
        phonics: "/ˈtraɪæŋɡl/",
        visualKey: "shape_triangle",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sunny yellow geometric triangle, isolated on a pure white background",
      },
      {
        word: "rectangle",
        meaningVi: "hình chữ nhật",
        category: "adjectives",
        phonics: "/ˈrektæŋɡl/",
        visualKey: "shape_rectangle",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright green geometric rectangle, isolated on a pure white background",
      },
      {
        word: "star",
        meaningVi: "hình ngôi sao",
        category: "adjectives",
        phonics: "/stɑːr/",
        visualKey: "shape_star",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a golden five-pointed star shape, isolated on a pure white background",
      },
      {
        word: "heart",
        meaningVi: "hình trái tim",
        category: "adjectives",
        phonics: "/hɑːrt/",
        visualKey: "shape_heart",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute pink heart shape, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What shape is it? - It's a (circle).",
        usageVi: "Hỏi và nhận biết hình dạng của đồ vật",
        question: "What shape is it, Lucy?",
        answer: "It's a rectangle.",
        exampleVi: "Nó có hình gì vậy Lucy? - Đó là một hình chữ nhật.",
        visualKey: "shape_rectangle",
      },
      {
        pattern: "How many (triangles) are there? - (Four) triangles.",
        usageVi: "Đếm số lượng hình dạng trong bức tranh",
        question: "How many circles can you see, Nick?",
        answer: "Six circles!",
        exampleVi: "Bạn nhìn thấy bao nhiêu hình tròn vậy Nick? - Sáu hình tròn!",
        visualKey: "shape_circle",
      },
    ],
  },
  {
    id: "ss-g2-u3",
    bookId: "smart-start",
    grade: 2,
    semester: 1,
    unitNumber: 3,
    title: "Unit 3: Numbers",
    topicVi: "Số đếm từ 11 đến 20",
    phonicsFocus: ["/r/ - r (robot)", "/s/ - s (sea)"],
    vocabulary: [
      {
        word: "eleven",
        meaningVi: "số mười một (11)",
        category: "numbers",
        phonics: "/ɪˈlevn/",
        visualKey: "number_11",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful number 11 digits, isolated on a pure white background",
      },
      {
        word: "twelve",
        meaningVi: "số mười hai (12)",
        category: "numbers",
        phonics: "/twelv/",
        visualKey: "number_12",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful number 12 digits, isolated on a pure white background",
      },
      {
        word: "thirteen",
        meaningVi: "số mười ba (13)",
        category: "numbers",
        phonics: "/ˌθɜːrˈtiːn/",
        visualKey: "number_13",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful number 13 digits, isolated on a pure white background",
      },
      {
        word: "fourteen",
        meaningVi: "số mười bốn (14)",
        category: "numbers",
        phonics: "/ˌfɔːrˈtiːn/",
        visualKey: "number_14",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful number 14 digits, isolated on a pure white background",
      },
      {
        word: "fifteen",
        meaningVi: "số mười lăm (15)",
        category: "numbers",
        phonics: "/ˌfɪfˈtiːn/",
        visualKey: "number_15",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful number 15 digits, isolated on a pure white background",
      },
      {
        word: "sixteen",
        meaningVi: "số mười sáu (16)",
        category: "numbers",
        phonics: "/ˌsɪksˈtiːn/",
        visualKey: "number_16",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful number 16 digits, isolated on a pure white background",
      },
      {
        word: "eighteen",
        meaningVi: "số mười tám (18)",
        category: "numbers",
        phonics: "/ˌeɪˈtiːn/",
        visualKey: "number_18",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful number 18 digits, isolated on a pure white background",
      },
      {
        word: "twenty",
        meaningVi: "số hai mươi (20)",
        category: "numbers",
        phonics: "/ˈtwenti/",
        visualKey: "number_20",
        imagePrompt:
          "Cute flat vector primary textbook clipart of bright golden number 20 digits with stars, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "How many (triangles) are there? - There are (twelve) (triangles).",
        usageVi: "Hỏi và trả lời số lượng từ 11 đến 20",
        question: "How many balls are there, Ben?",
        answer: "There are fifteen balls.",
        exampleVi: "Có bao nhiêu quả bóng vậy Ben? - Có mười lăm quả bóng.",
        visualKey: "number_15",
      },
      {
        pattern: "There are (twenty) (flowers).",
        usageVi: "Miêu tả số lượng đồ vật xung quanh",
        question: "Let's count the flowers in the yard, Jill!",
        answer: "Look! There are twenty flowers.",
        exampleVi: "Chúng mình cùng đếm hoa ngoài sân nhé Jill! - Nhìn kìa! Có hai mươi bông hoa.",
        visualKey: "number_20",
      },
    ],
  },
  {
    id: "ss-g2-u4",
    bookId: "smart-start",
    grade: 2,
    semester: 1,
    unitNumber: 4,
    title: "Unit 4: Animals",
    topicVi: "Động vật nông trại",
    phonicsFocus: ["/t/ - t (tent)", "/ʌ/ - u (sun)"],
    vocabulary: [
      {
        word: "duck",
        meaningVi: "con vịt",
        category: "animals",
        phonics: "/dʌk/",
        visualKey: "animal_duck",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful yellow farm duckling, isolated on a pure white background",
      },
      {
        word: "goat",
        meaningVi: "con dê",
        category: "animals",
        phonics: "/ɡoʊt/",
        visualKey: "animal_goat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly white farm goat with little horns, isolated on a pure white background",
      },
      {
        word: "pig",
        meaningVi: "con lợn, con heo",
        category: "animals",
        phonics: "/pɪɡ/",
        visualKey: "animal_pig",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a chubby pink farm piglet smiling, isolated on a pure white background",
      },
      {
        word: "cow",
        meaningVi: "con bò sữa",
        category: "animals",
        phonics: "/kaʊ/",
        visualKey: "animal_cow",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a black-and-white spotted dairy cow, isolated on a pure white background",
      },
      {
        word: "horse",
        meaningVi: "con ngựa",
        category: "animals",
        phonics: "/hɔːrs/",
        visualKey: "animal_horse",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly brown pony with a dark mane, isolated on a pure white background",
      },
      {
        word: "chicken",
        meaningVi: "con gà",
        category: "animals",
        phonics: "/ˈtʃɪkɪn/",
        visualKey: "animal_chicken",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute brown farm hen, isolated on a pure white background",
      },
      {
        word: "sheep",
        meaningVi: "con cừu",
        category: "animals",
        phonics: "/ʃiːp/",
        visualKey: "animal_sheep",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a fluffy white cartoon sheep, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What's that? - It's a (goat).",
        usageVi: "Chỉ và hỏi tên con vật ở nông trại",
        question: "What's that over there, Mr Brown?",
        answer: "It's a goat, Tom.",
        exampleVi: "Đằng kia là con gì vậy bố Brown? - Đó là một con dê đấy Tom.",
        visualKey: "animal_goat",
      },
      {
        pattern: "Is it a (duck)? - Yes, it is. / No, it isn't.",
        usageVi: "Đoán và xác nhận tên một con vật",
        question: "Listen! Is it a cow, Lucy?",
        answer: "No, it isn't. It's a horse!",
        exampleVi: "Nghe kìa! Có phải con bò không Lucy? - Không phải đâu. Đó là một con ngựa!",
        visualKey: "animal_horse",
      },
    ],
  },
  {
    id: "ss-g2-u5",
    bookId: "smart-start",
    grade: 2,
    semester: 1,
    unitNumber: 5,
    title: "Unit 5: Free Time Activities",
    topicVi: "Trò chơi và hoạt động lúc rảnh rỗi",
    phonicsFocus: ["/v/ - v (van)", "/w/ - w (window)"],
    vocabulary: [
      {
        word: "soccer",
        meaningVi: "bóng đá",
        category: "hobbies_sports",
        phonics: "/ˈsɒkər/",
        visualKey: "sport_soccer",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a classic black-and-white soccer ball on grass tuft, isolated on a pure white background",
      },
      {
        word: "tag",
        meaningVi: "trò chơi đuổi bắt",
        category: "hobbies_sports",
        phonics: "/tæɡ/",
        visualKey: "game_tag",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two laughing kids playing a game of tag, isolated on a pure white background",
      },
      {
        word: "hopscotch",
        meaningVi: "trò chơi nhảy lò cò ô số",
        category: "hobbies_sports",
        phonics: "/ˈhɒpskɒtʃ/",
        visualKey: "game_hopscotch",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful numbered hopscotch squares drawn in chalk, isolated on a pure white background",
      },
      {
        word: "hide-and-seek",
        meaningVi: "trò chơi trốn tìm",
        category: "hobbies_sports",
        phonics: "/ˌhaɪd ənd ˈsiːk/",
        visualKey: "game_hide_and_seek",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a giggling kid peeking behind a green bush playing hide-and-seek, isolated on a pure white background",
      },
      {
        word: "ride my bike",
        meaningVi: "đạp xe đạp",
        category: "hobbies_sports",
        phonics: "/raɪd maɪ baɪk/",
        visualKey: "hobby_ride_bike",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy child wearing a helmet riding a bicycle, isolated on a pure white background",
      },
      {
        word: "read books",
        meaningVi: "đọc sách",
        category: "hobbies_sports",
        phonics: "/riːd bʊks/",
        visualKey: "hobby_read_books",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling girl sitting and reading a storybook, isolated on a pure white background",
      },
      {
        word: "listen to music",
        meaningVi: "nghe nhạc",
        category: "hobbies_sports",
        phonics: "/ˈlɪsn tə ˈmjuːzɪk/",
        visualKey: "hobby_listen_music",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a boy wearing colorful headphones listening to music, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Let's play (soccer)! - OK!",
        usageVi: "Rủ bạn cùng chơi một trò chơi",
        question: "Let's play hide-and-seek, Nick!",
        answer: "OK! Let's play with Mai and Jill.",
        exampleVi: "Chúng mình cùng chơi trốn tìm nhé Nick! - Được thôi! Cùng chơi với Mai và Jill nào.",
        visualKey: "game_hide_and_seek",
      },
      {
        pattern: "I (read books) in my free time.",
        usageVi: "Kể về hoạt động yêu thích khi rảnh rỗi",
        question: "What do you do in your free time, Mai?",
        answer: "I read books and listen to music.",
        exampleVi: "Bạn làm gì vào thời gian rảnh vậy Mai? - Mình đọc sách và nghe nhạc.",
        visualKey: "hobby_read_books",
      },
    ],
  },
  {
    id: "ss-g2-u6",
    bookId: "smart-start",
    grade: 2,
    semester: 2,
    unitNumber: 6,
    title: "Unit 6: Around Town",
    topicVi: "Các địa điểm quanh thị trấn",
    phonicsFocus: ["/ks/ - x (box)", "/j/ - y (yogurt)", "/z/ - z (zoo)"],
    vocabulary: [
      {
        word: "zoo",
        meaningVi: "sở thú",
        category: "places",
        phonics: "/zuː/",
        visualKey: "place_zoo",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful zoo entrance gate with a giraffe peeking over, isolated on a pure white background",
      },
      {
        word: "beach",
        meaningVi: "bãi biển",
        category: "places",
        phonics: "/biːtʃ/",
        visualKey: "place_beach",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sandy beach with a striped umbrella and blue wave, isolated on a pure white background",
      },
      {
        word: "park",
        meaningVi: "công viên",
        category: "places",
        phonics: "/pɑːrk/",
        visualKey: "place_park",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a green city park with a wooden bench and trees, isolated on a pure white background",
      },
      {
        word: "playground",
        meaningVi: "sân chơi",
        category: "places",
        phonics: "/ˈpleɪɡraʊnd/",
        visualKey: "place_playground",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful kids playground slide and swing set, isolated on a pure white background",
      },
      {
        word: "bakery",
        meaningVi: "tiệm bánh mì",
        category: "places",
        phonics: "/ˈbeɪkəri/",
        visualKey: "place_bakery",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cozy bakery storefront with bread and croissants in the window, isolated on a pure white background",
      },
      {
        word: "supermarket",
        meaningVi: "siêu thị",
        category: "places",
        phonics: "/ˈsuːpərmɑːrkɪt/",
        visualKey: "place_supermarket",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly supermarket building with a shopping cart icon, isolated on a pure white background",
      },
      {
        word: "bookstore",
        meaningVi: "nhà sách",
        category: "places",
        phonics: "/ˈbʊkstɔːr/",
        visualKey: "place_bookstore",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a charming bookstore front with colorful books displayed, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "I want to go to the (zoo).",
        usageVi: "Nói về địa điểm em muốn đến",
        question: "Where do you want to go, Lucy?",
        answer: "I want to go to the playground.",
        exampleVi: "Con muốn đi đâu nào Lucy? - Con muốn đi đến sân chơi ạ.",
        visualKey: "place_playground",
      },
      {
        pattern: "Let's go to the (beach)!",
        usageVi: "Đề xuất cùng đi đến một địa điểm vui chơi",
        question: "It's sunny today, Tom! Let's go to the park.",
        answer: "Great idea, Ben! Let's go!",
        exampleVi: "Hôm nay trời nắng đẹp quá Tom! Chúng mình đi công viên nhé. - Ý hay đấy Ben! Đi thôi nào!",
        visualKey: "place_park",
      },
    ],
  },
  {
    id: "ss-g2-u7",
    bookId: "smart-start",
    grade: 2,
    semester: 2,
    unitNumber: 7,
    title: "Unit 7: Clothes",
    topicVi: "Quần áo và trang phục hằng ngày",
    phonicsFocus: ["/ʃ/ - sh (shoes)", "/tʃ/ - ch (chair)"],
    vocabulary: [
      {
        word: "T-shirt",
        meaningVi: "áo thun ngắn tay",
        category: "clothes",
        phonics: "/ˈtiː ʃɜːrt/",
        visualKey: "clothes_tshirt",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright yellow cotton T-shirt with a star print, isolated on a pure white background",
      },
      {
        word: "dress",
        meaningVi: "váy đầm liền",
        category: "clothes",
        phonics: "/dres/",
        visualKey: "clothes_dress",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute pink summer dress with a bow, isolated on a pure white background",
      },
      {
        word: "hat",
        meaningVi: "cái mũ, cái nón",
        category: "clothes",
        phonics: "/hæt/",
        visualKey: "clothes_hat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a woven straw sun hat with a blue ribbon, isolated on a pure white background",
      },
      {
        word: "shirt",
        meaningVi: "áo sơ mi",
        category: "clothes",
        phonics: "/ʃɜːrt/",
        visualKey: "clothes_shirt",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a neat light-blue collared button shirt, isolated on a pure white background",
      },
      {
        word: "pants",
        meaningVi: "quần dài",
        category: "clothes",
        phonics: "/pænts/",
        visualKey: "clothes_pants",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pair of navy blue kids trousers, isolated on a pure white background",
      },
      {
        word: "shorts",
        meaningVi: "quần đùi, quần soóc",
        category: "clothes",
        phonics: "/ʃɔːrts/",
        visualKey: "clothes_shorts",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pair of green casual summer shorts, isolated on a pure white background",
      },
      {
        word: "shoes",
        meaningVi: "đôi giày",
        category: "clothes",
        phonics: "/ʃuːz/",
        visualKey: "clothes_shoes",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pair of red-and-white kids sneakers, isolated on a pure white background",
      },
      {
        word: "socks",
        meaningVi: "đôi tất, đôi vớ",
        category: "clothes",
        phonics: "/sɒks/",
        visualKey: "clothes_socks",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pair of striped colorful ankle socks, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Is this your (T-shirt)? - Yes, it is. / No, it isn't.",
        usageVi: "Hỏi xác nhận một món quần áo (số ít)",
        question: "Is this your hat, Mai?",
        answer: "Yes, it is. Thank you, Jill!",
        exampleVi: "Đây có phải mũ của bạn không Mai? - Đúng rồi. Cảm ơn Jill nhé!",
        visualKey: "clothes_hat",
      },
      {
        pattern: "Are these your (pants)? - Yes, they are. / No, they aren't.",
        usageVi: "Hỏi xác nhận quần, giày hoặc tất (số nhiều)",
        question: "Are these your shoes, Tom?",
        answer: "No, they aren't. They're Ben's shoes.",
        exampleVi: "Đây có phải giày của con không Tom? - Không phải đâu ạ. Đó là giày của Ben.",
        visualKey: "clothes_shoes",
      },
    ],
  },
  {
    id: "ss-g2-u8",
    bookId: "smart-start",
    grade: 2,
    semester: 2,
    unitNumber: 8,
    title: "Unit 8: Transportation",
    topicVi: "Phương tiện giao thông",
    phonicsFocus: ["/θ/ - th (three)", "/ð/ - th (brother)"],
    vocabulary: [
      {
        word: "bus",
        meaningVi: "xe buýt",
        category: "transport",
        phonics: "/bʌs/",
        visualKey: "transport_bus",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful yellow school bus, isolated on a pure white background",
      },
      {
        word: "boat",
        meaningVi: "con thuyền",
        category: "transport",
        phonics: "/boʊt/",
        visualKey: "transport_boat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful sailboat floating on a small wave, isolated on a pure white background",
      },
      {
        word: "plane",
        meaningVi: "máy bay",
        category: "transport",
        phonics: "/pleɪn/",
        visualKey: "transport_plane",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a white and blue passenger airplane, isolated on a pure white background",
      },
      {
        word: "motorbike",
        meaningVi: "xe máy",
        category: "transport",
        phonics: "/ˈmoʊtərbaɪk/",
        visualKey: "transport_motorbike",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute red scooter motorbike, isolated on a pure white background",
      },
      {
        word: "train",
        meaningVi: "tàu hỏa",
        category: "transport",
        phonics: "/treɪn/",
        visualKey: "transport_train",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright blue and red toy-like locomotive train, isolated on a pure white background",
      },
      {
        word: "bike",
        meaningVi: "xe đạp",
        category: "transport",
        phonics: "/baɪk/",
        visualKey: "transport_bike",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a green kids bicycle with a front basket, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Can you see the (motorbike)? - Yes, I can. / No, I can't.",
        usageVi: "Hỏi bạn có nhìn thấy một phương tiện giao thông không",
        question: "Can you see the plane, Lucy?",
        answer: "Yes, I can! It's big and white.",
        exampleVi: "Em có nhìn thấy chiếc máy bay không Lucy? - Có, em thấy rồi! Nó to và màu trắng.",
        visualKey: "transport_plane",
      },
      {
        pattern: "How do you go to (school)? - I go by (bus).",
        usageVi: "Hỏi và trả lời về phương tiện đi lại",
        question: "How do you go to school, Mai?",
        answer: "I go to school by motorbike with my mother.",
        exampleVi: "Bạn đi học bằng phương tiện gì vậy Mai? - Mình đi học bằng xe máy cùng mẹ.",
        visualKey: "transport_motorbike",
      },
    ],
  },
  {
    id: "ss-g2-u9",
    bookId: "smart-start",
    grade: 2,
    semester: 2,
    unitNumber: 9,
    title: "Unit 9: Classroom Activities",
    topicVi: "Đồ dùng và hoạt động học tập trên lớp",
    phonicsFocus: ["/br/ - br (brown)", "/dr/ - dr (draw)"],
    vocabulary: [
      {
        word: "crayon",
        meaningVi: "bút sáp màu",
        category: "school_things",
        phonics: "/ˈkreɪɒn/",
        visualKey: "school_crayon",
        imagePrompt:
          "Cute flat vector primary textbook clipart of three colorful wax crayons in red, blue, and yellow, isolated on a pure white background",
      },
      {
        word: "pencil case",
        meaningVi: "hộp bút",
        category: "school_things",
        phonics: "/ˈpensl keɪs/",
        visualKey: "school_pencil_case",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a zippered green fabric pencil case, isolated on a pure white background",
      },
      {
        word: "ruler",
        meaningVi: "thước kẻ",
        category: "school_things",
        phonics: "/ˈruːlər/",
        visualKey: "school_ruler",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a straight orange plastic ruler with markings, isolated on a pure white background",
      },
      {
        word: "count numbers",
        meaningVi: "đếm số",
        category: "actions",
        phonics: "/kaʊnt ˈnʌmbərz/",
        visualKey: "action_count_numbers",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child counting colorful 1-2-3 blocks, isolated on a pure white background",
      },
      {
        word: "draw pictures",
        meaningVi: "vẽ tranh",
        category: "actions",
        phonics: "/drɔː ˈpɪktʃərz/",
        visualKey: "action_draw_pictures",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy student drawing a rainbow on paper with crayons, isolated on a pure white background",
      },
      {
        word: "spell words",
        meaningVi: "đánh vần từ vựng",
        category: "actions",
        phonics: "/spel wɜːrdz/",
        visualKey: "action_spell_words",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a student pointing at A-B-C letter cards on a board, isolated on a pure white background",
      },
      {
        word: "sing songs",
        meaningVi: "hát các bài hát",
        category: "actions",
        phonics: "/sɪŋ sɒŋz/",
        visualKey: "action_sing_songs",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two schoolkids singing happily together with music notes, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Pick up your (crayon)!",
        usageVi: "Yêu cầu bạn cầm đồ dùng học tập lên",
        question: "Nick, pick up your pencil case, please!",
        answer: "OK, Mr Brown!",
        exampleVi: "Nick ơi, em hãy nhặt hộp bút của mình lên nhé! - Vâng ạ, thầy Brown!",
        visualKey: "school_pencil_case",
      },
      {
        pattern: "I can (count numbers) and (spell words).",
        usageVi: "Kể về những kỹ năng học tập em làm được trên lớp",
        question: "What can you do in English class, Jill?",
        answer: "I can spell words and sing songs.",
        exampleVi: "Bạn có thể làm gì trong giờ Tiếng Anh vậy Jill? - Mình có thể đánh vần từ và hát các bài hát.",
        visualKey: "action_spell_words",
      },
    ],
  },
  {
    id: "ss-g2-u10",
    bookId: "smart-start",
    grade: 2,
    semester: 2,
    unitNumber: 10,
    title: "Unit 10: Days of the Week",
    topicVi: "Các ngày trong tuần",
    phonicsFocus: ["/fr/ - fr (Friday)", "/tr/ - tr (tree)"],
    vocabulary: [
      {
        word: "Monday",
        meaningVi: "thứ Hai",
        category: "time_days",
        phonics: "/ˈmʌndeɪ/",
        visualKey: "day_monday",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a flip calendar page showing MON in red header, isolated on a pure white background",
      },
      {
        word: "Tuesday",
        meaningVi: "thứ Ba",
        category: "time_days",
        phonics: "/ˈtuːzdeɪ/",
        visualKey: "day_tuesday",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a flip calendar page showing TUE in orange header, isolated on a pure white background",
      },
      {
        word: "Wednesday",
        meaningVi: "thứ Tư",
        category: "time_days",
        phonics: "/ˈwenzdeɪ/",
        visualKey: "day_wednesday",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a flip calendar page showing WED in yellow header, isolated on a pure white background",
      },
      {
        word: "Thursday",
        meaningVi: "thứ Năm",
        category: "time_days",
        phonics: "/ˈθɜːrzdeɪ/",
        visualKey: "day_thursday",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a flip calendar page showing THU in green header, isolated on a pure white background",
      },
      {
        word: "Friday",
        meaningVi: "thứ Sáu",
        category: "time_days",
        phonics: "/ˈfraɪdeɪ/",
        visualKey: "day_friday",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a flip calendar page showing FRI in blue header, isolated on a pure white background",
      },
      {
        word: "Saturday",
        meaningVi: "thứ Bảy",
        category: "time_days",
        phonics: "/ˈsætərdeɪ/",
        visualKey: "day_saturday",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a weekend calendar page showing SAT with a soccer icon, isolated on a pure white background",
      },
      {
        word: "Sunday",
        meaningVi: "Chủ nhật",
        category: "time_days",
        phonics: "/ˈsʌndeɪ/",
        visualKey: "day_sunday",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sunny calendar page showing SUN with a bright sun icon, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What day is it today? - It's (Monday).",
        usageVi: "Hỏi và trả lời hôm nay là thứ mấy",
        question: "What day is it today, Mai?",
        answer: "It's Friday!",
        exampleVi: "Hôm nay là thứ mấy vậy Mai? - Hôm nay là thứ Sáu!",
        visualKey: "day_friday",
      },
      {
        pattern: "I (play soccer) on (Saturdays).",
        usageVi: "Kể hoạt động thường làm vào một ngày trong tuần",
        question: "What do you do on Sundays, Tom?",
        answer: "I ride my bike in the park on Sundays.",
        exampleVi: "Bạn làm gì vào Chủ nhật vậy Tom? - Mình đạp xe ở công viên vào các ngày Chủ nhật.",
        visualKey: "day_sunday",
      },
    ],
  },

  // ============================================================================
  // GRADE 3 — SEMESTER 1 (Units 1–4) & SEMESTER 2 (Units 5–8)
  // ============================================================================
  {
    id: "ss-g3-u1",
    bookId: "smart-start",
    grade: 3,
    semester: 1,
    unitNumber: 1,
    title: "Unit 1: My Friends",
    topicVi: "Làm quen bạn mới, đánh vần tên và quê hương",
    phonicsFocus: ["/æ/ - a (Alfie)", "/eɪ/ - a_e (make)"],
    vocabulary: [
      {
        word: "stand up",
        meaningVi: "đứng lên",
        category: "actions",
        phonics: "/stænd ʌp/",
        visualKey: "class_stand_up",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a student standing up beside a classroom desk, isolated on a pure white background",
      },
      {
        word: "sit down",
        meaningVi: "ngồi xuống",
        category: "actions",
        phonics: "/sɪt daʊn/",
        visualKey: "class_sit_down",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a neat student sitting down on a classroom chair, isolated on a pure white background",
      },
      {
        word: "hands up",
        meaningVi: "giơ tay lên",
        category: "actions",
        phonics: "/hændz ʌp/",
        visualKey: "class_hands_up",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling schoolchild raising hand to answer, isolated on a pure white background",
      },
      {
        word: "be quiet",
        meaningVi: "giữ trật tự, im lặng",
        category: "actions",
        phonics: "/bi ˈkwaɪət/",
        visualKey: "class_be_quiet",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly teacher placing index finger to lips saying shh, isolated on a pure white background",
      },
      {
        word: "make a line",
        meaningVi: "xếp thành một hàng",
        category: "actions",
        phonics: "/meɪk ə laɪn/",
        visualKey: "class_make_line",
        imagePrompt:
          "Cute flat vector primary textbook clipart of three cheerful schoolchildren standing neatly in a straight line, isolated on a pure white background",
      },
      {
        word: "Vietnam",
        meaningVi: "nước Việt Nam",
        category: "countries",
        phonics: "/ˌviːetˈnæm/",
        visualKey: "country_vietnam",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a waving red Vietnamese flag with a golden five-pointed star, isolated on a pure white background",
      },
      {
        word: "the USA",
        meaningVi: "nước Mỹ (Hoa Kỳ)",
        category: "countries",
        phonics: "/ðə ˌjuː es ˈeɪ/",
        visualKey: "country_usa",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a waving United States stars and stripes flag, isolated on a pure white background",
      },
      {
        word: "the UK",
        meaningVi: "Vương quốc Anh",
        category: "countries",
        phonics: "/ðə ˌjuː ˈkeɪ/",
        visualKey: "country_uk",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a waving United Kingdom Union Jack flag, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What's your name? - My name's (Alfie).",
        usageVi: "Hỏi và giới thiệu tên khi gặp bạn mới",
        question: "Hello! What's your name?",
        answer: "Hi, Tom! My name's Alfie.",
        exampleVi: "Xin chào! Bạn tên là gì? - Chào Tom! Tên mình là Alfie.",
        visualKey: "class_hands_up",
      },
      {
        pattern: "How do you spell \"(Alfie)\"? - (A-L-F-I-E).",
        usageVi: "Hỏi cách đánh vần tên bằng chữ cái tiếng Anh",
        question: "How do you spell \"Alfie\"?",
        answer: "A - L - F - I - E.",
        exampleVi: "Tên \"Alfie\" đánh vần thế nào vậy? - A - L - F - I - E.",
        visualKey: "class_stand_up",
      },
      {
        pattern: "Where are you from? - I'm from (Vietnam).",
        usageVi: "Hỏi và trả lời bạn đến từ đất nước nào",
        question: "Where are you from, Mai?",
        answer: "I'm from Vietnam. Where are you from, Nick?",
        exampleVi: "Bạn đến từ đâu vậy Mai? - Mình đến từ Việt Nam. Còn bạn đến từ đâu vậy Nick?",
        visualKey: "country_vietnam",
      },
    ],
  },
  {
    id: "ss-g3-u2",
    bookId: "smart-start",
    grade: 3,
    semester: 1,
    unitNumber: 2,
    title: "Unit 2: Family",
    topicVi: "Đại gia đình và công việc hằng ngày ở nhà",
    phonicsFocus: ["/ʌ/ - u (uncle)", "/ɑː/ - a (father)"],
    vocabulary: [
      {
        word: "grandfather",
        meaningVi: "ông (nội, ngoại)",
        category: "family",
        phonics: "/ˈɡrænfɑːðər/",
        visualKey: "family_grandfather",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a kind smiling grandfather with gray hair and glasses, isolated on a pure white background",
      },
      {
        word: "grandmother",
        meaningVi: "bà (nội, ngoại)",
        category: "family",
        phonics: "/ˈɡrænmʌðər/",
        visualKey: "family_grandmother",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a warm smiling grandmother with silver bun hair, isolated on a pure white background",
      },
      {
        word: "uncle",
        meaningVi: "chú, bác trai, cậu",
        category: "family",
        phonics: "/ˈʌŋkl/",
        visualKey: "family_uncle",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly young uncle in a green polo shirt waving, isolated on a pure white background",
      },
      {
        word: "aunt",
        meaningVi: "cô, dì, bác gái",
        category: "family",
        phonics: "/ænt/",
        visualKey: "family_aunt",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful aunt wearing a yellow blouse, isolated on a pure white background",
      },
      {
        word: "cousin",
        meaningVi: "anh chị em họ",
        category: "family",
        phonics: "/ˈkʌzn/",
        visualKey: "family_cousin",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling boy cousin holding a soccer ball, isolated on a pure white background",
      },
      {
        word: "clean my room",
        meaningVi: "dọn dẹp phòng",
        category: "daily_routines",
        phonics: "/kliːn maɪ ruːm/",
        visualKey: "routine_clean_room",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a helpful child tidying toys into a box in bedroom, isolated on a pure white background",
      },
      {
        word: "do homework",
        meaningVi: "làm bài tập về nhà",
        category: "daily_routines",
        phonics: "/duː ˈhoʊmwɜːrk/",
        visualKey: "routine_do_homework",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a focused child writing in a notebook at a desk, isolated on a pure white background",
      },
      {
        word: "wake up",
        meaningVi: "thức dậy",
        category: "daily_routines",
        phonics: "/weɪk ʌp/",
        visualKey: "routine_wake_up",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a refreshed kid stretching in bed with morning sun, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Who's (she)? - (She)'s my (aunt). / What's (her) name? - (Her) name's (May).",
        usageVi: "Hỏi người trong ảnh là ai và tên của họ",
        question: "Who's he in this photo, Tom?",
        answer: "He's my uncle. His name's David.",
        exampleVi: "Người trong bức ảnh này là ai vậy Tom? - Đó là chú của mình. Chú ấy tên là David.",
        visualKey: "family_uncle",
      },
      {
        pattern: "Is (he) your (grandfather)? - Yes, (he) is. / No, (he) isn't.",
        usageVi: "Xác nhận mối quan hệ thành viên gia đình",
        question: "Is she your sister, Alfie?",
        answer: "No, she isn't. She's my cousin!",
        exampleVi: "Cô bé ấy có phải em gái bạn không Alfie? - Không phải đâu. Đó là em họ của mình!",
        visualKey: "family_cousin",
      },
      {
        pattern: "Clean your room! / Do your homework!",
        usageVi: "Nhắc nhở thực hiện nề nếp sinh hoạt gia đình",
        question: "Lucy, Tom, please clean your room and do your homework!",
        answer: "Yes, Mr Brown! We're doing it now.",
        exampleVi: "Lucy, Tom, các con hãy dọn phòng và làm bài tập về nhà nhé! - Vâng ạ, bố Brown! Chúng con làm ngay đây ạ.",
        visualKey: "routine_clean_room",
      },
    ],
  },
  {
    id: "ss-g3-u3",
    bookId: "smart-start",
    grade: 3,
    semester: 1,
    unitNumber: 3,
    title: "Unit 3: School",
    topicVi: "Đồ dùng học tập, môn học và thời khóa biểu",
    phonicsFocus: ["/p/ - p (pencil)", "/m/ - m (math)"],
    vocabulary: [
      {
        word: "notebook",
        meaningVi: "quyển vở ghi chép",
        category: "school_things",
        phonics: "/ˈnoʊtbʊk/",
        visualKey: "school_notebook",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a spiral-bound lined notebook with a blue cover, isolated on a pure white background",
      },
      {
        word: "art",
        meaningVi: "môn Mỹ thuật",
        category: "school_things",
        phonics: "/ɑːrt/",
        visualKey: "subject_art",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a wooden paint palette with colorful dabs and a paintbrush, isolated on a pure white background",
      },
      {
        word: "English",
        meaningVi: "môn Tiếng Anh",
        category: "school_things",
        phonics: "/ˈɪŋɡlɪʃ/",
        visualKey: "subject_english",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an English textbook with ABC letters on the cover, isolated on a pure white background",
      },
      {
        word: "math",
        meaningVi: "môn Toán",
        category: "school_things",
        phonics: "/mæθ/",
        visualKey: "subject_math",
        imagePrompt:
          "Cute flat vector primary textbook clipart of math symbols plus minus multiply and a colourful abacus, isolated on a pure white background",
      },
      {
        word: "music",
        meaningVi: "môn Âm nhạc",
        category: "school_things",
        phonics: "/ˈmjuːzɪk/",
        visualKey: "subject_music",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a tambourine, recorder flute, and colorful musical notes, isolated on a pure white background",
      },
      {
        word: "P.E.",
        meaningVi: "môn Thể dục",
        category: "school_things",
        phonics: "/ˌpiː ˈiː/",
        visualKey: "subject_pe",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sports whistle, sneakers, and basketball for P.E. class, isolated on a pure white background",
      },
      {
        word: "paintbrush",
        meaningVi: "cọ vẽ",
        category: "school_things",
        phonics: "/ˈpeɪntbrʌʃ/",
        visualKey: "school_paintbrush",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an artist paintbrush dipped in red paint, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Are these your (notebooks)? - Yes, they are. / No, they aren't.",
        usageVi: "Hỏi đồ dùng học tập có phải của bạn không",
        question: "Are these your notebooks, Jill?",
        answer: "No, they aren't. They're Mai's notebooks.",
        exampleVi: "Đây có phải những quyển vở của bạn không Jill? - Không phải. Đó là vở của Mai.",
        visualKey: "school_notebook",
      },
      {
        pattern: "Do you like (math)? - Yes, I do. / No, I don't.",
        usageVi: "Hỏi về môn học yêu thích",
        question: "Do you like art, Lucy?",
        answer: "Yes, I do! My favorite subject is art.",
        exampleVi: "Bạn có thích môn Mỹ thuật không Lucy? - Có chứ! Môn học yêu thích của mình là Mỹ thuật.",
        visualKey: "subject_art",
      },
      {
        pattern: "When do you have (English)? - I have (English) on (Mondays and Thursdays).",
        usageVi: "Hỏi lịch học các môn trong tuần",
        question: "When do you have English, Tom?",
        answer: "I have English on Tuesdays, Thursdays, and Fridays.",
        exampleVi: "Khi nào bạn có tiết Tiếng Anh vậy Tom? - Mình có tiết Tiếng Anh vào thứ Ba, thứ Năm và thứ Sáu.",
        visualKey: "subject_english",
      },
    ],
  },
  {
    id: "ss-g3-u4",
    bookId: "smart-start",
    grade: 3,
    semester: 1,
    unitNumber: 4,
    title: "Unit 4: Home",
    topicVi: "Đồ đạc trong nhà và hoạt động đang diễn ra",
    phonicsFocus: ["/ɪ/ - i (kitchen)", "/s/ - s (sofa)"],
    vocabulary: [
      {
        word: "mirror",
        meaningVi: "cái gương",
        category: "rooms_house",
        phonics: "/ˈmɪrər/",
        visualKey: "furniture_mirror",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an oval wooden-framed wall mirror with shine lines, isolated on a pure white background",
      },
      {
        word: "sofa",
        meaningVi: "ghế sô-pha",
        category: "rooms_house",
        phonics: "/ˈsoʊfə/",
        visualKey: "furniture_sofa",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a comfortable orange two-seater living room sofa with cushions, isolated on a pure white background",
      },
      {
        word: "table",
        meaningVi: "cái bàn",
        category: "rooms_house",
        phonics: "/ˈteɪbl/",
        visualKey: "furniture_table",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a neat wooden dining table, isolated on a pure white background",
      },
      {
        word: "picture",
        meaningVi: "bức tranh treo tường",
        category: "rooms_house",
        phonics: "/ˈpɪktʃər/",
        visualKey: "furniture_picture",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a framed landscape wall picture with hills and sun, isolated on a pure white background",
      },
      {
        word: "cleaning",
        meaningVi: "đang lau dọn",
        category: "actions",
        phonics: "/ˈkliːnɪŋ/",
        visualKey: "action_cleaning",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a boy sweeping the floor neatly with a broom, isolated on a pure white background",
      },
      {
        word: "sleeping",
        meaningVi: "đang ngủ",
        category: "actions",
        phonics: "/ˈsliːpɪŋ/",
        visualKey: "action_sleeping",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child sleeping peacefully on a pillow with Zzz icons, isolated on a pure white background",
      },
      {
        word: "cooking",
        meaningVi: "đang nấu ăn",
        category: "actions",
        phonics: "/ˈkʊkɪŋ/",
        visualKey: "action_cooking",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling parent stirring a pot in the kitchen, isolated on a pure white background",
      },
      {
        word: "playing",
        meaningVi: "đang vui chơi",
        category: "actions",
        phonics: "/ˈpleɪɪŋ/",
        visualKey: "action_playing",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two kids playing with building blocks on a rug, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Where's (Mom)? - She's in the (kitchen).",
        usageVi: "Hỏi vị trí của thành viên trong ngôi nhà",
        question: "Where's Ben, Lucy?",
        answer: "He's in the living room.",
        exampleVi: "Ben đang ở đâu vậy Lucy? - Em ấy đang ở trong phòng khách.",
        visualKey: "furniture_sofa",
      },
      {
        pattern: "What's (he) doing? - (He)'s (sleeping).",
        usageVi: "Hỏi và trả lời ai đó đang làm gì ngay lúc nói",
        question: "What's Mr Brown doing in the kitchen?",
        answer: "He's cooking dinner.",
        exampleVi: "Bố Brown đang làm gì trong bếp vậy? - Bố đang nấu bữa tối.",
        visualKey: "action_cooking",
      },
      {
        pattern: "Is there a (mirror) in the (bedroom)? - Yes, there is. / No, there isn't.",
        usageVi: "Hỏi về sự tồn tại của đồ vật trong phòng",
        question: "Is there a sofa in your bedroom, Alfie?",
        answer: "No, there isn't. There's a table and a mirror.",
        exampleVi: "Có ghế sô-pha trong phòng ngủ của bạn không Alfie? - Không có đâu. Có một cái bàn và một chiếc gương.",
        visualKey: "furniture_mirror",
      },
    ],
  },
  {
    id: "ss-g3-u5",
    bookId: "smart-start",
    grade: 3,
    semester: 2,
    unitNumber: 5,
    title: "Unit 5: Sports and Hobbies",
    topicVi: "Các môn thể thao, sở trường và xin phép lịch sự",
    phonicsFocus: ["/v/ - v (volleyball)", "/b/ - b (badminton)"],
    vocabulary: [
      {
        word: "badminton",
        meaningVi: "môn cầu lông",
        category: "hobbies_sports",
        phonics: "/ˈbædmɪntən/",
        visualKey: "sport_badminton",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two badminton rackets and a white shuttlecock, isolated on a pure white background",
      },
      {
        word: "tennis",
        meaningVi: "môn quần vợt",
        category: "hobbies_sports",
        phonics: "/ˈtenɪs/",
        visualKey: "sport_tennis",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a green tennis ball and a tennis racket, isolated on a pure white background",
      },
      {
        word: "volleyball",
        meaningVi: "môn bóng chuyền",
        category: "hobbies_sports",
        phonics: "/ˈvɒlibɔːl/",
        visualKey: "sport_volleyball",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a white, blue, and yellow volleyball, isolated on a pure white background",
      },
      {
        word: "basketball",
        meaningVi: "môn bóng rổ",
        category: "hobbies_sports",
        phonics: "/ˈbæskɪtbɔːl/",
        visualKey: "sport_basketball",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an orange basketball and hoop net, isolated on a pure white background",
      },
      {
        word: "skateboarding",
        meaningVi: "trượt ván",
        category: "hobbies_sports",
        phonics: "/ˈskeɪtbɔːrdɪŋ/",
        visualKey: "sport_skateboarding",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cool colorful skateboard with red wheels, isolated on a pure white background",
      },
      {
        word: "painting",
        meaningVi: "vẽ tranh màu nước",
        category: "hobbies_sports",
        phonics: "/ˈpeɪntɪŋ/",
        visualKey: "hobby_painting",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an easel with a colorful canvas painting and brush, isolated on a pure white background",
      },
      {
        word: "hitting",
        meaningVi: "đánh bóng",
        category: "actions",
        phonics: "/ˈhɪtɪŋ/",
        visualKey: "action_hitting",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a kid hitting a shuttlecock with a racket, isolated on a pure white background",
      },
      {
        word: "kicking",
        meaningVi: "đá bóng",
        category: "actions",
        phonics: "/ˈkɪkɪŋ/",
        visualKey: "action_kicking",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sporty boy kicking a soccer ball, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Can you play (badminton)? - Yes, I can. / No, I can't.",
        usageVi: "Hỏi bạn có biết chơi một môn thể thao không",
        question: "Can you play volleyball, Nick?",
        answer: "Yes, I can! Let's play together.",
        exampleVi: "Bạn có biết chơi bóng chuyền không Nick? - Có chứ! Chúng mình cùng chơi nhé.",
        visualKey: "sport_volleyball",
      },
      {
        pattern: "What are you good at? - I'm good at (kicking the ball).",
        usageVi: "Hỏi và nói về điểm mạnh, sở trường của bản thân",
        question: "What are you good at, Mai?",
        answer: "I'm good at painting and playing badminton.",
        exampleVi: "Bạn giỏi về môn gì vậy Mai? - Mình giỏi vẽ tranh và chơi cầu lông.",
        visualKey: "hobby_painting",
      },
      {
        pattern: "May I (go skateboarding)? - Yes, you may. / No, you may not.",
        usageVi: "Xin phép người lớn trước khi làm việc gì đó",
        question: "Mr Brown, may I watch TV now?",
        answer: "No, you may not, Tom. Please finish your homework first.",
        exampleVi: "Bố Brown ơi, bây giờ con xem ti vi được không ạ? - Không được đâu Tom. Con hãy làm xong bài tập về nhà trước nhé.",
        visualKey: "sport_skateboarding",
      },
    ],
  },
  {
    id: "ss-g3-u6",
    bookId: "smart-start",
    grade: 3,
    semester: 2,
    unitNumber: 6,
    title: "Unit 6: Clothes",
    topicVi: "Mua sắm và miêu tả trang phục đang mặc",
    phonicsFocus: ["/ʃ/ - sh (shirt)", "/sk/ - sk (skirt)"],
    vocabulary: [
      {
        word: "skirt",
        meaningVi: "chân váy ngắn",
        category: "clothes",
        phonics: "/skɜːrt/",
        visualKey: "clothes_skirt",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pleated pink school skirt, isolated on a pure white background",
      },
      {
        word: "jacket",
        meaningVi: "áo khoác",
        category: "clothes",
        phonics: "/ˈdʒækɪt/",
        visualKey: "clothes_jacket",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a zippered blue kids jacket with pockets, isolated on a pure white background",
      },
      {
        word: "jeans",
        meaningVi: "quần bò, quần jean",
        category: "clothes",
        phonics: "/dʒiːnz/",
        visualKey: "clothes_jeans",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pair of blue denim jeans, isolated on a pure white background",
      },
      {
        word: "boots",
        meaningVi: "đôi ủng, giày bốt",
        category: "clothes",
        phonics: "/buːts/",
        visualKey: "clothes_boots",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pair of shiny yellow kids rain boots, isolated on a pure white background",
      },
      {
        word: "belt",
        meaningVi: "thắt lưng, dây nịt",
        category: "clothes",
        phonics: "/belt/",
        visualKey: "clothes_belt",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a brown leather belt with a silver buckle, isolated on a pure white background",
      },
      {
        word: "scarf",
        meaningVi: "khăn quàng cổ",
        category: "clothes",
        phonics: "/skɑːrf/",
        visualKey: "clothes_scarf",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cozy red-and-white knitted wool scarf, isolated on a pure white background",
      },
      {
        word: "sweater",
        meaningVi: "áo len dài tay",
        category: "clothes",
        phonics: "/ˈswetər/",
        visualKey: "clothes_sweater",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a warm green knitted sweater with a snowflake pattern, isolated on a pure white background",
      },
      {
        word: "pajamas",
        meaningVi: "bộ đồ ngủ",
        category: "clothes",
        phonics: "/pəˈdʒæməz/",
        visualKey: "clothes_pajamas",
        imagePrompt:
          "Cute flat vector primary textbook clipart of pastel blue kids pajamas covered with little yellow stars, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What do you want? - I want a (skirt) and some (boots).",
        usageVi: "Nói về trang phục muốn chọn khi đi mua sắm",
        question: "What do you want at the clothes store, Lucy?",
        answer: "I want a yellow jacket and some blue jeans.",
        exampleVi: "Con muốn mua gì ở cửa hàng quần áo nào Lucy? - Con muốn một chiếc áo khoác vàng và một chiếc quần bò xanh ạ.",
        visualKey: "clothes_jacket",
      },
      {
        pattern: "What are you wearing? - I'm wearing a (red sweater).",
        usageVi: "Hỏi và miêu tả bộ trang phục đang mặc trên người",
        question: "What are you wearing to the party, Jill?",
        answer: "I'm wearing a pink skirt and white boots.",
        exampleVi: "Bạn đang mặc gì đến bữa tiệc vậy Jill? - Mình đang mặc chân váy hồng và đôi bốt trắng.",
        visualKey: "clothes_skirt",
      },
      {
        pattern: "Is that your (scarf)? - Yes, it is. / Are those your (jeans)? - No, they aren't.",
        usageVi: "Hỏi xác nhận đồ vật ở xa thuộc về ai",
        question: "Are those your pajamas, Alfie?",
        answer: "No, they aren't. Those are Tom's pajamas!",
        exampleVi: "Kia có phải bộ đồ ngủ của bạn không Alfie? - Không phải đâu. Kia là đồ ngủ của Tom đấy!",
        visualKey: "clothes_pajamas",
      },
    ],
  },
  {
    id: "ss-g3-u7",
    bookId: "smart-start",
    grade: 3,
    semester: 2,
    unitNumber: 7,
    title: "Unit 7: Toys",
    topicVi: "Đồ chơi, kích thước, số lượng và vị trí",
    phonicsFocus: ["/ɑːr/ - ar (marble)", "/ɔɪ/ - oy (toy)"],
    vocabulary: [
      {
        word: "card",
        meaningVi: "thẻ bài đồ chơi",
        category: "toys",
        phonics: "/kɑːrd/",
        visualKey: "toy_card",
        imagePrompt:
          "Cute flat vector primary textbook clipart of three colorful trading game cards with star icons, isolated on a pure white background",
      },
      {
        word: "block",
        meaningVi: "khối gỗ xếp hình",
        category: "toys",
        phonics: "/blɒk/",
        visualKey: "toy_block",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful wooden building blocks stacked together, isolated on a pure white background",
      },
      {
        word: "dice",
        meaningVi: "viên xúc xắc",
        category: "toys",
        phonics: "/daɪs/",
        visualKey: "toy_dice",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two white game dice with colorful dots, isolated on a pure white background",
      },
      {
        word: "marble",
        meaningVi: "viên bi ve",
        category: "toys",
        phonics: "/ˈmɑːrbl/",
        visualKey: "toy_marble",
        imagePrompt:
          "Cute flat vector primary textbook clipart of shiny colorful swirl glass marbles, isolated on a pure white background",
      },
      {
        word: "helicopter",
        meaningVi: "máy bay trực thăng đồ chơi",
        category: "toys",
        phonics: "/ˈhelɪkɒptər/",
        visualKey: "toy_helicopter",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a rounded red-and-yellow toy helicopter, isolated on a pure white background",
      },
      {
        word: "monster",
        meaningVi: "quái vật bông dễ thương",
        category: "toys",
        phonics: "/ˈmɒnstər/",
        visualKey: "toy_monster",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a fluffy friendly purple plush monster toy smiling, isolated on a pure white background",
      },
      {
        word: "big",
        meaningVi: "to, lớn",
        category: "adjectives",
        phonics: "/bɪɡ/",
        visualKey: "adj_big",
        imagePrompt:
          "Cute flat vector primary textbook clipart comparing a big red ball next to a tiny dot with arrow on big one, isolated on a pure white background",
      },
      {
        word: "small",
        meaningVi: "nhỏ, bé",
        category: "adjectives",
        phonics: "/smɔːl/",
        visualKey: "adj_small",
        imagePrompt:
          "Cute flat vector primary textbook clipart comparing a small blue toy car next to a giant box with arrow on small car, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What can you see? - I can see a (big monster) and a (small helicopter).",
        usageVi: "Miêu tả món đồ chơi kèm kích thước",
        question: "What can you see in the toy box, Ben?",
        answer: "I can see a big robot and a small helicopter.",
        exampleVi: "Em nhìn thấy gì trong thùng đồ chơi vậy Ben? - Em thấy một người máy lớn và một chiếc trực thăng nhỏ.",
        visualKey: "toy_helicopter",
      },
      {
        pattern: "How many (marbles) do you have? - I have (twelve marbles).",
        usageVi: "Hỏi số lượng đồ chơi mà bạn đang sở hữu",
        question: "How many cards do you have, Nick?",
        answer: "I have fifteen cards and six marbles.",
        exampleVi: "Bạn có bao nhiêu thẻ bài vậy Nick? - Mình có mười lăm thẻ bài và sáu viên bi.",
        visualKey: "toy_marble",
      },
      {
        pattern: "Put the (ball) (in / on / under) the (box).",
        usageVi: "Hướng dẫn đặt đồ chơi đúng vị trí gọn gàng",
        question: "Tom, please put the blocks in the toy box!",
        answer: "OK, Mom! And I'll put the robot on the desk.",
        exampleVi: "Tom ơi, con hãy bỏ các khối xếp hình vào thùng đồ chơi nhé! - Vâng ạ! Và con sẽ đặt người máy lên bàn học.",
        visualKey: "toy_block",
      },
    ],
  },
  {
    id: "ss-g3-u8",
    bookId: "smart-start",
    grade: 3,
    semester: 2,
    unitNumber: 8,
    title: "Unit 8: Food",
    topicVi: "Thực phẩm, món ăn và lời mời lịch sự",
    phonicsFocus: ["/k/ - c (cupcake)", "/t/ - t (tomato)"],
    vocabulary: [
      {
        word: "cupcake",
        meaningVi: "bánh nướng nhỏ có kem",
        category: "food_drink",
        phonics: "/ˈkʌpkeɪk/",
        visualKey: "food_cupcake",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pastel pink frosted cupcake with rainbow sprinkles, isolated on a pure white background",
      },
      {
        word: "donut",
        meaningVi: "bánh vòng rán",
        category: "food_drink",
        phonics: "/ˈdoʊnʌt/",
        visualKey: "food_donut",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a chocolate glazed ring donut with colorful sprinkles, isolated on a pure white background",
      },
      {
        word: "carrot",
        meaningVi: "củ cà rốt",
        category: "food_drink",
        phonics: "/ˈkærət/",
        visualKey: "food_carrot",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a crunchy bright orange carrot with leafy green top, isolated on a pure white background",
      },
      {
        word: "tomato",
        meaningVi: "quả cà chua",
        category: "food_drink",
        phonics: "/təˈmeɪtoʊ/",
        visualKey: "food_tomato",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a shiny plump red tomato with a green stem, isolated on a pure white background",
      },
      {
        word: "potato",
        meaningVi: "củ khoai tây",
        category: "food_drink",
        phonics: "/pəˈteɪtoʊ/",
        visualKey: "food_potato",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two golden-brown whole potatoes, isolated on a pure white background",
      },
      {
        word: "onion",
        meaningVi: "củ hành tây",
        category: "food_drink",
        phonics: "/ˈʌnjən/",
        visualKey: "food_onion",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a round golden-purple onion bulb, isolated on a pure white background",
      },
      {
        word: "lime",
        meaningVi: "quả chanh xanh",
        category: "food_drink",
        phonics: "/laɪm/",
        visualKey: "food_lime",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a fresh green lime and a juicy sliced half, isolated on a pure white background",
      },
      {
        word: "fries",
        meaningVi: "khoai tây chiên",
        category: "food_drink",
        phonics: "/fraɪz/",
        visualKey: "food_fries",
        imagePrompt:
          "Cute flat vector primary textbook clipart of crispy golden french fries in a red paper carton, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "There is a (donut). / There are (six cupcakes).",
        usageVi: "Miêu tả số lượng đồ ăn trên bàn (danh từ số ít và số nhiều)",
        question: "What's on the table, Lucy?",
        answer: "There is an onion and there are eight cupcakes.",
        exampleVi: "Có gì ở trên bàn vậy Lucy? - Có một củ hành tây và tám chiếc bánh cupcake.",
        visualKey: "food_cupcake",
      },
      {
        pattern: "Are there any (tomatoes)? - Yes, there are some (tomatoes). / No, there aren't.",
        usageVi: "Kiểm tra nguyên liệu thực phẩm còn hay hết",
        question: "Are there any carrots in the kitchen, Mr Brown?",
        answer: "Yes, there are some carrots, but there aren't any potatoes.",
        exampleVi: "Trong bếp còn củ cà rốt nào không bố Brown? - Có một ít cà rốt, nhưng không còn củ khoai tây nào cả.",
        visualKey: "food_carrot",
      },
      {
        pattern: "Would you like some (fries)? - Yes, please. / No, thank you.",
        usageVi: "Mời món ăn lịch sự trong bữa ăn",
        question: "Would you like some fries and a donut, Alfie?",
        answer: "Yes, please! Yummy!",
        exampleVi: "Bạn dùng một ít khoai tây chiên và bánh donut nhé Alfie? - Cho mình xin nhé! Ngon tuyệt!",
        visualKey: "food_fries",
      },
    ],
  },

  // ============================================================================
  // GRADE 4 — SEMESTER 1 (Units 1–4) & SEMESTER 2 (Units 5–8)
  // ============================================================================
  {
    id: "ss-g4-u1",
    bookId: "smart-start",
    grade: 4,
    semester: 1,
    unitNumber: 1,
    title: "Unit 1: Animals",
    topicVi: "Động vật hoang dã và đặc điểm cơ thể động vật",
    phonicsFocus: ["/h/ - h (hippo)", "/f/ - ph (dolphin)"],
    vocabulary: [
      {
        word: "camel",
        meaningVi: "con lạc đà",
        category: "animals",
        phonics: "/ˈkæml/",
        visualKey: "animal_camel",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly tan desert camel with two humps, isolated on a pure white background",
      },
      {
        word: "hippo",
        meaningVi: "con hà mã",
        category: "animals",
        phonics: "/ˈhɪpoʊ/",
        visualKey: "animal_hippo",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a chubby gray-purple hippo smiling widely, isolated on a pure white background",
      },
      {
        word: "rhino",
        meaningVi: "con tê giác",
        category: "animals",
        phonics: "/ˈraɪnoʊ/",
        visualKey: "animal_rhino",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly gray rhinoceros with a rounded horn, isolated on a pure white background",
      },
      {
        word: "panda",
        meaningVi: "con gấu trúc",
        category: "animals",
        phonics: "/ˈpændə/",
        visualKey: "animal_panda",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a black-and-white panda holding a green bamboo shoot, isolated on a pure white background",
      },
      {
        word: "giraffe",
        meaningVi: "con hươu cao cổ",
        category: "animals",
        phonics: "/dʒəˈræf/",
        visualKey: "animal_giraffe",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a tall yellow giraffe with brown spots smiling, isolated on a pure white background",
      },
      {
        word: "dolphin",
        meaningVi: "con cá heo",
        category: "animals",
        phonics: "/ˈdɒlfɪn/",
        visualKey: "animal_dolphin",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy blue dolphin leaping playfully, isolated on a pure white background",
      },
      {
        word: "penguin",
        meaningVi: "chim cánh cụt",
        category: "animals",
        phonics: "/ˈpeŋɡwɪn/",
        visualKey: "animal_penguin",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an adorable black-and-white penguin waving a flipper, isolated on a pure white background",
      },
      {
        word: "crocodile",
        meaningVi: "con cá sấu",
        category: "animals",
        phonics: "/ˈkrɒkədaɪl/",
        visualKey: "animal_crocodile",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly cartoon green crocodile with scaly tail, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "This is a (panda). / These are (penguins). / Those are (giraffes).",
        usageVi: "Chỉ và giới thiệu động vật ở gần hoặc ở xa (số ít / số nhiều)",
        question: "Look over there, Alfie! What are those?",
        answer: "Those are giraffes, and these are cute pandas!",
        exampleVi: "Nhìn đằng kia kìa Alfie! Kia là những con gì vậy? - Kia là những chú hươu cao cổ, còn đây là những chú gấu trúc dễ thương!",
        visualKey: "animal_giraffe",
      },
      {
        pattern: "(Birds) have (feathers), two (wings), and two (legs).",
        usageVi: "Miêu tả các bộ phận đặc trưng của loài vật",
        question: "What do penguins have, Mai?",
        answer: "Penguins have feathers, two wings, and two short legs.",
        exampleVi: "Chim cánh cụt có những bộ phận gì vậy Mai? - Chim cánh cụt có lông vũ, hai cánh và hai chân ngắn.",
        visualKey: "animal_penguin",
      },
      {
        pattern: "What's your favorite wild animal? - My favorite animal is the (dolphin).",
        usageVi: "Nói về loài động vật hoang dã yêu thích",
        question: "What animals do you like at the zoo, Lucy?",
        answer: "I really like dolphins because they are smart and friendly.",
        exampleVi: "Bạn thích loài vật nào ở sở thú vậy Lucy? - Mình rất thích cá heo vì chúng thông minh và thân thiện.",
        visualKey: "animal_dolphin",
      },
    ],
  },
  {
    id: "ss-g4-u2",
    bookId: "smart-start",
    grade: 4,
    semester: 1,
    unitNumber: 2,
    title: "Unit 2: What I Can Do",
    topicVi: "Năng khiếu, kỹ năng âm nhạc và nấu nướng",
    phonicsFocus: ["/pl/ - pl (play)", "/kl/ - cl (climb)"],
    vocabulary: [
      {
        word: "play the keyboard",
        meaningVi: "chơi đàn phím điện tử",
        category: "hobbies_sports",
        phonics: "/pleɪ ðə ˈkiːbɔːrd/",
        visualKey: "skill_play_keyboard",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling child playing an electronic musical keyboard, isolated on a pure white background",
      },
      {
        word: "play the guitar",
        meaningVi: "chơi đàn ghi-ta",
        category: "hobbies_sports",
        phonics: "/pleɪ ðə ɡɪˈtɑːr/",
        visualKey: "skill_play_guitar",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy kid strumming a wooden acoustic guitar, isolated on a pure white background",
      },
      {
        word: "do gymnastics",
        meaningVi: "tập thể dục dụng cụ",
        category: "hobbies_sports",
        phonics: "/duː dʒɪmˈnæstɪks/",
        visualKey: "skill_gymnastics",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sporty girl in sportswear doing a graceful gymnastics pose with a ribbon, isolated on a pure white background",
      },
      {
        word: "climb a tree",
        meaningVi: "trèo cây",
        category: "actions",
        phonics: "/klaɪm ə triː/",
        visualKey: "skill_climb_tree",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an agile boy climbing onto a sturdy low tree branch, isolated on a pure white background",
      },
      {
        word: "make salad",
        meaningVi: "làm món rau trộn",
        category: "actions",
        phonics: "/meɪk ˈsæləd/",
        visualKey: "skill_make_salad",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a young chef tossing fresh green lettuce and tomatoes in a bowl, isolated on a pure white background",
      },
      {
        word: "bake cupcakes",
        meaningVi: "nướng bánh cupcake",
        category: "actions",
        phonics: "/beɪk ˈkʌpkeɪks/",
        visualKey: "skill_bake_cupcakes",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling girl wearing an apron holding a tray of freshly baked cupcakes, isolated on a pure white background",
      },
      {
        word: "act",
        meaningVi: "diễn kịch",
        category: "hobbies_sports",
        phonics: "/ækt/",
        visualKey: "skill_act",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child on a mini stage wearing a crown performing in a school play, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "I can (play the keyboard), but I can't (play the guitar).",
        usageVi: "Nói về việc em biết làm và chưa biết làm",
        question: "What musical instruments can you play, Mai?",
        answer: "I can play the keyboard, but I can't play the guitar.",
        exampleVi: "Bạn biết chơi nhạc cụ nào vậy Mai? - Mình biết chơi đàn phím điện tử, nhưng không biết chơi đàn ghi-ta.",
        visualKey: "skill_play_keyboard",
      },
      {
        pattern: "Can (Lucy) (do gymnastics)? - Yes, she can. / No, she can't.",
        usageVi: "Hỏi về khả năng của một người bạn hoặc thành viên gia đình",
        question: "Can Tom bake cupcakes, Lucy?",
        answer: "No, he can't, but he can make salad!",
        exampleVi: "Tom có biết nướng bánh cupcake không Lucy? - Anh ấy không biết, nhưng anh ấy biết làm món rau trộn!",
        visualKey: "skill_make_salad",
      },
      {
        pattern: "What can your friends do? - They can (act) and (sing).",
        usageVi: "Hỏi nhóm bạn có thể làm được những hoạt động gì",
        question: "What can Jill and Nick do for the school show?",
        answer: "They can act in a play and play the guitar.",
        exampleVi: "Jill và Nick có thể làm gì cho buổi biểu diễn của trường? - Các bạn ấy có thể diễn kịch và chơi đàn ghi-ta.",
        visualKey: "skill_act",
      },
    ],
  },
  {
    id: "ss-g4-u3",
    bookId: "smart-start",
    grade: 4,
    semester: 1,
    unitNumber: 3,
    title: "Unit 3: Weather",
    topicVi: "Thời tiết, trang phục và hoạt động ngoài trời",
    phonicsFocus: ["/sn/ - sn (snowy)", "/kl/ - cl (cloudy)"],
    vocabulary: [
      {
        word: "sunny",
        meaningVi: "trời nắng",
        category: "weather",
        phonics: "/ˈsʌni/",
        visualKey: "weather_sunny",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright smiling golden sun with warm rays, isolated on a pure white background",
      },
      {
        word: "rainy",
        meaningVi: "trời mưa",
        category: "weather",
        phonics: "/ˈreɪni/",
        visualKey: "weather_rainy",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a soft blue raincloud dropping gentle raindrops, isolated on a pure white background",
      },
      {
        word: "snowy",
        meaningVi: "trời có tuyết rơi",
        category: "weather",
        phonics: "/ˈsnoʊi/",
        visualKey: "weather_snowy",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a winter cloud with delicate light-blue snowflakes falling, isolated on a pure white background",
      },
      {
        word: "windy",
        meaningVi: "trời nhiều gió",
        category: "weather",
        phonics: "/ˈwɪndi/",
        visualKey: "weather_windy",
        imagePrompt:
          "Cute flat vector primary textbook clipart of swirling breeze lines blowing colorful leaves, isolated on a pure white background",
      },
      {
        word: "cloudy",
        meaningVi: "trời nhiều mây",
        category: "weather",
        phonics: "/ˈklaʊdi/",
        visualKey: "weather_cloudy",
        imagePrompt:
          "Cute flat vector primary textbook clipart of fluffy white and soft-gray clouds overlapping, isolated on a pure white background",
      },
      {
        word: "foggy",
        meaningVi: "trời có sương mù",
        category: "weather",
        phonics: "/ˈfɒɡi/",
        visualKey: "weather_foggy",
        imagePrompt:
          "Cute flat vector primary textbook clipart of misty horizontal fog layers around a pine tree, isolated on a pure white background",
      },
      {
        word: "raincoat",
        meaningVi: "áo mưa",
        category: "clothes",
        phonics: "/ˈreɪnkoʊt/",
        visualKey: "clothes_raincoat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright yellow hooded kids raincoat, isolated on a pure white background",
      },
      {
        word: "sunglasses",
        meaningVi: "kính râm",
        category: "clothes",
        phonics: "/ˈsʌnɡlæsɪz/",
        visualKey: "clothes_sunglasses",
        imagePrompt:
          "Cute flat vector primary textbook clipart of cool red-framed kids sunglasses, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What's the weather like today? - It's (sunny) and (windy).",
        usageVi: "Hỏi và miêu tả thời tiết hôm nay",
        question: "What's the weather like today, Tom?",
        answer: "It's sunny and windy. It's great for flying a kite!",
        exampleVi: "Thời tiết hôm nay thế nào vậy Tom? - Trời nắng và có gió. Rất tuyệt để thả diều đấy!",
        visualKey: "weather_sunny",
      },
      {
        pattern: "Would you like to (have a picnic) with me? - Yes, I'd love to. / No, thanks.",
        usageVi: "Mời bạn cùng tham gia một hoạt động theo thời tiết",
        question: "It's sunny today, Mai. Would you like to have a picnic with me?",
        answer: "Yes, I'd love to! Let's invite Lucy too.",
        exampleVi: "Hôm nay trời nắng đẹp quá Mai. Bạn có muốn đi dã ngoại cùng mình không? - Có, mình thích lắm! Chúng mình rủ thêm Lucy nhé.",
        visualKey: "weather_cloudy",
      },
      {
        pattern: "Bring your (raincoat) because it's (rainy) today.",
        usageVi: "Khuyên mang theo vật dụng phù hợp với thời tiết",
        question: "Mom, I'm going to school now!",
        answer: "Bring your raincoat, Ben, because it's rainy today.",
        exampleVi: "Mẹ ơi, con đi học bây giờ đây ạ! - Con nhớ mang theo áo mưa nhé Ben, vì hôm nay trời mưa đấy.",
        visualKey: "clothes_raincoat",
      },
    ],
  },
  {
    id: "ss-g4-u4",
    bookId: "smart-start",
    grade: 4,
    semester: 1,
    unitNumber: 4,
    title: "Unit 4: Activities",
    topicVi: "Hoạt động giải trí cùng bạn bè",
    phonicsFocus: ["/sk/ - sk (skate)", "/tʃ/ - ch (chess)"],
    vocabulary: [
      {
        word: "play a board game",
        meaningVi: "chơi cờ bàn (board game)",
        category: "hobbies_sports",
        phonics: "/pleɪ ə ˈbɔːrd ɡeɪm/",
        visualKey: "activity_board_game",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful tabletop board game with pawns and dice, isolated on a pure white background",
      },
      {
        word: "do a puzzle",
        meaningVi: "chơi ghép hình",
        category: "hobbies_sports",
        phonics: "/duː ə ˈpʌzl/",
        visualKey: "activity_puzzle",
        imagePrompt:
          "Cute flat vector primary textbook clipart of four colorful interlocking jigsaw puzzle pieces, isolated on a pure white background",
      },
      {
        word: "read a comic book",
        meaningVi: "đọc truyện tranh",
        category: "hobbies_sports",
        phonics: "/riːd ə ˈkɒmɪk bʊk/",
        visualKey: "activity_comic_book",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an open colorful superhero comic book with speech bubbles, isolated on a pure white background",
      },
      {
        word: "take photos",
        meaningVi: "chụp ảnh",
        category: "hobbies_sports",
        phonics: "/teɪk ˈfoʊtoʊz/",
        visualKey: "activity_take_photos",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pastel blue compact kids camera with flash star, isolated on a pure white background",
      },
      {
        word: "play video games",
        meaningVi: "chơi trò chơi điện tử",
        category: "hobbies_sports",
        phonics: "/pleɪ ˈvɪdioʊ ɡeɪmz/",
        visualKey: "activity_video_games",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful handheld game controller, isolated on a pure white background",
      },
      {
        word: "do martial arts",
        meaningVi: "tập võ thuật",
        category: "hobbies_sports",
        phonics: "/duː ˈmɑːrʃl ɑːrts/",
        visualKey: "activity_martial_arts",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling kid in a white karate uniform and belt practicing martial arts, isolated on a pure white background",
      },
      {
        word: "play chess",
        meaningVi: "chơi cờ vua",
        category: "hobbies_sports",
        phonics: "/pleɪ tʃes/",
        visualKey: "activity_play_chess",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a chessboard with cute wooden king, knight, and rook pieces, isolated on a pure white background",
      },
      {
        word: "play table tennis",
        meaningVi: "chơi bóng bàn",
        category: "hobbies_sports",
        phonics: "/pleɪ ˈteɪbl ˈtenɪs/",
        visualKey: "activity_table_tennis",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two red-and-black ping pong paddles and a white ball, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Are you (reading a comic book)? - Yes, I am. / No, I'm not.",
        usageVi: "Hỏi bạn đang làm hoạt động gì ngay lúc này",
        question: "Are you doing a puzzle, Jill?",
        answer: "No, I'm not. I'm reading a comic book.",
        exampleVi: "Bạn đang chơi ghép hình à Jill? - Không phải, mình đang đọc truyện tranh.",
        visualKey: "activity_comic_book",
      },
      {
        pattern: "What are (Tom and Alfie) doing? - They're (playing chess).",
        usageVi: "Hỏi nhiều người đang cùng nhau làm gì",
        question: "What are Tom and Alfie doing in the living room?",
        answer: "They're playing a board game together.",
        exampleVi: "Tom và Alfie đang làm gì trong phòng khách vậy? - Hai bạn ấy đang cùng nhau chơi cờ bàn.",
        visualKey: "activity_board_game",
      },
      {
        pattern: "Is (Nick) (doing martial arts)? - Yes, he is. / No, he isn't.",
        usageVi: "Xác nhận hoạt động đang diễn ra của một người bạn",
        question: "Is Nick playing video games at the moment?",
        answer: "No, he isn't. He's playing table tennis at the club.",
        exampleVi: "Lúc này Nick đang chơi điện tử phải không? - Không đâu. Cậu ấy đang chơi bóng bàn ở câu lạc bộ.",
        visualKey: "activity_table_tennis",
      },
    ],
  },
  {
    id: "ss-g4-u5",
    bookId: "smart-start",
    grade: 4,
    semester: 2,
    unitNumber: 5,
    title: "Unit 5: Getting Around",
    topicVi: "Biển báo giao thông, hỏi đường và phương tiện công cộng",
    phonicsFocus: ["/tr/ - tr (traffic)", "/br/ - br (bridge)"],
    vocabulary: [
      {
        word: "turn left",
        meaningVi: "rẽ trái",
        category: "actions",
        phonics: "/tɜːrn left/",
        visualKey: "sign_turn_left",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a blue circular road sign with a crisp white left-turn arrow, isolated on a pure white background",
      },
      {
        word: "turn right",
        meaningVi: "rẽ phải",
        category: "actions",
        phonics: "/tɜːrn raɪt/",
        visualKey: "sign_turn_right",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a blue circular road sign with a crisp white right-turn arrow, isolated on a pure white background",
      },
      {
        word: "go straight",
        meaningVi: "đi thẳng",
        category: "actions",
        phonics: "/ɡoʊ streɪt/",
        visualKey: "sign_go_straight",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a blue road sign with a white straight-ahead upward arrow, isolated on a pure white background",
      },
      {
        word: "traffic lights",
        meaningVi: "đèn tín hiệu giao thông",
        category: "transport",
        phonics: "/ˈtræfɪk laɪts/",
        visualKey: "street_traffic_lights",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a street traffic light pole glowing red, yellow, and green, isolated on a pure white background",
      },
      {
        word: "bridge",
        meaningVi: "cây cầu",
        category: "places",
        phonics: "/brɪdʒ/",
        visualKey: "place_bridge",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a small stone arch bridge crossing a blue stream, isolated on a pure white background",
      },
      {
        word: "corner",
        meaningVi: "góc đường",
        category: "places",
        phonics: "/ˈkɔːrnər/",
        visualKey: "place_corner",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a neat city street corner sidewalk with a lamppost, isolated on a pure white background",
      },
      {
        word: "opposite",
        meaningVi: "đối diện",
        category: "places",
        phonics: "/ˈɒpəzɪt/",
        visualKey: "prep_opposite",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two small shops facing each other across a street with double arrow, isolated on a pure white background",
      },
      {
        word: "subway",
        meaningVi: "tàu điện ngầm",
        category: "transport",
        phonics: "/ˈsʌbweɪ/",
        visualKey: "transport_subway",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sleek modern silver-and-blue metro subway train, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What does that sign mean? - It means \"(do not enter)\".",
        usageVi: "Hỏi và giải thích ý nghĩa biển báo giao thông",
        question: "What does that blue sign mean, Mr Brown?",
        answer: "It means \"turn left\", Tom.",
        exampleVi: "Biển báo màu xanh kia có nghĩa là gì vậy bố Brown? - Nó có nghĩa là \"rẽ trái\" đấy Tom.",
        visualKey: "sign_turn_left",
      },
      {
        pattern: "How do I get to the (bookstore)? - (Go straight), then (turn right) at the (traffic lights).",
        usageVi: "Hỏi và chỉ đường đến một địa điểm trong thành phố",
        question: "Excuse me, Mai. How do I get to the library?",
        answer: "Go straight over the bridge, then turn right at the traffic lights. It's opposite the park.",
        exampleVi: "Xin lỗi Mai, mình đi đến thư viện bằng đường nào? - Bạn đi thẳng qua cầu, sau đó rẽ phải ở đèn giao thông. Nó nằm đối diện công viên.",
        visualKey: "street_traffic_lights",
      },
      {
        pattern: "How do you go to the (supermarket)? - I go by (subway) / (on foot).",
        usageVi: "Hỏi phương tiện di chuyển quanh thành phố",
        question: "How do you go to the bookstore, Lucy?",
        answer: "It's near my house, so I go there on foot.",
        exampleVi: "Bạn đi đến nhà sách bằng gì vậy Lucy? - Nó ở gần nhà mình nên mình đi bộ đến đó.",
        visualKey: "transport_subway",
      },
    ],
  },
  {
    id: "ss-g4-u6",
    bookId: "smart-start",
    grade: 4,
    semester: 2,
    unitNumber: 6,
    title: "Unit 6: Describing People",
    topicVi: "Miêu tả vóc dáng, mái tóc và khuôn mặt",
    phonicsFocus: ["/str/ - str (strong, straight)", "/sl/ - sl (slim)"],
    vocabulary: [
      {
        word: "tall",
        meaningVi: "cao",
        category: "adjectives",
        phonics: "/tɔːl/",
        visualKey: "appearance_tall",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a tall smiling teenager next to a height ruler, isolated on a pure white background",
      },
      {
        word: "slim",
        meaningVi: "thon gọn, mảnh khảnh",
        category: "adjectives",
        phonics: "/slɪm/",
        visualKey: "appearance_slim",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a fit slim cheerful woman jogging, isolated on a pure white background",
      },
      {
        word: "strong",
        meaningVi: "khỏe mạnh",
        category: "adjectives",
        phonics: "/strɒŋ/",
        visualKey: "appearance_strong",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a strong sporty boy flexing arm playfully, isolated on a pure white background",
      },
      {
        word: "curly",
        meaningVi: "(tóc) xoăn",
        category: "adjectives",
        phonics: "/ˈkɜːrli/",
        visualKey: "hair_curly",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy child with bouncy curly brown hair, isolated on a pure white background",
      },
      {
        word: "straight",
        meaningVi: "(tóc) thẳng",
        category: "adjectives",
        phonics: "/streɪt/",
        visualKey: "hair_straight",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling girl with long straight black hair, isolated on a pure white background",
      },
      {
        word: "mustache",
        meaningVi: "ria mép",
        category: "body_parts",
        phonics: "/ˈmʌstæʃ/",
        visualKey: "face_mustache",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly uncle with a neat brown mustache smiling, isolated on a pure white background",
      },
      {
        word: "beard",
        meaningVi: "râu quai nón, râu cằm",
        category: "body_parts",
        phonics: "/bɪrd/",
        visualKey: "face_beard",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful man with a neat full brown beard, isolated on a pure white background",
      },
      {
        word: "handsome",
        meaningVi: "đẹp trai",
        category: "adjectives",
        phonics: "/ˈhænsəm/",
        visualKey: "appearance_handsome",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a neat handsome young man in a smart shirt smiling, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What does your (father) look like? - He's (tall) and (slim).",
        usageVi: "Hỏi và miêu tả ngoại hình chung của một người",
        question: "What does your uncle look like, Nick?",
        answer: "He's tall and strong, and he has a beard.",
        exampleVi: "Chú của bạn trông như thế nào vậy Nick? - Chú ấy cao, khỏe mạnh và có râu cằm.",
        visualKey: "face_beard",
      },
      {
        pattern: "Does your (sister) have (long, straight) hair? - Yes, she does. / No, she doesn't.",
        usageVi: "Hỏi chi tiết về kiểu tóc hoặc đặc điểm khuôn mặt",
        question: "Does Mai have curly hair, Jill?",
        answer: "No, she doesn't. She has long, straight, black hair.",
        exampleVi: "Mai có mái tóc xoăn phải không Jill? - Không phải. Bạn ấy có mái tóc đen, dài và thẳng.",
        visualKey: "hair_straight",
      },
    ],
  },
  {
    id: "ss-g4-u7",
    bookId: "smart-start",
    grade: 4,
    semester: 2,
    unitNumber: 7,
    title: "Unit 7: My Family",
    topicVi: "Nghề nghiệp, nơi làm việc của bố mẹ và việc nhà",
    phonicsFocus: ["/ɑːr/ - ar (farmer)", "/ɜːr/ - er (worker)"],
    vocabulary: [
      {
        word: "cashier",
        meaningVi: "nhân viên thu ngân",
        category: "jobs",
        phonics: "/kæˈʃɪr/",
        visualKey: "job_cashier",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly supermarket cashier standing at a checkout register, isolated on a pure white background",
      },
      {
        word: "doctor",
        meaningVi: "bác sĩ",
        category: "jobs",
        phonics: "/ˈdɒktər/",
        visualKey: "job_doctor",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a kind female doctor wearing a white coat and stethoscope, isolated on a pure white background",
      },
      {
        word: "office worker",
        meaningVi: "nhân viên văn phòng",
        category: "jobs",
        phonics: "/ˈɒfɪs ˈwɜːrkər/",
        visualKey: "job_office_worker",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling office worker working on a laptop at a desk, isolated on a pure white background",
      },
      {
        word: "factory worker",
        meaningVi: "công nhân nhà máy",
        category: "jobs",
        phonics: "/ˈfæktri ˈwɜːrkər/",
        visualKey: "job_factory_worker",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a factory worker wearing a yellow safety hard hat and blue overalls, isolated on a pure white background",
      },
      {
        word: "farmer",
        meaningVi: "nông dân",
        category: "jobs",
        phonics: "/ˈfɑːrmər/",
        visualKey: "job_farmer",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful farmer in a straw hat holding a basket of vegetables, isolated on a pure white background",
      },
      {
        word: "waiter",
        meaningVi: "nhân viên phục vụ bàn",
        category: "jobs",
        phonics: "/ˈweɪtər/",
        visualKey: "job_waiter",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a polite waiter in an apron carrying a serving tray, isolated on a pure white background",
      },
      {
        word: "set the table",
        meaningVi: "dọn bàn ăn",
        category: "daily_routines",
        phonics: "/set ðə ˈteɪbl/",
        visualKey: "chore_set_table",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a helpful child placing plates and spoons neatly on a dining table, isolated on a pure white background",
      },
      {
        word: "water the plants",
        meaningVi: "tưới cây",
        category: "daily_routines",
        phonics: "/ˈwɔːtər ðə plænts/",
        visualKey: "chore_water_plants",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy kid watering potted flowers with a green watering can, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What does your (mother) do? - She's a (doctor).",
        usageVi: "Hỏi nghề nghiệp của các thành viên trong gia đình",
        question: "What does your father do, Mai?",
        answer: "He's an office worker, and my mother is a doctor.",
        exampleVi: "Bố của bạn làm nghề gì vậy Mai? - Bố mình là nhân viên văn phòng, còn mẹ mình là bác sĩ.",
        visualKey: "job_doctor",
      },
      {
        pattern: "Where does your (uncle) work? - He works at a (hospital / farm / store).",
        usageVi: "Hỏi về nơi làm việc của người thân",
        question: "Where does your aunt work, Lucy?",
        answer: "She's a cashier. She works at a big supermarket.",
        exampleVi: "Dì của bạn làm việc ở đâu vậy Lucy? - Dì ấy là thu ngân. Dì ấy làm việc ở một siêu thị lớn.",
        visualKey: "job_cashier",
      },
      {
        pattern: "How do you help at home? - I (set the table) and (water the plants).",
        usageVi: "Kể về những công việc nhà em phụ giúp bố mẹ",
        question: "How do you and Lucy help at home, Tom?",
        answer: "I water the plants, and Lucy sets the table before dinner.",
        exampleVi: "Bạn và Lucy phụ giúp việc nhà như thế nào vậy Tom? - Mình tưới cây, còn Lucy dọn bàn ăn trước bữa tối.",
        visualKey: "chore_water_plants",
      },
    ],
  },
  {
    id: "ss-g4-u8",
    bookId: "smart-start",
    grade: 4,
    semester: 2,
    unitNumber: 8,
    title: "Unit 8: My Friends and I",
    topicVi: "Bạn bè, tính cách, môn học và địa điểm đã đi qua",
    phonicsFocus: ["/fr/ - fr (friendly)", "/m/ - m (museum)"],
    vocabulary: [
      {
        word: "friendly",
        meaningVi: "thân thiện, hòa đồng",
        category: "adjectives",
        phonics: "/ˈfrendli/",
        visualKey: "trait_friendly",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two smiling kids waving and shaking hands warmly, isolated on a pure white background",
      },
      {
        word: "helpful",
        meaningVi: "hay giúp đỡ người khác",
        category: "adjectives",
        phonics: "/ˈhelpfl/",
        visualKey: "trait_helpful",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a kind schoolgirl helping a classmate carry books, isolated on a pure white background",
      },
      {
        word: "funny",
        meaningVi: "vui tính, hài hước",
        category: "adjectives",
        phonics: "/ˈfʌni/",
        visualKey: "trait_funny",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful boy telling a joke making friends laugh, isolated on a pure white background",
      },
      {
        word: "intelligent",
        meaningVi: "thông minh, sáng dạ",
        category: "adjectives",
        phonics: "/ɪnˈtelɪdʒənt/",
        visualKey: "trait_intelligent",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright student holding a book with a glowing lightbulb idea icon, isolated on a pure white background",
      },
      {
        word: "movie theater",
        meaningVi: "rạp chiếu phim",
        category: "places",
        phonics: "/ˈmuːvi ˈθiːətər/",
        visualKey: "place_movie_theater",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful cinema entrance with popcorn and film reel sign, isolated on a pure white background",
      },
      {
        word: "museum",
        meaningVi: "viện bảo tàng",
        category: "places",
        phonics: "/mjuˈziːəm/",
        visualKey: "place_museum",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a classic museum building with stone pillars and dinosaur banner, isolated on a pure white background",
      },
      {
        word: "amusement park",
        meaningVi: "công viên giải trí",
        category: "places",
        phonics: "/əˈmjuːzmənt pɑːrk/",
        visualKey: "place_amusement_park",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful Ferris wheel and carousel at an amusement park, isolated on a pure white background",
      },
      {
        word: "exciting",
        meaningVi: "thú vị, hào hứng",
        category: "adjectives",
        phonics: "/ɪkˈsaɪtɪŋ/",
        visualKey: "adj_exciting",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two thrilled kids cheering with stars around them, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What's (Mai) like? - She's (friendly) and (helpful).",
        usageVi: "Hỏi và miêu tả tính cách của bạn bè ở trường",
        question: "What's your best friend Alfie like, Tom?",
        answer: "He's very funny, friendly, and intelligent!",
        exampleVi: "Người bạn thân Alfie của bạn có tính cách thế nào vậy Tom? - Cậu ấy rất vui tính, thân thiện và thông minh!",
        visualKey: "trait_friendly",
      },
      {
        pattern: "Where were you (yesterday)? - I was at the (museum). It was (exciting).",
        usageVi: "Kể về nơi em đã đến trong quá khứ và cảm nhận",
        question: "Where were you last Saturday, Jill?",
        answer: "I was at the amusement park with Lucy. It was really exciting!",
        exampleVi: "Thứ Bảy tuần trước bạn đã ở đâu vậy Jill? - Mình đã ở công viên giải trí cùng Lucy. Ở đó thật sự rất thú vị!",
        visualKey: "place_amusement_park",
      },
      {
        pattern: "Were you at the (movie theater) last night? - Yes, we were. / No, we weren't.",
        usageVi: "Hỏi xác nhận bạn có ở địa điểm nào đó hôm qua không",
        question: "Were you and Nick at the movie theater last night?",
        answer: "No, we weren't. We were at the museum for our school project.",
        exampleVi: "Tối qua bạn và Nick có ở rạp chiếu phim không? - Không đâu. Chúng mình đã ở viện bảo tàng để làm dự án ở trường.",
        visualKey: "place_museum",
      },
    ],
  },

  // ============================================================================
  // GRADE 5 — SEMESTER 1 (Units 1–4) & SEMESTER 2 (Units 5–8)
  // ============================================================================
  {
    id: "ss-g5-u1",
    bookId: "smart-start",
    grade: 5,
    semester: 1,
    unitNumber: 1,
    title: "Unit 1: School",
    topicVi: "Môn học yêu thích, lý do và mức độ thường xuyên",
    phonicsFocus: ["/st/ - st (history)", "/s/ - sc (science)", "Trọng âm danh từ 2–3 âm tiết"],
    vocabulary: [
      {
        word: "geography",
        meaningVi: "môn Địa lý",
        category: "school_things",
        phonics: "/dʒiˈɒɡrəfi/",
        visualKey: "subject_geography",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful spinning desktop world globe and compass, isolated on a pure white background",
      },
      {
        word: "history",
        meaningVi: "môn Lịch sử",
        category: "school_things",
        phonics: "/ˈhɪstri/",
        visualKey: "subject_history",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an ancient scroll parchment and bronze hourglass, isolated on a pure white background",
      },
      {
        word: "science",
        meaningVi: "môn Khoa học",
        category: "school_things",
        phonics: "/ˈsaɪəns/",
        visualKey: "subject_science",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a microscope and colorful glass science flasks, isolated on a pure white background",
      },
      {
        word: "I.T.",
        meaningVi: "môn Tin học",
        category: "school_things",
        phonics: "/ˌaɪ ˈtiː/",
        visualKey: "subject_it",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright desktop computer monitor showing coding blocks, isolated on a pure white background",
      },
      {
        word: "ethics",
        meaningVi: "môn Đạo đức",
        category: "school_things",
        phonics: "/ˈeθɪks/",
        visualKey: "subject_ethics",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a textbook with a warm pink heart and helping hands emblem, isolated on a pure white background",
      },
      {
        word: "doing experiments",
        meaningVi: "làm thí nghiệm khoa học",
        category: "actions",
        phonics: "/ˈduːɪŋ ɪkˈsperɪmənts/",
        visualKey: "action_experiments",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a young student in safety goggles pouring colorful liquid into a beaker, isolated on a pure white background",
      },
      {
        word: "solving problems",
        meaningVi: "giải toán, giải quyết vấn đề",
        category: "actions",
        phonics: "/ˈsɒlvɪŋ ˈprɒbləmz/",
        visualKey: "action_solving_problems",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a student solving a math equation on a green chalkboard, isolated on a pure white background",
      },
      {
        word: "learning languages",
        meaningVi: "học ngoại ngữ",
        category: "actions",
        phonics: "/ˈlɜːrnɪŋ ˈlæŋɡwɪdʒɪz/",
        visualKey: "action_learning_languages",
        imagePrompt:
          "Cute flat vector primary textbook clipart of happy kids with speech bubbles saying Hello and Xin chao, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Which subject do you like? - I like (science).",
        usageVi: "Hỏi bạn yêu thích môn học nào ở lớp 5",
        question: "Which subject do you like best, Mai?",
        answer: "I like science and I.T.",
        exampleVi: "Bạn thích môn học nào nhất vậy Mai? - Mình thích môn Khoa học và Tin học.",
        visualKey: "subject_science",
      },
      {
        pattern: "Why do you like (science)? - Because I like (doing experiments).",
        usageVi: "Giải thích lý do yêu thích một môn học",
        question: "Why do you like English, Tom?",
        answer: "Because I like learning languages and reading stories.",
        exampleVi: "Tại sao bạn thích môn Tiếng Anh vậy Tom? - Bởi vì mình thích học ngoại ngữ và đọc truyện.",
        visualKey: "action_learning_languages",
      },
      {
        pattern: "I (always / usually / often / sometimes) (use computers) in (I.T.) class.",
        usageVi: "Diễn tả mức độ thường xuyên của hoạt động học tập",
        question: "What do you do in science class, Alfie?",
        answer: "We usually read books, and we often do experiments!",
        exampleVi: "Các bạn làm gì trong giờ Khoa học vậy Alfie? - Chúng mình thường đọc sách, và hay làm thí nghiệm nữa!",
        visualKey: "action_experiments",
      },
    ],
  },
  {
    id: "ss-g5-u2",
    bookId: "smart-start",
    grade: 5,
    semester: 1,
    unitNumber: 2,
    title: "Unit 2: Holidays",
    topicVi: "Ngày lễ trong năm và hoạt động chuẩn bị lễ hội",
    phonicsFocus: ["/kr/ - chr (Christmas)", "/pr/ - pr (present)", "Ngữ điệu câu yêu cầu lịch sự"],
    vocabulary: [
      {
        word: "Lunar New Year",
        meaningVi: "Tết Nguyên đán",
        category: "festivals",
        phonics: "/ˌluːnər ˌnuː ˈjɪr/",
        visualKey: "holiday_lunar_new_year",
        imagePrompt:
          "Cute flat vector primary textbook clipart of yellow apricot blossoms, red lanterns, and banh chung for Tet, isolated on a pure white background",
      },
      {
        word: "Children's Day",
        meaningVi: "Ngày Quốc tế Thiếu nhi (1/6)",
        category: "festivals",
        phonics: "/ˈtʃɪldrənz deɪ/",
        visualKey: "holiday_childrens_day",
        imagePrompt:
          "Cute flat vector primary textbook clipart of happy kids holding colorful balloons and a June 1 banner, isolated on a pure white background",
      },
      {
        word: "Teachers' Day",
        meaningVi: "Ngày Nhà giáo Việt Nam (20/11)",
        category: "festivals",
        phonics: "/ˈtiːtʃərz deɪ/",
        visualKey: "holiday_teachers_day",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bouquet of fresh flowers and a thank-you card for a teacher, isolated on a pure white background",
      },
      {
        word: "Christmas",
        meaningVi: "Lễ Giáng sinh",
        category: "festivals",
        phonics: "/ˈkrɪsməs/",
        visualKey: "holiday_christmas",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a decorated green Christmas tree topped with a golden star, isolated on a pure white background",
      },
      {
        word: "watch fireworks",
        meaningVi: "xem pháo hoa",
        category: "actions",
        phonics: "/wɒtʃ ˈfaɪərwɜːrks/",
        visualKey: "fest_watch_fireworks",
        imagePrompt:
          "Cute flat vector primary textbook clipart of bright colorful fireworks sparkling joyfully, isolated on a pure white background",
      },
      {
        word: "give lucky money",
        meaningVi: "mừng tuổi, trao lì xì",
        category: "actions",
        phonics: "/ɡɪv ˈlʌki ˈmʌni/",
        visualKey: "fest_lucky_money",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two festive red and gold Vietnamese lucky money envelopes, isolated on a pure white background",
      },
      {
        word: "wrap the presents",
        meaningVi: "gói quà",
        category: "actions",
        phonics: "/ræp ðə ˈpreznts/",
        visualKey: "fest_wrap_presents",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful gift boxes tied neatly with satin ribbons, isolated on a pure white background",
      },
      {
        word: "blow up the balloons",
        meaningVi: "thổi bóng bay",
        category: "actions",
        phonics: "/bloʊ ʌp ðə bəˈluːnz/",
        visualKey: "fest_blow_balloons",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful boy inflating colorful party balloons, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What's your favorite holiday? - It's (Lunar New Year). / When's (Teachers' Day)? - It's on (November twentieth).",
        usageVi: "Hỏi về ngày lễ yêu thích và ngày tháng diễn ra",
        question: "When's Teachers' Day in Vietnam, Mai?",
        answer: "It's on November twentieth. It's one of my favorite days!",
        exampleVi: "Ngày Nhà giáo ở Việt Nam là khi nào vậy Mai? - Đó là ngày 20 tháng 11. Đó là một trong những ngày mình yêu thích nhất!",
        visualKey: "holiday_teachers_day",
      },
      {
        pattern: "Could you (blow up the balloons)? - Yes, sure.",
        usageVi: "Nhờ bạn bè hoặc người thân phụ chuẩn bị bữa tiệc một cách lịch sự",
        question: "Could you wrap the presents, Lucy?",
        answer: "Yes, sure! And Tom can blow up the balloons.",
        exampleVi: "Em có thể gói những món quà này giúp anh được không Lucy? - Vâng, chắc chắn rồi! Còn anh Tom thổi bóng bay nhé.",
        visualKey: "fest_wrap_presents",
      },
      {
        pattern: "What do people do to celebrate (Lunar New Year)? - They (watch fireworks) and (give lucky money).",
        usageVi: "Kể về các phong tục truyền thống trong dịp lễ",
        question: "What do people do to celebrate Lunar New Year, Mai?",
        answer: "They clean their houses, watch the lion dance, and give lucky money to children.",
        exampleVi: "Mọi người thường làm gì để đón Tết Nguyên đán vậy Mai? - Mọi người dọn dẹp nhà cửa, xem múa lân và lì xì cho trẻ em.",
        visualKey: "fest_lucky_money",
      },
    ],
  },
  {
    id: "ss-g5-u3",
    bookId: "smart-start",
    grade: 5,
    semester: 1,
    unitNumber: 3,
    title: "Unit 3: My Friends and I",
    topicVi: "Hoạt động cùng bạn bè và kỷ niệm tuần trước",
    phonicsFocus: ["Phát âm đuôi -ed: /ɪd/, /t/, /d/ (planted, baked, stayed)", "/sl/ - sl (slowly)"],
    vocabulary: [
      {
        word: "slowly",
        meaningVi: "một cách chậm rãi",
        category: "adjectives",
        phonics: "/ˈsloʊli/",
        visualKey: "adv_slowly",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute smiling green turtle walking slowly, isolated on a pure white background",
      },
      {
        word: "well",
        meaningVi: "giỏi, tốt, hay",
        category: "adjectives",
        phonics: "/wel/",
        visualKey: "adv_well",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a talented girl singing melodiously with a gold star badge, isolated on a pure white background",
      },
      {
        word: "delicious",
        meaningVi: "thơm ngon",
        category: "adjectives",
        phonics: "/dɪˈlɪʃəs/",
        visualKey: "adj_delicious",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy child smiling over a steaming plate of tasty pastries, isolated on a pure white background",
      },
      {
        word: "visit my grandparents",
        meaningVi: "thăm ông bà",
        category: "daily_routines",
        phonics: "/ˈvɪzɪt maɪ ˈɡrænperənts/",
        visualKey: "past_visit_grandparents",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two children hugging their smiling grandparents at the front door, isolated on a pure white background",
      },
      {
        word: "plant some flowers",
        meaningVi: "trồng hoa",
        category: "actions",
        phonics: "/plænt sʌm ˈflaʊərz/",
        visualKey: "past_plant_flowers",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a boy kneeling in garden soil planting colorful flowers with a trowel, isolated on a pure white background",
      },
      {
        word: "go camping",
        meaningVi: "đi cắm trại",
        category: "hobbies_sports",
        phonics: "/ɡoʊ ˈkæmpɪŋ/",
        visualKey: "hobby_go_camping",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an orange camping tent beside pine trees and a safe lantern, isolated on a pure white background",
      },
      {
        word: "go bowling",
        meaningVi: "đi chơi bowling",
        category: "hobbies_sports",
        phonics: "/ɡoʊ ˈboʊlɪŋ/",
        visualKey: "hobby_go_bowling",
        imagePrompt:
          "Cute flat vector primary textbook clipart of white red-striped bowling pins and a shiny blue bowling ball, isolated on a pure white background",
      },
      {
        word: "make paper crafts",
        meaningVi: "làm đồ thủ công bằng giấy",
        category: "hobbies_sports",
        phonics: "/meɪk ˈpeɪpər kræfts/",
        visualKey: "hobby_paper_crafts",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful origami paper cranes, safety scissors, and colored paper, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "(Tom) runs (fast), and (Lucy) sings (very well).",
        usageVi: "Dùng trạng từ chỉ cách thức để khen ngợi kỹ năng của bạn bè",
        question: "How does Jill paint, Mai?",
        answer: "Jill paints very well, and Nick runs really fast!",
        exampleVi: "Jill vẽ tranh thế nào vậy Mai? - Jill vẽ rất đẹp, còn Nick thì chạy cực kỳ nhanh!",
        visualKey: "adv_well",
      },
      {
        pattern: "Where were you yesterday? - I was at the (bakery). The cakes were (delicious).",
        usageVi: "Kể lại nơi đã đến và nhận xét về trải nghiệm hôm qua",
        question: "Where were you and Ben yesterday afternoon, Tom?",
        answer: "We were at the bakery. The cupcakes were delicious!",
        exampleVi: "Chiều hôm qua bạn và Ben đã ở đâu vậy Tom? - Chúng mình đã ở tiệm bánh. Những chiếc bánh cupcake ở đó rất ngon!",
        visualKey: "adj_delicious",
      },
      {
        pattern: "What did you do last weekend? - I (planted some flowers) and (visited my grandparents).",
        usageVi: "Hỏi và kể về các hoạt động đã làm vào cuối tuần trước (thì quá khứ đơn)",
        question: "What did you do last Sunday, Mai?",
        answer: "I visited my grandparents in the morning and made paper crafts with Jill.",
        exampleVi: "Chủ nhật tuần trước bạn đã làm gì vậy Mai? - Mình đã đến thăm ông bà vào buổi sáng và làm đồ thủ công giấy cùng Jill.",
        visualKey: "past_visit_grandparents",
      },
    ],
  },
  {
    id: "ss-g5-u4",
    bookId: "smart-start",
    grade: 5,
    semester: 1,
    unitNumber: 4,
    title: "Unit 4: Travel",
    topicVi: "Kỳ nghỉ du lịch thiên nhiên và các quốc gia trên thế giới",
    phonicsFocus: ["/fr/ - Fr (France)", "/sp/ - sp (speedboat)", "Ngữ điệu câu hỏi Yes/No thì quá khứ"],
    vocabulary: [
      {
        word: "mountain",
        meaningVi: "ngọn núi",
        category: "nature",
        phonics: "/ˈmaʊntn/",
        visualKey: "nature_mountain",
        imagePrompt:
          "Cute flat vector primary textbook clipart of green and snow-capped mountain peaks with a puffy cloud, isolated on a pure white background",
      },
      {
        word: "ocean",
        meaningVi: "đại dương",
        category: "nature",
        phonics: "/ˈoʊʃn/",
        visualKey: "nature_ocean",
        imagePrompt:
          "Cute flat vector primary textbook clipart of deep blue rolling ocean waves with a tiny island horizon, isolated on a pure white background",
      },
      {
        word: "forest",
        meaningVi: "khu rừng",
        category: "nature",
        phonics: "/ˈfɔːrɪst/",
        visualKey: "nature_forest",
        imagePrompt:
          "Cute flat vector primary textbook clipart of lush green pine and oak trees forming a friendly forest, isolated on a pure white background",
      },
      {
        word: "lake",
        meaningVi: "hồ nước",
        category: "nature",
        phonics: "/leɪk/",
        visualKey: "nature_lake",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a calm blue lake surrounded by grassy banks and reeds, isolated on a pure white background",
      },
      {
        word: "South Korea",
        meaningVi: "Hàn Quốc",
        category: "countries",
        phonics: "/ˌsaʊθ kəˈriːə/",
        visualKey: "country_south_korea",
        imagePrompt:
          "Cute flat vector primary textbook clipart of the South Korean flag beside a traditional palace roof icon, isolated on a pure white background",
      },
      {
        word: "France",
        meaningVi: "nước Pháp",
        category: "countries",
        phonics: "/fræns/",
        visualKey: "country_france",
        imagePrompt:
          "Cute flat vector primary textbook clipart of the French blue-white-red flag beside a cute Eiffel Tower icon, isolated on a pure white background",
      },
      {
        word: "Canada",
        meaningVi: "nước Ca-na-đa",
        category: "countries",
        phonics: "/ˈkænədə/",
        visualKey: "country_canada",
        imagePrompt:
          "Cute flat vector primary textbook clipart of the red-and-white Canadian maple leaf flag, isolated on a pure white background",
      },
      {
        word: "speedboat",
        meaningVi: "xuồng máy cao tốc, ca nô",
        category: "transport",
        phonics: "/ˈspiːdboʊt/",
        visualKey: "transport_speedboat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sleek white-and-red speedboat zipping over blue water spray, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "I didn't go to the (forest). I went to the (ocean).",
        usageVi: "Đính chính và kể về địa điểm thiên nhiên đã đi du lịch",
        question: "Tell me about your summer trip, Nick!",
        answer: "I didn't go to the mountains. I went to the ocean with my family.",
        exampleVi: "Hãy kể cho mình nghe về chuyến đi mùa hè của bạn nhé Nick! - Mình đã không đi lên núi. Mình đã đi ra biển lớn cùng gia đình.",
        visualKey: "nature_ocean",
      },
      {
        pattern: "Did you go to (South Korea) last month? - Yes, I did. / No, I didn't.",
        usageVi: "Hỏi bạn đã đi du lịch nước nào trong kỳ nghỉ trước",
        question: "Did your family go to France last summer, Lucy?",
        answer: "No, we didn't. We went to Canada to visit my uncle!",
        exampleVi: "Gia đình bạn có đi Pháp vào mùa hè năm ngoái không Lucy? - Không, nhà mình đã đi Ca-na-đa để thăm chú của mình!",
        visualKey: "country_canada",
      },
      {
        pattern: "How did you get to the (island)? - We went by (speedboat).",
        usageVi: "Hỏi phương tiện đã sử dụng trong chuyến đi",
        question: "How did you get to Phu Quoc Island, Mai?",
        answer: "First we went by plane, and then we went around the islands by speedboat.",
        exampleVi: "Bạn đã đi đến đảo Phú Quốc bằng phương tiện gì vậy Mai? - Đầu tiên nhà mình đi bằng máy bay, sau đó đi tham quan các đảo bằng ca nô cao tốc.",
        visualKey: "transport_speedboat",
      },
    ],
  },
  {
    id: "ss-g5-u5",
    bookId: "smart-start",
    grade: 5,
    semester: 2,
    unitNumber: 5,
    title: "Unit 5: Health",
    topicVi: "Các vấn đề sức khỏe và lời khuyên sống lành mạnh",
    phonicsFocus: ["/θ/ - th (toothache)", "/st/ - st (stomachache)", "Trọng âm câu khuyên should / shouldn't"],
    vocabulary: [
      {
        word: "a toothache",
        meaningVi: "đau răng",
        category: "health",
        phonics: "/ə ˈtuːθeɪk/",
        visualKey: "health_toothache",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a boy holding his swollen cheek with a tiny tooth icon, isolated on a pure white background",
      },
      {
        word: "a stomachache",
        meaningVi: "đau bụng",
        category: "health",
        phonics: "/ə ˈstʌməkeɪk/",
        visualKey: "health_stomachache",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child holding tummy with a gentle discomfort expression, isolated on a pure white background",
      },
      {
        word: "a headache",
        meaningVi: "đau đầu",
        category: "health",
        phonics: "/ə ˈhedeɪk/",
        visualKey: "health_headache",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a tired kid touching forehead with a cool compress cloth, isolated on a pure white background",
      },
      {
        word: "a sore throat",
        meaningVi: "đau họng",
        category: "health",
        phonics: "/ə sɔːr θroʊt/",
        visualKey: "health_sore_throat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a girl wearing a warm scarf gently touching her throat, isolated on a pure white background",
      },
      {
        word: "the flu",
        meaningVi: "bệnh cảm cúm",
        category: "health",
        phonics: "/ðə fluː/",
        visualKey: "health_flu",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child resting in bed with a thermometer and tissue box, isolated on a pure white background",
      },
      {
        word: "see a dentist",
        meaningVi: "đi khám nha sĩ",
        category: "health",
        phonics: "/siː ə ˈdentɪst/",
        visualKey: "health_see_dentist",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly dentist holding a shiny happy tooth model, isolated on a pure white background",
      },
      {
        word: "take some medicine",
        meaningVi: "uống thuốc",
        category: "health",
        phonics: "/teɪk sʌm ˈmedɪsn/",
        visualKey: "health_take_medicine",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a spoonful of kids cherry syrup medicine bottle with a cross icon, isolated on a pure white background",
      },
      {
        word: "eat vegetables",
        meaningVi: "ăn nhiều rau xanh",
        category: "health",
        phonics: "/iːt ˈvedʒtəblz/",
        visualKey: "health_eat_vegetables",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a vibrant bowl of broccoli, carrots, and peas, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What's wrong? - I have (a toothache).",
        usageVi: "Hỏi thăm tình trạng sức khỏe khi thấy bạn không khỏe",
        question: "What's wrong, Alfie? You look tired.",
        answer: "I have a headache and the flu, Tom.",
        exampleVi: "Có chuyện gì vậy Alfie? Trông bạn mệt quá. - Mình bị đau đầu và cảm cúm rồi Tom ơi.",
        visualKey: "health_flu",
      },
      {
        pattern: "You should (see a dentist). You shouldn't (eat too much candy).",
        usageVi: "Đưa ra lời khuyên chăm sóc khi bị ốm hoặc đau",
        question: "Ouch! I have a terrible toothache, Mai.",
        answer: "You should see a dentist, Ben, and you shouldn't eat candy at night.",
        exampleVi: "Ái! Em bị đau răng quá chị Mai ơi. - Em nên đi khám nha sĩ nhé Ben, và không nên ăn kẹo vào buổi tối.",
        visualKey: "health_see_dentist",
      },
      {
        pattern: "What should I do to be healthy? - You should (eat vegetables) and (do exercise).",
        usageVi: "Hỏi và chia sẻ bí quyết giữ gìn sức khỏe hằng ngày",
        question: "What should we do to stay strong and healthy, Mr Brown?",
        answer: "You should eat vegetables every day, wash your hands, and shouldn't stay up late.",
        exampleVi: "Chúng con nên làm gì để luôn khỏe mạnh vậy thầy Brown? - Các em nên ăn rau xanh mỗi ngày, rửa tay sạch sẽ và không nên thức khuya.",
        visualKey: "health_eat_vegetables",
      },
    ],
  },
  {
    id: "ss-g5-u6",
    bookId: "smart-start",
    grade: 5,
    semester: 2,
    unitNumber: 6,
    title: "Unit 6: Food and Drinks",
    topicVi: "Nguyên liệu nấu nướng, thức uống và văn hóa ẩm thực",
    phonicsFocus: ["/sm/ - sm (smoothie)", "/fl/ - fl (flour)", "Nối âm trong cụm định lượng a lot of / a little"],
    vocabulary: [
      {
        word: "flour",
        meaningVi: "bột mì",
        category: "food_drink",
        phonics: "/ˈflaʊər/",
        visualKey: "ingred_flour",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a paper bag of white baking flour with a wooden scoop, isolated on a pure white background",
      },
      {
        word: "butter",
        meaningVi: "bơ",
        category: "food_drink",
        phonics: "/ˈbʌtər/",
        visualKey: "ingred_butter",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a stick of creamy yellow butter on a small dish, isolated on a pure white background",
      },
      {
        word: "sugar",
        meaningVi: "đường",
        category: "food_drink",
        phonics: "/ˈʃʊɡər/",
        visualKey: "ingred_sugar",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a glass jar of white sugar cubes and spoon, isolated on a pure white background",
      },
      {
        word: "smoothie",
        meaningVi: "sinh tố trái cây",
        category: "food_drink",
        phonics: "/ˈsmuːði/",
        visualKey: "drink_smoothie",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a tall glass of pink strawberry smoothie topped with fruit, isolated on a pure white background",
      },
      {
        word: "lemonade",
        meaningVi: "nước chanh",
        category: "food_drink",
        phonics: "/ˌleməˈneɪd/",
        visualKey: "drink_lemonade",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a refreshing glass of yellow lemonade with ice cubes and lemon slice, isolated on a pure white background",
      },
      {
        word: "hot chocolate",
        meaningVi: "sô-cô-la nóng",
        category: "food_drink",
        phonics: "/ˌhɒt ˈtʃɒklət/",
        visualKey: "drink_hot_chocolate",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a warm mug of hot chocolate topped with mini marshmallows, isolated on a pure white background",
      },
      {
        word: "steak",
        meaningVi: "bít tết bò",
        category: "food_drink",
        phonics: "/steɪk/",
        visualKey: "food_steak",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a grilled steak on a white plate with peas and carrots, isolated on a pure white background",
      },
      {
        word: "curry",
        meaningVi: "món cà ri",
        category: "food_drink",
        phonics: "/ˈkɜːri/",
        visualKey: "food_curry",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a warm bowl of golden chicken curry with white rice, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "We need (a lot of flour) and (a little butter).",
        usageVi: "Nói về lượng nguyên liệu cần dùng khi nấu ăn hoặc làm bánh",
        question: "What do we need to bake a cake, Lucy?",
        answer: "We need a lot of flour, some sugar, and a little butter.",
        exampleVi: "Chúng mình cần những gì để nướng bánh vậy Lucy? - Chúng mình cần nhiều bột mì, một ít đường và một chút bơ.",
        visualKey: "ingred_flour",
      },
      {
        pattern: "Let's make (smoothies)! - OK. I'll bring (milk) and (strawberries).",
        usageVi: "Phân công chuẩn bị nguyên liệu cho buổi liên hoan",
        question: "Let's make smoothies and lemonade for the class party, Jill!",
        answer: "Great idea, Mai! I'll bring lemons and sugar, and Nick will bring milk.",
        exampleVi: "Chúng mình cùng làm sinh tố và nước chanh cho bữa tiệc lớp nhé Jill! - Ý kiến tuyệt vời đấy Mai! Mình sẽ mang chanh và đường, còn Nick sẽ mang sữa.",
        visualKey: "drink_smoothie",
      },
      {
        pattern: "What do people in (Vietnam) usually eat for (breakfast)? - They usually eat (noodle soup) or (bread).",
        usageVi: "Giới thiệu thói quen ẩm thực của các nước",
        question: "What do people in Vietnam usually eat for dinner, Mai?",
        answer: "They usually eat rice, meat or fish, soup, and lots of vegetables.",
        exampleVi: "Người dân ở Việt Nam thường ăn gì vào bữa tối vậy Mai? - Mọi người thường ăn cơm, thịt hoặc cá, canh và thật nhiều rau.",
        visualKey: "food_curry",
      },
    ],
  },
  {
    id: "ss-g5-u7",
    bookId: "smart-start",
    grade: 5,
    semester: 2,
    unitNumber: 7,
    title: "Unit 7: Jobs",
    topicVi: "Nghề nghiệp mơ ước và dự đoán tương lai",
    phonicsFocus: ["/str/ - str (astronaut)", "/dʒ/ - g (engineer)", "Dạng viết tắt I'd like / I'll"],
    vocabulary: [
      {
        word: "scientist",
        meaningVi: "nhà khoa học",
        category: "jobs",
        phonics: "/ˈsaɪəntɪst/",
        visualKey: "job_scientist",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling scientist in a white lab coat holding a test tube, isolated on a pure white background",
      },
      {
        word: "pilot",
        meaningVi: "phi công",
        category: "jobs",
        phonics: "/ˈpaɪlət/",
        visualKey: "job_pilot",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly airline pilot in navy uniform and winged cap, isolated on a pure white background",
      },
      {
        word: "tour guide",
        meaningVi: "hướng dẫn viên du lịch",
        category: "jobs",
        phonics: "/tʊr ɡaɪd/",
        visualKey: "job_tour_guide",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful tour guide holding a small flag and travel map, isolated on a pure white background",
      },
      {
        word: "engineer",
        meaningVi: "kỹ sư",
        category: "jobs",
        phonics: "/ˌendʒɪˈnɪr/",
        visualKey: "job_engineer",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an engineer wearing a hard hat holding rolled blue blueprints, isolated on a pure white background",
      },
      {
        word: "astronaut",
        meaningVi: "phi hành gia",
        category: "jobs",
        phonics: "/ˈæstrənɔːt/",
        visualKey: "job_astronaut",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling astronaut in a white spacesuit waving, isolated on a pure white background",
      },
      {
        word: "vet",
        meaningVi: "bác sĩ thú y",
        category: "jobs",
        phonics: "/vet/",
        visualKey: "job_vet",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a caring veterinarian in teal scrubs examining a happy puppy, isolated on a pure white background",
      },
      {
        word: "mechanic",
        meaningVi: "thợ sửa máy, thợ cơ khí",
        category: "jobs",
        phonics: "/məˈkænɪk/",
        visualKey: "job_mechanic",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly mechanic in blue overalls holding a wrench, isolated on a pure white background",
      },
      {
        word: "designer",
        meaningVi: "nhà thiết kế",
        category: "jobs",
        phonics: "/dɪˈzaɪnər/",
        visualKey: "job_designer",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a creative designer holding a color swatch book and sketchpad, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What would you like to be when you grow up? - I'd like to be a (pilot).",
        usageVi: "Hỏi và chia sẻ ước mơ nghề nghiệp khi lớn lên",
        question: "What would you like to be when you grow up, Tom?",
        answer: "I'd like to be an astronaut so I can visit Alfie's planet!",
        exampleVi: "Khi lớn lên bạn muốn làm nghề gì vậy Tom? - Mình muốn trở thành phi hành gia để có thể đến thăm hành tinh của Alfie!",
        visualKey: "job_astronaut",
      },
      {
        pattern: "Why would you like to be a (vet)? - Because I love (helping animals).",
        usageVi: "Giải thích lý do chọn nghề nghiệp mơ ước",
        question: "Why would you like to be a vet, Lucy?",
        answer: "Because I love animals and want to take care of them.",
        exampleVi: "Tại sao bạn muốn trở thành bác sĩ thú y vậy Lucy? - Bởi vì mình yêu động vật và muốn chăm sóc chúng.",
        visualKey: "job_vet",
      },
      {
        pattern: "Will you be a (scientist) in the future? - Yes, I will. / I think many people will (be engineers).",
        usageVi: "Nói về dự đoán nghề nghiệp trong tương lai với will",
        question: "What jobs do you think people will do in the future, Mai?",
        answer: "I think many people will be scientists and space engineers!",
        exampleVi: "Bạn nghĩ trong tương lai mọi người sẽ làm những nghề gì vậy Mai? - Mình nghĩ nhiều người sẽ trở thành nhà khoa học và kỹ sư vũ trụ!",
        visualKey: "job_scientist",
      },
    ],
  },
  {
    id: "ss-g5-u8",
    bookId: "smart-start",
    grade: 5,
    semester: 2,
    unitNumber: 8,
    title: "Unit 8: Weather",
    topicVi: "Các mùa, dự báo thời tiết và kế hoạch tương lai",
    phonicsFocus: ["/θ/ - th (thunderstorm)", "/spr/ - spr (spring)", "Ngữ điệu câu kế hoạch be going to"],
    vocabulary: [
      {
        word: "humid",
        meaningVi: "ẩm ướt, nồm ẩm",
        category: "weather",
        phonics: "/ˈhjuːmɪd/",
        visualKey: "weather_humid",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a warm sun with water droplet humidity gauge icon, isolated on a pure white background",
      },
      {
        word: "breezy",
        meaningVi: "có gió nhẹ mát mẻ",
        category: "weather",
        phonics: "/ˈbriːzi/",
        visualKey: "weather_breezy",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a gentle cool breeze swaying green grass and dandelion seeds, isolated on a pure white background",
      },
      {
        word: "thunderstorm",
        meaningVi: "cơn giông bão có sấm sét",
        category: "weather",
        phonics: "/ˈθʌndərstɔːrm/",
        visualKey: "weather_thunderstorm",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a dark gray storm cloud with a bright yellow lightning bolt and rain, isolated on a pure white background",
      },
      {
        word: "sunshine",
        meaningVi: "ánh nắng mặt trời",
        category: "weather",
        phonics: "/ˈsʌnʃaɪn/",
        visualKey: "weather_sunshine",
        imagePrompt:
          "Cute flat vector primary textbook clipart of golden sunbeams shining over a cheerful green hill, isolated on a pure white background",
      },
      {
        word: "spring",
        meaningVi: "mùa xuân",
        category: "weather",
        phonics: "/sprɪŋ/",
        visualKey: "season_spring",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a tree branch blooming with pink spring blossoms and a butterfly, isolated on a pure white background",
      },
      {
        word: "summer",
        meaningVi: "mùa hè",
        category: "weather",
        phonics: "/ˈsʌmər/",
        visualKey: "season_summer",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright summer sun, coconut palm tree, and watermelon slice, isolated on a pure white background",
      },
      {
        word: "fall",
        meaningVi: "mùa thu",
        category: "weather",
        phonics: "/fɔːl/",
        visualKey: "season_fall",
        imagePrompt:
          "Cute flat vector primary textbook clipart of orange and golden autumn maple leaves drifting gently, isolated on a pure white background",
      },
      {
        word: "winter",
        meaningVi: "mùa đông",
        category: "weather",
        phonics: "/ˈwɪntər/",
        visualKey: "season_winter",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful snowman wearing a red scarf and beanie hat, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "I'm going to (go to the beach) (tomorrow) because I hope there will be (sunshine).",
        usageVi: "Nói về kế hoạch sắp tới dựa theo dự báo thời tiết",
        question: "What are you going to do this weekend, Nick?",
        answer: "I'm going to fly a kite at the park tomorrow because it'll be breezy and sunny.",
        exampleVi: "Cuối tuần này bạn dự định làm gì vậy Nick? - Ngày mai mình định đi thả diều ở công viên vì trời sẽ có nắng và gió mát.",
        visualKey: "weather_breezy",
      },
      {
        pattern: "There will be a (thunderstorm) tonight, so I'm going to (stay at home).",
        usageVi: "Nêu dự báo thời tiết và quyết định kế hoạch phù hợp",
        question: "Are we going camping tonight, Mr Brown?",
        answer: "No, Tom. There will be a thunderstorm tonight, so we're going to stay at home and play board games.",
        exampleVi: "Tối nay nhà mình có đi cắm trại không bố Brown? - Không đâu Tom. Tối nay sẽ có giông bão nên cả nhà mình sẽ ở nhà chơi cờ bàn nhé.",
        visualKey: "weather_thunderstorm",
      },
      {
        pattern: "What's the weather like in (Ho Chi Minh City) in the (summer)? - It's (hot) and (humid).",
        usageVi: "Hỏi đặc trưng thời tiết các mùa ở từng vùng miền",
        question: "What's the weather like in Hanoi in the fall, Mai?",
        answer: "It's cool and breezy in the fall, and it's cold in the winter.",
        exampleVi: "Thời tiết ở Hà Nội vào mùa thu như thế nào vậy Mai? - Mùa thu trời mát mẻ và có gió nhẹ, còn mùa đông thì trời lạnh.",
        visualKey: "season_fall",
      },
    ],
  },
];
