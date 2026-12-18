import type { BookSeriesMeta, CurriculumUnit } from "@/types/exam";

export const FAMILY_AND_FRIENDS_META: BookSeriesMeta = {
  id: "family-and-friends",
  name: "Family and Friends (National Edition)",
  shortName: "Family & Friends",
  publisher: "NXB Giáo dục Việt Nam × Oxford University Press",
  regionNote:
    "Phổ biến hàng đầu tại TP.HCM, Hà Nội, trường chất lượng cao & trung tâm Anh ngữ",
  characters: [
    {
      name: "Rosy",
      gender: "girl",
      visualDesc:
        "Cute primary school girl with brown hair tied in two neat pigtails, wearing a bright pink top and skirt, cheerful smile",
    },
    {
      name: "Tim",
      gender: "boy",
      visualDesc:
        "Friendly primary school boy (Rosy's cousin) with short brown hair, wearing a green T-shirt and blue shorts",
    },
    {
      name: "Billy",
      gender: "boy",
      visualDesc:
        "Cute toddler boy (Rosy's little brother) with curly brown hair, rosy cheeks, wearing blue denim overalls",
    },
    {
      name: "Miss Jones",
      gender: "adult_female",
      visualDesc:
        "Kind female primary school teacher with shoulder-length auburn hair, wearing a pastel blouse and skirt, warm smile",
    },
    {
      name: "Mom",
      gender: "adult_female",
      visualDesc:
        "Caring mother of Rosy and Billy with wavy brown hair, wearing a yellow cardigan and casual trousers",
    },
    {
      name: "Dad",
      gender: "adult_male",
      visualDesc:
        "Friendly father of Rosy and Billy with short dark brown hair, wearing a light blue collared shirt",
    },
    {
      name: "Grandma",
      gender: "adult_female",
      visualDesc:
        "Loving grandmother with silver-gray hair in a bun and round glasses, wearing a floral sweater",
    },
    {
      name: "Holly",
      gender: "girl",
      visualDesc:
        "Energetic young schoolgirl (Max's sister) with straight brown hair and a headband, wearing a purple T-shirt",
    },
    {
      name: "Max",
      gender: "boy",
      visualDesc:
        "Smart primary school boy (Holly's older brother) with short dark hair, wearing an orange polo shirt, holding a book",
    },
    {
      name: "Leo",
      gender: "boy",
      visualDesc:
        "Sporty Australian cousin boy (Amy's brother) with light brown hair, wearing a blue sporty T-shirt, holding a skateboard",
    },
    {
      name: "Amy",
      gender: "girl",
      visualDesc:
        "Cheerful Australian cousin girl (Leo's sister) with blonde ponytail, wearing a turquoise top and carrying a camera",
    },
  ],
};

const GRADE_1_UNITS: CurriculumUnit[] = [
  {
    id: "ff-g1-u1",
    bookId: "family-and-friends",
    grade: 1,
    semester: 1,
    unitNumber: 1,
    title: "Starter: Hello!",
    topicVi: "Chào hỏi, làm quen lớp học & Số đếm 1–2",
    phonicsFocus: ["Aa - /æ/ (apple, Annie)", "Bb - /b/ (boy, bat)"],
    vocabulary: [
      {
        word: "hello",
        meaningVi: "xin chào",
        category: "greetings",
        phonics: "/həˈləʊ/",
        visualKey: "hello_wave",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling schoolgirl waving her hand to say hello, bright colors, isolated on a pure white background",
      },
      {
        word: "goodbye",
        meaningVi: "tạm biệt",
        category: "greetings",
        phonics: "/ˌɡʊdˈbaɪ/",
        visualKey: "goodbye_wave",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two school children with backpacks waving goodbye at school gate, isolated on a pure white background",
      },
      {
        word: "stand up",
        meaningVi: "đứng lên",
        category: "actions",
        phonics: "/stænd ʌp/",
        visualKey: "stand_up",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a primary student standing up straight next to a wooden school chair with an upward arrow, pure white background",
      },
      {
        word: "sit down",
        meaningVi: "ngồi xuống",
        category: "actions",
        phonics: "/sɪt daʊn/",
        visualKey: "sit_down",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a primary student sitting neatly on a school chair with a downward arrow, pure white background",
      },
      {
        word: "listen",
        meaningVi: "lắng nghe",
        category: "actions",
        phonics: "/ˈlɪs.ən/",
        visualKey: "listen_ear",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child cupping hand behind ear listening attentively with musical sound waves, pure white background",
      },
      {
        word: "apple",
        meaningVi: "quả táo",
        category: "food_drink",
        phonics: "/ˈæp.əl/",
        visualKey: "red_apple",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a shiny red apple with a small green leaf, clean bold outline, isolated on a pure white background",
      },
      {
        word: "two",
        meaningVi: "số hai (2)",
        category: "numbers",
        phonics: "/tuː/",
        visualKey: "number_two",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful playful number 2 next to two small stars, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What's your name? – I'm + [Name].",
        usageVi: "Hỏi và giới thiệu tên khi làm quen",
        question: "Hello! What's your name?",
        answer: "Hello, Miss Jones! I'm Rosy.",
        exampleVi: "Xin chào! Tên em là gì? – Chào cô Jones! Em là Rosy ạ.",
        visualKey: "hello_wave",
      },
      {
        pattern: "How old are you? – I'm + [number].",
        usageVi: "Hỏi và trả lời về tuổi của bé",
        question: "How old are you, Billy?",
        answer: "I'm two!",
        exampleVi: "Em mấy tuổi rồi, Billy? – Em hai tuổi!",
        visualKey: "number_two",
      },
    ],
  },
  {
    id: "ff-g1-u2",
    bookId: "family-and-friends",
    grade: 1,
    semester: 1,
    unitNumber: 2,
    title: "Unit 1: What color is it?",
    topicVi: "Màu sắc quanh em",
    phonicsFocus: ["Cc - /k/ (cat, car)", "Dd - /d/ (dog, duck)"],
    vocabulary: [
      {
        word: "red",
        meaningVi: "màu đỏ",
        category: "colours",
        phonics: "/red/",
        visualKey: "color_red",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright red paint splash and paintbrush, clean outlines, isolated on a pure white background",
      },
      {
        word: "green",
        meaningVi: "màu xanh lá cây",
        category: "colours",
        phonics: "/ɡriːn/",
        visualKey: "color_green",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a vibrant green paint splash, clean outlines, isolated on a pure white background",
      },
      {
        word: "blue",
        meaningVi: "màu xanh dương",
        category: "colours",
        phonics: "/bluː/",
        visualKey: "color_blue",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sky-blue paint splash, clean outlines, isolated on a pure white background",
      },
      {
        word: "black",
        meaningVi: "màu đen",
        category: "colours",
        phonics: "/blæk/",
        visualKey: "color_black",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a glossy black paint splash, clean outlines, isolated on a pure white background",
      },
      {
        word: "yellow",
        meaningVi: "màu vàng",
        category: "colours",
        phonics: "/ˈjel.əʊ/",
        visualKey: "color_yellow",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sunny yellow paint splash, clean outlines, isolated on a pure white background",
      },
      {
        word: "cat",
        meaningVi: "con mèo",
        category: "animals",
        phonics: "/kæt/",
        visualKey: "cute_cat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly orange tabby kitten sitting happily, isolated on a pure white background",
      },
      {
        word: "duck",
        meaningVi: "con vịt",
        category: "animals",
        phonics: "/dʌk/",
        visualKey: "yellow_duck",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a little yellow duckling smiling, clean outlines, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What color is it? – It's + [color].",
        usageVi: "Hỏi và trả lời màu sắc của một vật",
        question: "What color is it, Tim?",
        answer: "It's green.",
        exampleVi: "Nó màu gì vậy Tim? – Nó màu xanh lá cây.",
        visualKey: "color_green",
      },
      {
        pattern: "Lots of + [color]!",
        usageVi: "Reo vui khi nhìn thấy nhiều màu sắc",
        question: "Look, Rosy! What color is the paint?",
        answer: "It's red. Lots of red!",
        exampleVi: "Nhìn kìa Rosy! Sơn màu gì thế? – Màu đỏ. Rất nhiều màu đỏ!",
        visualKey: "color_red",
      },
    ],
  },
  {
    id: "ff-g1-u3",
    bookId: "family-and-friends",
    grade: 1,
    semester: 1,
    unitNumber: 3,
    title: "Unit 2: What's this?",
    topicVi: "Đồ dùng học tập & Số đếm 3–4",
    phonicsFocus: ["Ee - /e/ (egg, elephant)", "Ff - /f/ (fan, fig)"],
    vocabulary: [
      {
        word: "desk",
        meaningVi: "bàn học",
        category: "school_things",
        phonics: "/desk/",
        visualKey: "school_desk",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a neat light-brown wooden student desk, clean outlines, isolated on a pure white background",
      },
      {
        word: "chair",
        meaningVi: "cái ghế",
        category: "school_things",
        phonics: "/tʃeər/",
        visualKey: "school_chair",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sturdy wooden classroom chair, clean outlines, isolated on a pure white background",
      },
      {
        word: "crayon",
        meaningVi: "bút sáp màu",
        category: "school_things",
        phonics: "/ˈkreɪ.ɒn/",
        visualKey: "red_crayon",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a chunky bright blue wax crayon, clean outlines, isolated on a pure white background",
      },
      {
        word: "pencil",
        meaningVi: "bút chì",
        category: "school_things",
        phonics: "/ˈpen.səl/",
        visualKey: "yellow_pencil",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a yellow wooden pencil with a pink eraser tip, isolated on a pure white background",
      },
      {
        word: "notebook",
        meaningVi: "quyển vở",
        category: "school_things",
        phonics: "/ˈnəʊt.bʊk/",
        visualKey: "spiral_notebook",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful spiral-bound school notebook, clean outlines, isolated on a pure white background",
      },
      {
        word: "elephant",
        meaningVi: "con voi",
        category: "animals",
        phonics: "/ˈel.ɪ.fənt/",
        visualKey: "baby_elephant",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly baby gray elephant with big ears smiling, isolated on a pure white background",
      },
      {
        word: "four",
        meaningVi: "số bốn (4)",
        category: "numbers",
        phonics: "/fɔːr/",
        visualKey: "number_four",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful bold number 4 with four little pencils, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What's this? – It's a + [noun].",
        usageVi: "Hỏi và trả lời tên một đồ dùng học tập ở gần",
        question: "What's this, Billy?",
        answer: "It's a crayon.",
        exampleVi: "Đây là cái gì vậy Billy? – Đó là một cây bút sáp màu.",
        visualKey: "red_crayon",
      },
      {
        pattern: "How many + [plural noun]? – [Number]!",
        usageVi: "Hỏi và đếm số lượng đồ vật",
        question: "How many notebooks, Rosy?",
        answer: "Four notebooks!",
        exampleVi: "Có bao nhiêu quyển vở vậy Rosy? – Bốn quyển vở!",
        visualKey: "spiral_notebook",
      },
    ],
  },
  {
    id: "ff-g1-u4",
    bookId: "family-and-friends",
    grade: 1,
    semester: 1,
    unitNumber: 4,
    title: "Unit 3: Is it a plane?",
    topicVi: "Đồ chơi của bé & Số đếm 5–6",
    phonicsFocus: [
      "Gg - /ɡ/ (girl, guitar)",
      "Hh - /h/ (hat, horse)",
      "Ii - /ɪ/ (insect, ill)",
    ],
    vocabulary: [
      {
        word: "plane",
        meaningVi: "máy bay đồ chơi",
        category: "toys",
        phonics: "/pleɪn/",
        visualKey: "toy_plane",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful red and white toy airplane, clean outlines, isolated on a pure white background",
      },
      {
        word: "puppet",
        meaningVi: "con rối tay",
        category: "toys",
        phonics: "/ˈpʌp.ɪt/",
        visualKey: "hand_puppet",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful colorful hand puppet smiling, clean outlines, isolated on a pure white background",
      },
      {
        word: "robot",
        meaningVi: "người máy đồ chơi",
        category: "toys",
        phonics: "/ˈrəʊ.bɒt/",
        visualKey: "toy_robot",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly blue square toy robot with glowing antenna, isolated on a pure white background",
      },
      {
        word: "balloon",
        meaningVi: "quả bóng bay",
        category: "toys",
        phonics: "/bəˈluːn/",
        visualKey: "party_balloon",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a shiny red helium balloon with a curly string, isolated on a pure white background",
      },
      {
        word: "teddy bear",
        meaningVi: "gấu bông",
        category: "toys",
        phonics: "/ˈted.i beər/",
        visualKey: "teddy_bear",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a soft brown teddy bear wearing a red bow tie, isolated on a pure white background",
      },
      {
        word: "guitar",
        meaningVi: "đàn ghi-ta",
        category: "hobbies_sports",
        phonics: "/ɡɪˈtɑːr/",
        visualKey: "wooden_guitar",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a small acoustic wooden guitar for kids, isolated on a pure white background",
      },
      {
        word: "six",
        meaningVi: "số sáu (6)",
        category: "numbers",
        phonics: "/sɪks/",
        visualKey: "number_six",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright purple number 6 with six colorful balloons, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Is it a + [toy]? – Yes, it is. / No, it isn't.",
        usageVi: "Đoán tên một món đồ chơi (Câu hỏi Yes/No)",
        question: "Is it a plane, Tim?",
        answer: "No, it isn't. It's a robot!",
        exampleVi: "Nó có phải là máy bay không Tim? – Không phải đâu. Nó là người máy!",
        visualKey: "toy_robot",
      },
      {
        pattern: "Is it a balloon? – Yes, it is.",
        usageVi: "Xác nhận đúng món đồ chơi được hỏi",
        question: "Look, Billy! Is it a teddy bear?",
        answer: "Yes, it is.",
        exampleVi: "Nhìn kìa Billy! Nó là gấu bông phải không? – Đúng rồi.",
        visualKey: "teddy_bear",
      },
    ],
  },
  {
    id: "ff-g1-u5",
    bookId: "family-and-friends",
    grade: 1,
    semester: 2,
    unitNumber: 5,
    title: "Unit 4: This is my mom!",
    topicVi: "Gia đình thân yêu & Số đếm 7–8",
    phonicsFocus: [
      "Jj - /dʒ/ (jug, juice)",
      "Kk - /k/ (kangaroo, key)",
      "Ll - /l/ (lion, lollipop)",
      "Mm - /m/ (man, mango)",
    ],
    vocabulary: [
      {
        word: "mom",
        meaningVi: "mẹ",
        category: "family",
        phonics: "/mɒm/",
        visualKey: "family_mom",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a warm smiling mother with wavy brown hair, clean outlines, isolated on a pure white background",
      },
      {
        word: "dad",
        meaningVi: "bố",
        category: "family",
        phonics: "/dæd/",
        visualKey: "family_dad",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly smiling father wearing a light blue shirt, isolated on a pure white background",
      },
      {
        word: "brother",
        meaningVi: "anh / em trai",
        category: "family",
        phonics: "/ˈbrʌð.ər/",
        visualKey: "family_brother",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful little brother smiling and waving, isolated on a pure white background",
      },
      {
        word: "sister",
        meaningVi: "chị / em gái",
        category: "family",
        phonics: "/ˈsɪs.tər/",
        visualKey: "family_sister",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy sister with pigtails in a pink shirt, isolated on a pure white background",
      },
      {
        word: "grandpa",
        meaningVi: "ông",
        category: "family",
        phonics: "/ˈɡræn.pɑː/",
        visualKey: "family_grandpa",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a kind grandfather with gray hair and glasses smiling warmly, isolated on a pure white background",
      },
      {
        word: "grandma",
        meaningVi: "bà",
        category: "family",
        phonics: "/ˈɡræn.mɑː/",
        visualKey: "family_grandma",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sweet grandmother with silver hair in a bun and glasses, isolated on a pure white background",
      },
      {
        word: "juice",
        meaningVi: "nước ép trái cây",
        category: "food_drink",
        phonics: "/dʒuːs/",
        visualKey: "orange_juice",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a glass of fresh orange juice with a striped straw, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "This is my + [family member].",
        usageVi: "Giới thiệu các thành viên trong gia đình mình",
        question: "Who is this, Rosy?",
        answer: "This is my mom, and this is my brother Billy.",
        exampleVi: "Đây là ai vậy Rosy? – Đây là mẹ tớ, và đây là em trai Billy của tớ.",
        visualKey: "family_mom",
      },
      {
        pattern: "Let's share! – Thank you!",
        usageVi: "Mời chia sẻ đồ ăn/đồ chơi lịch sự với người thân",
        question: "Here is some juice, Grandpa.",
        answer: "Thank you, Rosy!",
        exampleVi: "Cháu mời ông uống nước trái cây ạ. – Ông cảm ơn Rosy nhé!",
        visualKey: "orange_juice",
      },
    ],
  },
  {
    id: "ff-g1-u6",
    bookId: "family-and-friends",
    grade: 1,
    semester: 2,
    unitNumber: 6,
    title: "Unit 5: He's happy!",
    topicVi: "Cảm xúc của em & Số đếm 9–10",
    phonicsFocus: [
      "Nn - /n/ (nose, neck)",
      "Oo - /ɒ/ (orange, octopus)",
      "Pp - /p/ (panda, pen)",
      "Qq - /kw/ (queen, quilt)",
      "Rr - /r/ (river, rainbow)",
      "Ss - /s/ (sofa, sock)",
    ],
    vocabulary: [
      {
        word: "happy",
        meaningVi: "vui vẻ, hạnh phúc",
        category: "adjectives",
        phonics: "/ˈhæp.i/",
        visualKey: "feeling_happy",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a joyful boy with a big bright smile, isolated on a pure white background",
      },
      {
        word: "sad",
        meaningVi: "buồn",
        category: "adjectives",
        phonics: "/sæd/",
        visualKey: "feeling_sad",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a little child looking sad with a small frown and teardrop, isolated on a pure white background",
      },
      {
        word: "hungry",
        meaningVi: "đói bụng",
        category: "adjectives",
        phonics: "/ˈhʌŋ.ɡri/",
        visualKey: "feeling_hungry",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child rubbing tummy thinking of an apple, isolated on a pure white background",
      },
      {
        word: "thirsty",
        meaningVi: "khát nước",
        category: "adjectives",
        phonics: "/ˈθɜː.sti/",
        visualKey: "feeling_thirsty",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a warm child thinking of a cool glass of water, isolated on a pure white background",
      },
      {
        word: "hot",
        meaningVi: "nóng",
        category: "adjectives",
        phonics: "/hɒt/",
        visualKey: "feeling_hot",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child fanning face under a bright yellow sun, isolated on a pure white background",
      },
      {
        word: "cold",
        meaningVi: "lạnh",
        category: "adjectives",
        phonics: "/kəʊld/",
        visualKey: "feeling_cold",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child shivering wrapped in a cozy scarf, isolated on a pure white background",
      },
      {
        word: "ten",
        meaningVi: "số mười (10)",
        category: "numbers",
        phonics: "/ten/",
        visualKey: "number_ten",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful colorful number 10 with confetti stars, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "He's / She's + [feeling].",
        usageVi: "Miêu tả cảm xúc hoặc trạng thái của bạn nam / bạn nữ",
        question: "Look at Billy! How is he?",
        answer: "He's happy! And Rosy? She's hungry.",
        exampleVi: "Nhìn Billy kìa! Em ấy thế nào? – Em ấy rất vui! Còn Rosy? Bạn ấy đang đói bụng.",
        visualKey: "feeling_happy",
      },
      {
        pattern: "I'm + [feeling].",
        usageVi: "Nói về cảm xúc của chính bản thân",
        question: "Are you OK, Tim?",
        answer: "I'm hot and thirsty!",
        exampleVi: "Cậu ổn không Tim? – Tớ thấy nóng và khát nước!",
        visualKey: "feeling_thirsty",
      },
    ],
  },
  {
    id: "ff-g1-u7",
    bookId: "family-and-friends",
    grade: 1,
    semester: 2,
    unitNumber: 7,
    title: "Unit 6: They're bears!",
    topicVi: "Thăm vườn thú & Động vật hoang dã",
    phonicsFocus: [
      "Tt - /t/ (towel, turtle)",
      "Uu - /ʌ/ (umbrella, up)",
      "Vv - /v/ (violin, vase)",
      "Ww - /w/ (woman, wall)",
      "Xx - /ks/ (box, fox)",
      "Yy - /j/ (yo-yo, yogurt)",
      "Zz - /z/ (zebra, zoo)",
    ],
    vocabulary: [
      {
        word: "bird",
        meaningVi: "con chim",
        category: "animals",
        phonics: "/bɜːd/",
        visualKey: "blue_bird",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a small cheerful blue bird perched on a twig, isolated on a pure white background",
      },
      {
        word: "bear",
        meaningVi: "con gấu",
        category: "animals",
        phonics: "/beər/",
        visualKey: "brown_bear",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly brown bear cub sitting and smiling, isolated on a pure white background",
      },
      {
        word: "hippo",
        meaningVi: "con hà mã",
        category: "animals",
        phonics: "/ˈhɪp.əʊ/",
        visualKey: "cute_hippo",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a chubby gray-purple hippo smiling cheerfully, isolated on a pure white background",
      },
      {
        word: "crocodile",
        meaningVi: "con cá sấu",
        category: "animals",
        phonics: "/ˈkrɒk.ə.daɪl/",
        visualKey: "green_crocodile",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly cartoon green crocodile smiling, isolated on a pure white background",
      },
      {
        word: "tiger",
        meaningVi: "con hổ",
        category: "animals",
        phonics: "/ˈtaɪ.ɡər/",
        visualKey: "orange_tiger",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute orange tiger cub with black stripes, isolated on a pure white background",
      },
      {
        word: "zebra",
        meaningVi: "con ngựa vằn",
        category: "animals",
        phonics: "/ˈzeb.rə/",
        visualKey: "striped_zebra",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful black-and-white striped zebra, isolated on a pure white background",
      },
      {
        word: "zoo",
        meaningVi: "sở thú",
        category: "places",
        phonics: "/zuː/",
        visualKey: "city_zoo",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful zoo entrance gate with animal silhouettes, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What are they? – They're + [plural animals].",
        usageVi: "Hỏi và trả lời tên các con vật ở dạng số nhiều",
        question: "Look at the zoo, Tim! What are they?",
        answer: "They're bears!",
        exampleVi: "Nhìn trong sở thú kìa Tim! Chúng là con gì thế? – Chúng là những chú gấu!",
        visualKey: "brown_bear",
      },
      {
        pattern: "They're + [plural animals].",
        usageVi: "Giới thiệu nhiều con vật cùng loại",
        question: "Are they crocodiles, Rosy?",
        answer: "No! They're hippos.",
        exampleVi: "Chúng là cá sấu hả Rosy? – Không! Chúng là những chú hà mã.",
        visualKey: "cute_hippo",
      },
    ],
  },
];

const GRADE_2_UNITS: CurriculumUnit[] = [
  {
    id: "ff-g2-u1",
    bookId: "family-and-friends",
    grade: 2,
    semester: 1,
    unitNumber: 1,
    title: "Starter: Back together!",
    topicVi: "Trở lại trường & Các ngày trong tuần",
    phonicsFocus: [
      "Alphabet review A–M",
      "Initial consonant & short vowel review",
    ],
    vocabulary: [
      {
        word: "Monday",
        meaningVi: "thứ Hai",
        category: "time_days",
        phonics: "/ˈmʌn.deɪ/",
        visualKey: "day_monday",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful tear-off calendar page showing MONDAY, isolated on a pure white background",
      },
      {
        word: "Tuesday",
        meaningVi: "thứ Ba",
        category: "time_days",
        phonics: "/ˈtjuːz.deɪ/",
        visualKey: "day_tuesday",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful calendar card labeled TUESDAY with a small star, pure white background",
      },
      {
        word: "Wednesday",
        meaningVi: "thứ Tư",
        category: "time_days",
        phonics: "/ˈwenz.deɪ/",
        visualKey: "day_wednesday",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright green calendar card labeled WEDNESDAY, pure white background",
      },
      {
        word: "Thursday",
        meaningVi: "thứ Năm",
        category: "time_days",
        phonics: "/ˈθɜːz.deɪ/",
        visualKey: "day_thursday",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an orange calendar card labeled THURSDAY, pure white background",
      },
      {
        word: "Friday",
        meaningVi: "thứ Sáu",
        category: "time_days",
        phonics: "/ˈfraɪ.deɪ/",
        visualKey: "day_friday",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a blue calendar card labeled FRIDAY, pure white background",
      },
      {
        word: "Saturday",
        meaningVi: "thứ Bảy",
        category: "time_days",
        phonics: "/ˈsæt.ə.deɪ/",
        visualKey: "day_saturday",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sunny weekend calendar card labeled SATURDAY, pure white background",
      },
      {
        word: "Sunday",
        meaningVi: "Chủ nhật",
        category: "time_days",
        phonics: "/ˈsʌn.deɪ/",
        visualKey: "day_sunday",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pink weekend calendar card labeled SUNDAY with a smiling sun, pure white background",
      },
    ],
    patterns: [
      {
        pattern: "How are you? – I'm fine, thank you.",
        usageVi: "Hỏi thăm sức khỏe khi gặp lại thầy cô và bạn bè",
        question: "Hello, Tim! How are you?",
        answer: "I'm fine, thank you, Miss Jones!",
        exampleVi: "Chào Tim! Em có khỏe không? – Em khỏe ạ, em cảm ơn cô Jones!",
        visualKey: "hello_wave",
      },
      {
        pattern: "What day is it today? – It's + [Day].",
        usageVi: "Hỏi và trả lời hôm nay là thứ mấy",
        question: "What day is it today, Rosy?",
        answer: "It's Monday!",
        exampleVi: "Hôm nay là thứ mấy vậy Rosy? – Hôm nay là thứ Hai!",
        visualKey: "day_monday",
      },
    ],
  },
  {
    id: "ff-g2-u2",
    bookId: "family-and-friends",
    grade: 2,
    semester: 1,
    unitNumber: 2,
    title: "Unit 1: Is this your mom?",
    topicVi: "Đại gia đình & Số đếm 11–12",
    phonicsFocus: [
      "Nn - /n/ (nose, neck)",
      "Oo - /ɒ/ (orange, octopus)",
      "Pp - /p/ (panda, pen)",
    ],
    vocabulary: [
      {
        word: "mom",
        meaningVi: "mẹ",
        category: "family",
        phonics: "/mɒm/",
        visualKey: "family_mom",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling mother holding a family photo frame, isolated on a pure white background",
      },
      {
        word: "dad",
        meaningVi: "bố",
        category: "family",
        phonics: "/dæd/",
        visualKey: "family_dad",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly father in a collared shirt waving, isolated on a pure white background",
      },
      {
        word: "aunt",
        meaningVi: "cô, dì, bác gái",
        category: "family",
        phonics: "/ɑːnt/",
        visualKey: "family_aunt",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful young aunt wearing a green dress, isolated on a pure white background",
      },
      {
        word: "uncle",
        meaningVi: "chú, cậu, bác trai",
        category: "family",
        phonics: "/ˈʌŋ.kəl/",
        visualKey: "family_uncle",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling uncle wearing glasses and a sweater, isolated on a pure white background",
      },
      {
        word: "cousin",
        meaningVi: "anh / chị / em họ",
        category: "family",
        phonics: "/ˈkʌz.ən/",
        visualKey: "family_cousin",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two happy young cousins giving a high-five, isolated on a pure white background",
      },
      {
        word: "panda",
        meaningVi: "gấu trúc",
        category: "animals",
        phonics: "/ˈpæn.də/",
        visualKey: "cute_panda",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a fluffy black-and-white panda holding bamboo, isolated on a pure white background",
      },
      {
        word: "twelve",
        meaningVi: "số mười hai (12)",
        category: "numbers",
        phonics: "/twelv/",
        visualKey: "number_twelve",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bold colorful number 12, clean outlines, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Is this your + [family member]? – Yes, it is. / No, it isn't.",
        usageVi: "Hỏi xác nhận người thân trong gia đình bạn",
        question: "Is this your mom, Rosy?",
        answer: "Yes, it is.",
        exampleVi: "Đây có phải là mẹ của cậu không Rosy? – Đúng rồi.",
        visualKey: "family_mom",
      },
      {
        pattern: "No, it isn't. This is my + [family member].",
        usageVi: "Đính chính và giới thiệu đúng người thân",
        question: "Is this your dad, Tim?",
        answer: "No, it isn't. This is my uncle!",
        exampleVi: "Đây là bố cậu hả Tim? – Không phải đâu. Đây là chú của tớ!",
        visualKey: "family_uncle",
      },
    ],
  },
  {
    id: "ff-g2-u3",
    bookId: "family-and-friends",
    grade: 2,
    semester: 1,
    unitNumber: 3,
    title: "Unit 2: He's happy!",
    topicVi: "Cảm xúc của chúng mình & Số đếm 13–14",
    phonicsFocus: [
      "Qq - /kw/ (queen, quiet)",
      "Rr - /r/ (rainbow, river)",
      "Ss - /s/ (sofa, sock)",
    ],
    vocabulary: [
      {
        word: "happy",
        meaningVi: "vui vẻ",
        category: "adjectives",
        phonics: "/ˈhæp.i/",
        visualKey: "feeling_happy",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling boy jumping with joy, isolated on a pure white background",
      },
      {
        word: "sad",
        meaningVi: "buồn bã",
        category: "adjectives",
        phonics: "/sæd/",
        visualKey: "feeling_sad",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a little girl with a sad expression holding a dropped ice cream, pure white background",
      },
      {
        word: "tired",
        meaningVi: "mệt mỏi",
        category: "adjectives",
        phonics: "/taɪəd/",
        visualKey: "feeling_tired",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sleepy child yawning and stretching arms, isolated on a pure white background",
      },
      {
        word: "brave",
        meaningVi: "dũng cảm",
        category: "adjectives",
        phonics: "/breɪv/",
        visualKey: "feeling_brave",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a confident child standing proudly with hands on hips, pure white background",
      },
      {
        word: "hungry",
        meaningVi: "đói bụng",
        category: "adjectives",
        phonics: "/ˈhʌŋ.ɡri/",
        visualKey: "feeling_hungry",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a hungry boy holding an empty plate and fork, pure white background",
      },
      {
        word: "thirsty",
        meaningVi: "khát nước",
        category: "adjectives",
        phonics: "/ˈθɜː.sti/",
        visualKey: "feeling_thirsty",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a thirsty girl reaching for a water bottle, pure white background",
      },
      {
        word: "rainbow",
        meaningVi: "cầu vồng",
        category: "nature",
        phonics: "/ˈreɪn.bəʊ/",
        visualKey: "bright_rainbow",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a vibrant seven-color rainbow with two fluffy white clouds, pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Are they + [feeling]? – Yes, they are. / No, they aren't.",
        usageVi: "Hỏi và trả lời về cảm xúc của nhiều người",
        question: "Look at Rosy and Tim! Are they hot?",
        answer: "Yes, they are!",
        exampleVi: "Nhìn Rosy và Tim kìa! Các bạn ấy có nóng không? – Có, các bạn ấy nóng!",
        visualKey: "feeling_hot",
      },
      {
        pattern: "Is he / she + [feeling]? – Yes, he/she is. / No, he/she isn't.",
        usageVi: "Hỏi xác nhận cảm xúc của một bạn",
        question: "Is Billy sad?",
        answer: "No, he isn't. He's happy and brave!",
        exampleVi: "Billy đang buồn hả? – Không đâu. Em ấy rất vui và dũng cảm!",
        visualKey: "feeling_brave",
      },
    ],
  },
  {
    id: "ff-g2-u4",
    bookId: "family-and-friends",
    grade: 2,
    semester: 1,
    unitNumber: 4,
    title: "Unit 3: Are these his pants?",
    topicVi: "Trang phục hằng ngày & Số đếm 15–16",
    phonicsFocus: [
      "Tt - /t/ (towel, turtle)",
      "Uu - /ʌ/ (umbrella, up)",
      "Vv - /v/ (violin, vase)",
    ],
    vocabulary: [
      {
        word: "dress",
        meaningVi: "váy liền thân",
        category: "clothes",
        phonics: "/dres/",
        visualKey: "pink_dress",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pretty pink summer dress with a bow, isolated on a pure white background",
      },
      {
        word: "socks",
        meaningVi: "đôi tất (vớ)",
        category: "clothes",
        phonics: "/sɒks/",
        visualKey: "striped_socks",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pair of colorful striped cotton socks, isolated on a pure white background",
      },
      {
        word: "T-shirt",
        meaningVi: "áo phông ngắn tay",
        category: "clothes",
        phonics: "/ˈtiː.ʃɜːt/",
        visualKey: "green_tshirt",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright green cotton T-shirt with a star print, isolated on a pure white background",
      },
      {
        word: "pants",
        meaningVi: "quần dài",
        category: "clothes",
        phonics: "/pænts/",
        visualKey: "blue_pants",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pair of neat blue trousers for kids, isolated on a pure white background",
      },
      {
        word: "shorts",
        meaningVi: "quần đùi (quần soóc)",
        category: "clothes",
        phonics: "/ʃɔːts/",
        visualKey: "orange_shorts",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pair of casual orange summer shorts, isolated on a pure white background",
      },
      {
        word: "shoes",
        meaningVi: "đôi giày",
        category: "clothes",
        phonics: "/ʃuːz/",
        visualKey: "sneaker_shoes",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pair of red kids' sneakers with white laces, isolated on a pure white background",
      },
      {
        word: "umbrella",
        meaningVi: "cái ô (dù)",
        category: "weather",
        phonics: "/ʌmˈbrel.ə/",
        visualKey: "colorful_umbrella",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an open colorful striped umbrella, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Are these his / her + [plural clothes]? – Yes, they are. / No, they aren't.",
        usageVi: "Hỏi quần áo số nhiều này có phải của bạn nam hay bạn nữ không",
        question: "Are these his pants, Mom?",
        answer: "No, they aren't. They're Dad's shorts!",
        exampleVi: "Đây có phải quần dài của em Billy không mẹ? – Không phải đâu. Đó là quần đùi của bố!",
        visualKey: "blue_pants",
      },
      {
        pattern: "Is this her + [singular clothing]? – Yes, it is.",
        usageVi: "Hỏi trang phục số ít có phải của bạn nữ không",
        question: "Is this her dress, Grandma?",
        answer: "Yes, it is. It's Rosy's dress.",
        exampleVi: "Đây là váy của chị ấy hả bà? – Đúng rồi. Đó là váy của Rosy.",
        visualKey: "pink_dress",
      },
    ],
  },
  {
    id: "ff-g2-u5",
    bookId: "family-and-friends",
    grade: 2,
    semester: 2,
    unitNumber: 5,
    title: "Unit 4: I go to school by bus",
    topicVi: "Phương tiện giao thông & Số đếm 17–18",
    phonicsFocus: [
      "Ww - /w/ (woman, wall)",
      "Xx - /ks/ (box, fox)",
      "Yy - /j/ (yo-yo, yogurt)",
      "Zz - /z/ (zebra, zoo)",
    ],
    vocabulary: [
      {
        word: "bus",
        meaningVi: "xe buýt",
        category: "transport",
        phonics: "/bʌs/",
        visualKey: "school_bus",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful yellow school bus, clean outlines, isolated on a pure white background",
      },
      {
        word: "bike",
        meaningVi: "xe đạp",
        category: "transport",
        phonics: "/baɪk/",
        visualKey: "kids_bike",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright red children's bicycle with a bell, isolated on a pure white background",
      },
      {
        word: "boat",
        meaningVi: "con thuyền",
        category: "transport",
        phonics: "/bəʊt/",
        visualKey: "sail_boat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a small blue wooden boat with a white sail, isolated on a pure white background",
      },
      {
        word: "car",
        meaningVi: "xe ô tô",
        category: "transport",
        phonics: "/kɑːr/",
        visualKey: "family_car",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a compact green family car, clean outlines, isolated on a pure white background",
      },
      {
        word: "truck",
        meaningVi: "xe tải",
        category: "transport",
        phonics: "/trʌk/",
        visualKey: "blue_truck",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly blue delivery truck, isolated on a pure white background",
      },
      {
        word: "motorbike",
        meaningVi: "xe máy",
        category: "transport",
        phonics: "/ˈməʊ.tə.baɪk/",
        visualKey: "red_motorbike",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a neat red scooter motorbike with a helmet, isolated on a pure white background",
      },
      {
        word: "walk",
        meaningVi: "đi bộ",
        category: "actions",
        phonics: "/wɔːk/",
        visualKey: "walk_to_school",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy student with a backpack walking to school, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "I go to school by + [vehicle]. / I walk to school.",
        usageVi: "Nói về phương tiện em dùng để đi học hằng ngày",
        question: "How do you go to school, Tim?",
        answer: "I go to school by bus.",
        exampleVi: "Cậu đi học bằng gì vậy Tim? – Tớ đi học bằng xe buýt.",
        visualKey: "school_bus",
      },
      {
        pattern: "He / She goes to school by + [vehicle].",
        usageVi: "Kể về cách một người bạn đến trường",
        question: "What about Rosy?",
        answer: "She goes to school by bike, and Billy walks with Mom!",
        exampleVi: "Thế còn Rosy thì sao? – Bạn ấy đi học bằng xe đạp, còn Billy đi bộ cùng mẹ!",
        visualKey: "kids_bike",
      },
    ],
  },
  {
    id: "ff-g2-u6",
    bookId: "family-and-friends",
    grade: 2,
    semester: 2,
    unitNumber: 6,
    title: "Unit 5: Where's the ball?",
    topicVi: "Vui chơi ở công viên, Giới từ vị trí & Số đếm 19–20",
    phonicsFocus: [
      "Nn - /n/ (nurse)",
      "Oo - /ɒ/ (orange)",
      "Pp - /p/ (pen)",
      "Qq - /kw/ (queen)",
    ],
    vocabulary: [
      {
        word: "seesaw",
        meaningVi: "bập bênh",
        category: "hobbies_sports",
        phonics: "/ˈsiː.sɔː/",
        visualKey: "park_seesaw",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful red and yellow playground seesaw, isolated on a pure white background",
      },
      {
        word: "slide",
        meaningVi: "cầu trượt",
        category: "hobbies_sports",
        phonics: "/slaɪd/",
        visualKey: "park_slide",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright blue playground slide with yellow ladder, isolated on a pure white background",
      },
      {
        word: "goal",
        meaningVi: "khung thành bóng đá",
        category: "hobbies_sports",
        phonics: "/ɡəʊl/",
        visualKey: "soccer_goal",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a white soccer goal net with a soccer ball, isolated on a pure white background",
      },
      {
        word: "tree",
        meaningVi: "cái cây",
        category: "nature",
        phonics: "/triː/",
        visualKey: "green_tree",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a lush green park tree with brown trunk, isolated on a pure white background",
      },
      {
        word: "pool",
        meaningVi: "hồ bơi nhỏ",
        category: "places",
        phonics: "/puːl/",
        visualKey: "paddling_pool",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a round blue inflatable kids' paddling pool, isolated on a pure white background",
      },
      {
        word: "frisbee",
        meaningVi: "đĩa bay đồ chơi",
        category: "toys",
        phonics: "/ˈfrɪz.bi/",
        visualKey: "orange_frisbee",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright orange plastic flying frisbee disc, isolated on a pure white background",
      },
      {
        word: "twenty",
        meaningVi: "số hai mươi (20)",
        category: "numbers",
        phonics: "/ˈtwen.ti/",
        visualKey: "number_twenty",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful playful number 20, clean outlines, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Where's the + [object]? – It's in / on / under the + [place].",
        usageVi: "Hỏi và chỉ vị trí của một đồ vật bằng in, on, under",
        question: "Where's the ball, Tim?",
        answer: "It's in the goal!",
        exampleVi: "Quả bóng ở đâu rồi Tim? – Nó ở trong khung thành kìa!",
        visualKey: "soccer_goal",
      },
      {
        pattern: "Where's the frisbee? – It's under the tree.",
        usageVi: "Mô tả đồ vật nằm ở dưới hoặc ở trên vật khác",
        question: "Oh no! Where's the frisbee, Rosy?",
        answer: "Look! It's under the seesaw.",
        exampleVi: "Ôi không! Chiếc đĩa bay đâu rồi Rosy? – Nhìn kìa! Nó ở dưới bập bênh.",
        visualKey: "park_seesaw",
      },
    ],
  },
  {
    id: "ff-g2-u7",
    bookId: "family-and-friends",
    grade: 2,
    semester: 2,
    unitNumber: 7,
    title: "Unit 6: Where's Grandma?",
    topicVi: "Các phòng trong ngôi nhà thân thương",
    phonicsFocus: [
      "Rr, Ss, Tt, Uu, Vv (rabbit, sofa, tiger, umbrella, van)",
      "Xx, Yy, Zz (box, yo-yo, zebra)",
    ],
    vocabulary: [
      {
        word: "kitchen",
        meaningVi: "phòng bếp",
        category: "rooms_house",
        phonics: "/ˈkɪtʃ.ən/",
        visualKey: "room_kitchen",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cozy bright kitchen with stove, cabinets, and kettle, isolated on a pure white background",
      },
      {
        word: "living room",
        meaningVi: "phòng khách",
        category: "rooms_house",
        phonics: "/ˈlɪv.ɪŋ ruːm/",
        visualKey: "room_living",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a tidy living room with a red sofa, rug, and lamp, isolated on a pure white background",
      },
      {
        word: "dining room",
        meaningVi: "phòng ăn",
        category: "rooms_house",
        phonics: "/ˈdaɪ.nɪŋ ruːm/",
        visualKey: "room_dining",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a warm dining room with wooden table and four chairs, isolated on a pure white background",
      },
      {
        word: "bedroom",
        meaningVi: "phòng ngủ",
        category: "rooms_house",
        phonics: "/ˈbed.ruːm/",
        visualKey: "room_bedroom",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute kids' bedroom with a single bed and pillow, isolated on a pure white background",
      },
      {
        word: "bathroom",
        meaningVi: "phòng tắm",
        category: "rooms_house",
        phonics: "/ˈbɑːθ.ruːm/",
        visualKey: "room_bathroom",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a clean bathroom with a white bathtub, sink, and mirror, isolated on a pure white background",
      },
      {
        word: "yard",
        meaningVi: "sân nhà",
        category: "rooms_house",
        phonics: "/jɑːd/",
        visualKey: "house_yard",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sunny green house yard with a white picket fence and flowers, pure white background",
      },
      {
        word: "sofa",
        meaningVi: "ghế sô-pha",
        category: "rooms_house",
        phonics: "/ˈsəʊ.fə/",
        visualKey: "red_sofa",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a comfortable two-seat red sofa with yellow cushions, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Where's + [person]? – He's / She's in the + [room].",
        usageVi: "Hỏi và trả lời một người thân đang ở phòng nào",
        question: "Where's Grandma, Rosy?",
        answer: "She's in the dining room.",
        exampleVi: "Bà đâu rồi Rosy? – Bà đang ở trong phòng ăn.",
        visualKey: "room_dining",
      },
      {
        pattern: "Is she in the + [room]? – Yes, she is. / No, she isn't.",
        usageVi: "Đoán xem ai đó có đang ở trong một căn phòng không",
        question: "Is Mom in the kitchen?",
        answer: "No, she isn't. She's in the yard with Billy.",
        exampleVi: "Mẹ có ở trong bếp không? – Không. Mẹ đang ở ngoài sân với Billy.",
        visualKey: "house_yard",
      },
    ],
  },
];

const GRADE_3_UNITS: CurriculumUnit[] = [
  {
    id: "ff-g3-u1",
    bookId: "family-and-friends",
    grade: 3,
    semester: 1,
    unitNumber: 1,
    title: "Unit 1: This is your doll",
    topicVi: "Đồ chơi yêu thích & Tính từ sở hữu my / your",
    phonicsFocus: [
      "a - /æ/ (apple)",
      "b - /b/ (bat, boy)",
      "c - /k/ (cat)",
      "d - /d/ (dog)",
    ],
    vocabulary: [
      {
        word: "doll",
        meaningVi: "búp bê",
        category: "toys",
        phonics: "/dɒl/",
        visualKey: "cute_doll",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling rag doll wearing a blue dress and ribbons, isolated on a pure white background",
      },
      {
        word: "ball",
        meaningVi: "quả bóng",
        category: "toys",
        phonics: "/bɔːl/",
        visualKey: "colorful_ball",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bouncy striped beach ball in red, yellow, and blue, isolated on a pure white background",
      },
      {
        word: "teddy bear",
        meaningVi: "gấu bông",
        category: "toys",
        phonics: "/ˈted.i beər/",
        visualKey: "teddy_bear",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cuddly brown plush teddy bear sitting cheerfully, isolated on a pure white background",
      },
      {
        word: "car",
        meaningVi: "ô tô đồ chơi",
        category: "toys",
        phonics: "/kɑːr/",
        visualKey: "toy_car",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a shiny red toy race car with big wheels, isolated on a pure white background",
      },
      {
        word: "kite",
        meaningVi: "con diều",
        category: "toys",
        phonics: "/kaɪt/",
        visualKey: "colorful_kite",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a diamond-shaped colorful kite with bows on its tail, isolated on a pure white background",
      },
      {
        word: "bike",
        meaningVi: "xe đạp",
        category: "toys",
        phonics: "/baɪk/",
        visualKey: "kids_bike",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a blue kids' bicycle with a front basket, isolated on a pure white background",
      },
      {
        word: "train",
        meaningVi: "tàu hỏa đồ chơi",
        category: "toys",
        phonics: "/treɪn/",
        visualKey: "toy_train",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful wooden toy train locomotive, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "This is my / your + [toy].",
        usageVi: "Chỉ và nói món đồ chơi ở gần là của mình hay của bạn",
        question: "Look in the toy box, Rosy! Which toy is mine?",
        answer: "This is your doll. And this is my teddy bear!",
        exampleVi: "Nhìn trong hộp đồ chơi kìa Rosy! Đồ chơi nào của tớ? – Đây là búp bê của cậu. Và đây là gấu bông của tớ!",
        visualKey: "cute_doll",
      },
      {
        pattern: "What's your favorite toy? – My favorite toy is a + [toy].",
        usageVi: "Hỏi và trả lời về món đồ chơi yêu thích nhất",
        question: "What's your favorite toy, Tim?",
        answer: "My favorite toy is a green train.",
        exampleVi: "Đồ chơi yêu thích của cậu là gì vậy Tim? – Đồ chơi yêu thích của tớ là chiếc tàu hỏa màu xanh lá.",
        visualKey: "toy_train",
      },
    ],
  },
  {
    id: "ff-g3-u2",
    bookId: "family-and-friends",
    grade: 3,
    semester: 1,
    unitNumber: 2,
    title: "Unit 2: That is his ruler",
    topicVi: "Đồ dùng học tập & Tính từ sở hữu his / her",
    phonicsFocus: [
      "e - /e/ (egg, elephant)",
      "f - /f/ (fan, fig)",
      "g - /ɡ/ (goat, gift)",
      "h - /h/ (hat, hamster)",
    ],
    vocabulary: [
      {
        word: "bag",
        meaningVi: "cặp sách",
        category: "school_things",
        phonics: "/bæɡ/",
        visualKey: "school_bag",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright blue primary school backpack, isolated on a pure white background",
      },
      {
        word: "pen",
        meaningVi: "bút mực",
        category: "school_things",
        phonics: "/pen/",
        visualKey: "blue_pen",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a neat blue ballpoint pen with cap, isolated on a pure white background",
      },
      {
        word: "pencil case",
        meaningVi: "hộp bút",
        category: "school_things",
        phonics: "/ˈpen.səl keɪs/",
        visualKey: "pencil_case",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a zippered yellow fabric pencil case with stars, isolated on a pure white background",
      },
      {
        word: "ruler",
        meaningVi: "thước kẻ",
        category: "school_things",
        phonics: "/ˈruː.lər/",
        visualKey: "plastic_ruler",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a straight green centimeter school ruler, isolated on a pure white background",
      },
      {
        word: "eraser",
        meaningVi: "cục tẩy (gôm)",
        category: "school_things",
        phonics: "/ɪˈreɪ.zər/",
        visualKey: "pink_eraser",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a clean pink and blue rectangular rubber eraser, isolated on a pure white background",
      },
      {
        word: "door",
        meaningVi: "cửa ra vào",
        category: "school_things",
        phonics: "/dɔːr/",
        visualKey: "classroom_door",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful wooden classroom door with a glass window, isolated on a pure white background",
      },
      {
        word: "window",
        meaningVi: "cửa sổ",
        category: "school_things",
        phonics: "/ˈwɪn.dəʊ/",
        visualKey: "classroom_window",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an open classroom window looking out at blue sky, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "This / That is his / her + [school thing].",
        usageVi: "Chỉ đồ vật ở gần (This) hoặc ở xa (That) của bạn nam (his) hoặc bạn nữ (her)",
        question: "Whose ruler is over there, Rosy?",
        answer: "That is his ruler. And this is her pencil case.",
        exampleVi: "Thước kẻ của ai ở đằng kia vậy Rosy? – Kia là thước kẻ của cậu ấy. Còn đây là hộp bút của bạn nữ ấy.",
        visualKey: "plastic_ruler",
      },
      {
        pattern: "Open the window. / Close the door.",
        usageVi: "Câu mệnh lệnh lịch sự trong lớp học",
        question: "It's warm in here, Tim. Can you help?",
        answer: "Sure, Miss Jones! Open the window, please.",
        exampleVi: "Trong lớp ấm quá Tim. Em giúp cô được không? – Vâng thưa cô Jones! Mở cửa sổ ra nhé.",
        visualKey: "classroom_window",
      },
    ],
  },
  {
    id: "ff-g3-u3",
    bookId: "family-and-friends",
    grade: 3,
    semester: 1,
    unitNumber: 3,
    title: "Unit 3: Let's find Mom!",
    topicVi: "Gia đình & Tìm vị trí đồ vật (in, on, under)",
    phonicsFocus: [
      "i - /ɪ/ (ink, ill)",
      "j - /dʒ/ (jelly, juice)",
      "k - /k/ (kite)",
      "l - /l/ (lion)",
      "m - /m/ (mom)",
    ],
    vocabulary: [
      {
        word: "mom",
        meaningVi: "mẹ",
        category: "family",
        phonics: "/mɒm/",
        visualKey: "family_mom",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling mom wearing a sunny yellow sweater, isolated on a pure white background",
      },
      {
        word: "dad",
        meaningVi: "bố",
        category: "family",
        phonics: "/dæd/",
        visualKey: "family_dad",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly dad smiling and holding a book, isolated on a pure white background",
      },
      {
        word: "sister",
        meaningVi: "chị / em gái",
        category: "family",
        phonics: "/ˈsɪs.tər/",
        visualKey: "family_sister",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling young girl sister waving cheerfully, isolated on a pure white background",
      },
      {
        word: "brother",
        meaningVi: "anh / em trai",
        category: "family",
        phonics: "/ˈbrʌð.ər/",
        visualKey: "family_brother",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful young boy brother smiling, isolated on a pure white background",
      },
      {
        word: "aunt",
        meaningVi: "cô, dì",
        category: "family",
        phonics: "/ɑːnt/",
        visualKey: "family_aunt",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a kind aunt wearing a light green blouse, isolated on a pure white background",
      },
      {
        word: "uncle",
        meaningVi: "chú, cậu, bác",
        category: "family",
        phonics: "/ˈʌŋ.kəl/",
        visualKey: "family_uncle",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful uncle with short hair and glasses, isolated on a pure white background",
      },
      {
        word: "cousin",
        meaningVi: "anh / chị / em họ",
        category: "family",
        phonics: "/ˈkʌz.ən/",
        visualKey: "family_cousin",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly cousin boy and girl smiling together, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Where is + [noun]? – It's in / on / under the + [noun].",
        usageVi: "Hỏi vị trí của một vật và trả lời với giới từ in, on, under",
        question: "Let's find Mom! Where is her bag, Billy?",
        answer: "It's on the chair!",
        exampleVi: "Hãy đi tìm mẹ nào! Túi của mẹ ở đâu vậy Billy? – Nó ở trên ghế kìa!",
        visualKey: "school_chair",
      },
      {
        pattern: "Their + [plural/singular noun] ...",
        usageVi: "Dùng tính từ sở hữu their (của họ / của các bạn ấy)",
        question: "Are those Tim and Rosy's books?",
        answer: "Yes! Their books are in the bag.",
        exampleVi: "Kia có phải sách của Tim và Rosy không? – Đúng rồi! Sách của các bạn ấy ở trong cặp.",
        visualKey: "school_bag",
      },
    ],
  },
  {
    id: "ff-g3-u4",
    bookId: "family-and-friends",
    grade: 3,
    semester: 1,
    unitNumber: 4,
    title: "Unit 4: I like monkeys!",
    topicVi: "Động vật sở thú & Sở thích (like / don't like)",
    phonicsFocus: [
      "Short vowel /æ/ CVC words (cat, fan, man, hat)",
      "n, o, p, q, r review",
    ],
    vocabulary: [
      {
        word: "elephant",
        meaningVi: "con voi",
        category: "animals",
        phonics: "/ˈel.ɪ.fənt/",
        visualKey: "zoo_elephant",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a large friendly gray elephant spraying water from its trunk, pure white background",
      },
      {
        word: "giraffe",
        meaningVi: "hươu cao cổ",
        category: "animals",
        phonics: "/dʒɪˈrɑːf/",
        visualKey: "tall_giraffe",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a tall yellow giraffe with brown spots nibbling leaves, pure white background",
      },
      {
        word: "monkey",
        meaningVi: "con khỉ",
        category: "animals",
        phonics: "/ˈmʌŋ.ki/",
        visualKey: "funny_monkey",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a playful brown monkey holding a banana, isolated on a pure white background",
      },
      {
        word: "big",
        meaningVi: "to lớn",
        category: "adjectives",
        phonics: "/bɪɡ/",
        visualKey: "adj_big",
        imagePrompt:
          "Cute flat vector primary textbook clipart comparing a big gray elephant next to a tiny mouse with arrow pointing to the elephant, pure white background",
      },
      {
        word: "tall",
        meaningVi: "cao",
        category: "adjectives",
        phonics: "/tɔːl/",
        visualKey: "adj_tall",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a very tall giraffe standing proudly next to a small bush, pure white background",
      },
      {
        word: "little",
        meaningVi: "nhỏ bé",
        category: "adjectives",
        phonics: "/ˈlɪt.əl/",
        visualKey: "adj_little",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a tiny cute blue bird sitting in cupped hands, pure white background",
      },
      {
        word: "fish",
        meaningVi: "con cá",
        category: "animals",
        phonics: "/fɪʃ/",
        visualKey: "gold_fish",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful orange goldfish blowing bubbles, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "I like + [plural animals]. / I don't like + [plural animals].",
        usageVi: "Nói về loài vật mà em thích hoặc không thích",
        question: "Look at the monkeys, Billy! Do you like them?",
        answer: "Yes! I like monkeys! They're little and funny.",
        exampleVi: "Nhìn đàn khỉ kìa Billy! Em có thích chúng không? – Có! Em thích khỉ lắm! Chúng nhỏ nhắn và vui nhộn.",
        visualKey: "funny_monkey",
      },
      {
        pattern: "They're + [adjective]. / It's + [adjective].",
        usageVi: "Dùng tính từ để miêu tả đặc điểm con vật",
        question: "What about elephants, Rosy?",
        answer: "I don't like elephants. They're very big!",
        exampleVi: "Thế còn voi thì sao hả Rosy? – Tớ không thích voi. Chúng to quá!",
        visualKey: "zoo_elephant",
      },
    ],
  },
  {
    id: "ff-g3-u5",
    bookId: "family-and-friends",
    grade: 3,
    semester: 1,
    unitNumber: 5,
    title: "Unit 5: Do you like yogurt?",
    topicVi: "Đồ ăn & Thức uống bổ dưỡng",
    phonicsFocus: ["Short vowel /e/ CVC words (bed, pen, red, Ken)"],
    vocabulary: [
      {
        word: "rice",
        meaningVi: "cơm",
        category: "food_drink",
        phonics: "/raɪs/",
        visualKey: "bowl_of_rice",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a blue ceramic bowl filled with fluffy white steamed rice, isolated on a pure white background",
      },
      {
        word: "meat",
        meaningVi: "thịt",
        category: "food_drink",
        phonics: "/miːt/",
        visualKey: "cooked_meat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a plate with appetizing roasted meat slices, isolated on a pure white background",
      },
      {
        word: "carrots",
        meaningVi: "cà rốt",
        category: "food_drink",
        phonics: "/ˈkær.əts/",
        visualKey: "orange_carrots",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two crunchy bright orange carrots with green tops, isolated on a pure white background",
      },
      {
        word: "yogurt",
        meaningVi: "sữa chua",
        category: "food_drink",
        phonics: "/ˈjɒɡ.ət/",
        visualKey: "strawberry_yogurt",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cup of creamy strawberry yogurt with a spoon, isolated on a pure white background",
      },
      {
        word: "bread",
        meaningVi: "bánh mì",
        category: "food_drink",
        phonics: "/bred/",
        visualKey: "loaf_of_bread",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a golden-brown sliced loaf of bread, isolated on a pure white background",
      },
      {
        word: "milk",
        meaningVi: "sữa",
        category: "food_drink",
        phonics: "/mɪlk/",
        visualKey: "milk_carton",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a blue-and-white milk carton next to a glass of fresh milk, pure white background",
      },
      {
        word: "juice",
        meaningVi: "nước trái cây",
        category: "food_drink",
        phonics: "/dʒuːs/",
        visualKey: "apple_juice",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a glass of golden apple juice with a straw, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Do you like + [food/drink]? – Yes, I do. / No, I don't.",
        usageVi: "Hỏi và trả lời xem bạn có thích món ăn hoặc thức uống nào không",
        question: "Do you like yogurt, Billy?",
        answer: "Yes, I do! Yum!",
        exampleVi: "Em có thích sữa chua không Billy? – Dạ có! Ngon tuyệt!",
        visualKey: "strawberry_yogurt",
      },
      {
        pattern: "What do you like? – I like + [food], but I don't like + [food].",
        usageVi: "Chia sẻ món ăn mình thích và không thích",
        question: "Do you like carrots, Tim?",
        answer: "No, I don't. I like rice and meat.",
        exampleVi: "Cậu có thích cà rốt không Tim? – Không, tớ không thích. Tớ thích cơm và thịt.",
        visualKey: "bowl_of_rice",
      },
    ],
  },
  {
    id: "ff-g3-u6",
    bookId: "family-and-friends",
    grade: 3,
    semester: 1,
    unitNumber: 6,
    title: "Unit 6: Look at the photos!",
    topicVi: "Kỷ niệm ở nhà & Khả năng vận động (can / can't)",
    phonicsFocus: ["Short vowel /ɪ/ CVC words (bin, fig, tin, big)"],
    vocabulary: [
      {
        word: "run",
        meaningVi: "chạy",
        category: "actions",
        phonics: "/rʌn/",
        visualKey: "action_run",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sporty schoolboy running happily in sneakers, isolated on a pure white background",
      },
      {
        word: "fly",
        meaningVi: "bay",
        category: "actions",
        phonics: "/flaɪ/",
        visualKey: "action_fly",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful parrot flying with wings spread wide, isolated on a pure white background",
      },
      {
        word: "swim",
        meaningVi: "bơi",
        category: "actions",
        phonics: "/swɪm/",
        visualKey: "action_swim",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy child wearing goggles swimming in blue water splashes, pure white background",
      },
      {
        word: "climb",
        meaningVi: "trèo, leo",
        category: "actions",
        phonics: "/klaɪm/",
        visualKey: "action_climb",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child climbing a playground rope ladder safely, isolated on a pure white background",
      },
      {
        word: "sing",
        meaningVi: "ca hát",
        category: "actions",
        phonics: "/sɪŋ/",
        visualKey: "action_sing",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful girl singing into a microphone with musical notes, pure white background",
      },
      {
        word: "draw",
        meaningVi: "vẽ tranh",
        category: "actions",
        phonics: "/drɔː/",
        visualKey: "action_draw",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child drawing a house on paper with colored pencils, pure white background",
      },
      {
        word: "photo",
        meaningVi: "bức ảnh",
        category: "rooms_house",
        phonics: "/ˈfəʊ.təʊ/",
        visualKey: "family_photo",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a framed colorful family photograph, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "He / She / It can + [verb]. / He / She / It can't + [verb].",
        usageVi: "Nói về khả năng ai đó hoặc con vật nào đó làm được hay không làm được",
        question: "Look at the photos, Holly! Look at my bird!",
        answer: "Wow! It can fly and sing, Max, but it can't swim!",
        exampleVi: "Xem những bức ảnh này Holly! Nhìn con chim của anh kìa! – Chà! Nó biết bay và hót anh Max ơi, nhưng nó không biết bơi!",
        visualKey: "action_fly",
      },
      {
        pattern: "Can you + [verb]? – Yes, I can. / No, I can't.",
        usageVi: "Hỏi và trả lời về khả năng của bạn",
        question: "Can you swim, Leo?",
        answer: "Yes, I can! I can swim very well.",
        exampleVi: "Cậu có biết bơi không Leo? – Có chứ! Tớ bơi rất giỏi.",
        visualKey: "action_swim",
      },
    ],
  },
  {
    id: "ff-g3-u7",
    bookId: "family-and-friends",
    grade: 3,
    semester: 2,
    unitNumber: 7,
    title: "Unit 7: Are these his trousers?",
    topicVi: "Trang phục thường ngày & Sở hữu",
    phonicsFocus: ["Short vowel /ɒ/ CVC words (dog, fox, log, box)"],
    vocabulary: [
      {
        word: "dress",
        meaningVi: "váy liền",
        category: "clothes",
        phonics: "/dres/",
        visualKey: "yellow_dress",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sunny yellow polka-dot dress, isolated on a pure white background",
      },
      {
        word: "socks",
        meaningVi: "đôi tất (vớ)",
        category: "clothes",
        phonics: "/sɒks/",
        visualKey: "warm_socks",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pair of blue and white ankle socks, isolated on a pure white background",
      },
      {
        word: "T-shirt",
        meaningVi: "áo thun ngắn tay",
        category: "clothes",
        phonics: "/ˈtiː.ʃɜːt/",
        visualKey: "red_tshirt",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright red T-shirt, clean bold outlines, isolated on a pure white background",
      },
      {
        word: "trousers",
        meaningVi: "quần tây / quần dài",
        category: "clothes",
        phonics: "/ˈtraʊ.zəz/",
        visualKey: "navy_trousers",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a neat pair of navy-blue school trousers, isolated on a pure white background",
      },
      {
        word: "shorts",
        meaningVi: "quần soóc",
        category: "clothes",
        phonics: "/ʃɔːts/",
        visualKey: "khaki_shorts",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pair of casual green summer shorts, isolated on a pure white background",
      },
      {
        word: "coat",
        meaningVi: "áo khoác dài",
        category: "clothes",
        phonics: "/kəʊt/",
        visualKey: "winter_coat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cozy orange winter coat with buttons, isolated on a pure white background",
      },
      {
        word: "hat",
        meaningVi: "cái mũ",
        category: "clothes",
        phonics: "/hæt/",
        visualKey: "sun_hat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful blue sun hat with a yellow ribbon, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Are these his / her + [plural clothes]? – Yes, they are. / No, they aren't.",
        usageVi: "Hỏi xác nhận quần áo dạng số nhiều của ai",
        question: "Are these his trousers, Mom?",
        answer: "Yes, they are. Put them in Billy's room, please.",
        exampleVi: "Đây có phải quần dài của em ấy không mẹ? – Đúng rồi con. Con cất vào phòng của Billy giúp mẹ nhé.",
        visualKey: "navy_trousers",
      },
      {
        pattern: "Every day I put on my + [clothes].",
        usageVi: "Nói về việc tự mặc trang phục mỗi ngày",
        question: "What do you put on before school, Tim?",
        answer: "I put on my T-shirt, my shorts, my socks, and my shoes!",
        exampleVi: "Trước khi đi học cậu mặc gì vậy Tim? – Tớ mặc áo thun, quần soóc, đi tất và mang giày!",
        visualKey: "red_tshirt",
      },
    ],
  },
  {
    id: "ff-g3-u8",
    bookId: "family-and-friends",
    grade: 3,
    semester: 2,
    unitNumber: 8,
    title: "Unit 8: Where's Grandma?",
    topicVi: "Ngôi nhà & Các tầng trong nhà",
    phonicsFocus: [
      "Short vowel /ʌ/ CVC words (rug, jug, sum, mum)",
      "Digraph /ʃ/ - sh introduction",
    ],
    vocabulary: [
      {
        word: "kitchen",
        meaningVi: "nhà bếp",
        category: "rooms_house",
        phonics: "/ˈkɪtʃ.ən/",
        visualKey: "room_kitchen",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful family kitchen with fridge and stove, isolated on a pure white background",
      },
      {
        word: "living room",
        meaningVi: "phòng khách",
        category: "rooms_house",
        phonics: "/ˈlɪv.ɪŋ ruːm/",
        visualKey: "room_living",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright living room with sofa, armchair, and TV, isolated on a pure white background",
      },
      {
        word: "dining room",
        meaningVi: "phòng ăn",
        category: "rooms_house",
        phonics: "/ˈdaɪ.nɪŋ ruːm/",
        visualKey: "room_dining",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a family dining room table set with plates, isolated on a pure white background",
      },
      {
        word: "bedroom",
        meaningVi: "phòng ngủ",
        category: "rooms_house",
        phonics: "/ˈbed.ruːm/",
        visualKey: "room_bedroom",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cozy bedroom with bed, nightstand, and lamp, isolated on a pure white background",
      },
      {
        word: "bathroom",
        meaningVi: "phòng tắm",
        category: "rooms_house",
        phonics: "/ˈbɑːθ.ruːm/",
        visualKey: "room_bathroom",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sparkling clean bathroom with shower and towel rack, pure white background",
      },
      {
        word: "garden",
        meaningVi: "khu vườn",
        category: "rooms_house",
        phonics: "/ˈɡɑː.dən/",
        visualKey: "house_garden",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a blooming backyard garden with flowers and a butterfly, pure white background",
      },
      {
        word: "upstairs",
        meaningVi: "ở tầng trên",
        category: "rooms_house",
        phonics: "/ˌʌpˈsteəz/",
        visualKey: "stairs_upstairs",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a wooden staircase inside a house with an arrow pointing upstairs, pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Where's + [person]? – He's / She's in the + [room].",
        usageVi: "Hỏi vị trí một người trong nhà",
        question: "Where's Grandma, Dad?",
        answer: "She's in the dining room.",
        exampleVi: "Bà đâu rồi hả bố? – Bà đang ở trong phòng ăn.",
        visualKey: "room_dining",
      },
      {
        pattern: "Where are + [people]? – They're in the + [room] / upstairs.",
        usageVi: "Hỏi vị trí của nhiều người trong nhà",
        question: "Are Rosy and Billy in the garden?",
        answer: "No, they aren't. They're upstairs in the bedroom.",
        exampleVi: "Rosy và Billy có ở ngoài vườn không? – Không, hai đứa ở trên lầu trong phòng ngủ.",
        visualKey: "stairs_upstairs",
      },
    ],
  },
  {
    id: "ff-g3-u9",
    bookId: "family-and-friends",
    grade: 3,
    semester: 2,
    unitNumber: 9,
    title: "Unit 9: Lunchtime!",
    topicVi: "Hộp cơm trưa ở trường (I have / I don't have)",
    phonicsFocus: ["Digraph /tʃ/ - ch (chair, teacher, chick, lunch)"],
    vocabulary: [
      {
        word: "lunchbox",
        meaningVi: "hộp đựng bữa trưa",
        category: "food_drink",
        phonics: "/ˈlʌntʃ.bɒks/",
        visualKey: "red_lunchbox",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an open red plastic student lunchbox, isolated on a pure white background",
      },
      {
        word: "sandwich",
        meaningVi: "bánh mì kẹp",
        category: "food_drink",
        phonics: "/ˈsæn.wɪdʒ/",
        visualKey: "cheese_sandwich",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a triangle sandwich with cheese, lettuce, and tomato, isolated on a pure white background",
      },
      {
        word: "drinks",
        meaningVi: "đồ uống",
        category: "food_drink",
        phonics: "/drɪŋks/",
        visualKey: "juice_drinks",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two small fruit juice boxes with straws, isolated on a pure white background",
      },
      {
        word: "banana",
        meaningVi: "quả chuối",
        category: "food_drink",
        phonics: "/bəˈnɑː.nə/",
        visualKey: "yellow_banana",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a ripe bright yellow banana, clean outlines, isolated on a pure white background",
      },
      {
        word: "cookie",
        meaningVi: "bánh quy",
        category: "food_drink",
        phonics: "/ˈkʊk.i/",
        visualKey: "chocolate_cookie",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a round golden chocolate-chip cookie, isolated on a pure white background",
      },
      {
        word: "tomato",
        meaningVi: "quả cà chua",
        category: "food_drink",
        phonics: "/təˈmɑː.təʊ/",
        visualKey: "red_tomato",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a plump red tomato with a green stem, isolated on a pure white background",
      },
      {
        word: "grapes",
        meaningVi: "chùm nho",
        category: "food_drink",
        phonics: "/ɡreɪps/",
        visualKey: "purple_grapes",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a juicy bunch of purple grapes with a green leaf, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "I have a / two + [food]. / I don't have a + [food].",
        usageVi: "Kể về những món có và không có trong hộp ăn trưa của mình",
        question: "It's lunchtime, Rosy! What's in your lunchbox?",
        answer: "I have two sandwiches and a banana. I don't have a cookie.",
        exampleVi: "Đến giờ ăn trưa rồi Rosy! Trong hộp trưa của cậu có gì thế? – Tớ có hai cái bánh mì kẹp và một quả chuối. Tớ không có bánh quy.",
        visualKey: "red_lunchbox",
      },
      {
        pattern: "Do you have an + [vowel noun]? – Yes, I do.",
        usageVi: "Phân biệt mạo từ a / an khi nói về đồ ăn",
        question: "Oh, Tim! I don't have my lunchbox!",
        answer: "Don't worry! I have an apple and a sandwich for you.",
        exampleVi: "Ôi Tim ơi! Tớ quên hộp cơm trưa rồi! – Đừng lo! Tớ có một quả táo và một chiếc bánh mì kẹp cho cậu đây.",
        visualKey: "cheese_sandwich",
      },
    ],
  },
  {
    id: "ff-g3-u10",
    bookId: "family-and-friends",
    grade: 3,
    semester: 2,
    unitNumber: 10,
    title: "Unit 10: A new friend!",
    topicVi: "Miêu tả ngoại hình bạn mới & Hình học",
    phonicsFocus: [
      "Digraph /ʃ/ - sh (shoes, sheep, fish)",
      "Digraph /θ/ - th (three, bath, teeth)",
    ],
    vocabulary: [
      {
        word: "long",
        meaningVi: "dài (tóc)",
        category: "adjectives",
        phonics: "/lɒŋ/",
        visualKey: "long_hair",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling schoolgirl with long flowing brown hair, isolated on a pure white background",
      },
      {
        word: "short",
        meaningVi: "ngắn (tóc) / thấp",
        category: "adjectives",
        phonics: "/ʃɔːt/",
        visualKey: "short_hair",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling schoolboy with neat short dark hair, isolated on a pure white background",
      },
      {
        word: "curly",
        meaningVi: "xoăn (tóc)",
        category: "adjectives",
        phonics: "/ˈkɜː.li/",
        visualKey: "curly_hair",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful child with bouncy curly brown hair, isolated on a pure white background",
      },
      {
        word: "straight",
        meaningVi: "thẳng (tóc)",
        category: "adjectives",
        phonics: "/streɪt/",
        visualKey: "straight_hair",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly girl with smooth straight black hair, isolated on a pure white background",
      },
      {
        word: "blond",
        meaningVi: "vàng hoe (màu tóc)",
        category: "adjectives",
        phonics: "/blɒnd/",
        visualKey: "blond_hair",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful girl with golden blond hair in a ponytail, isolated on a pure white background",
      },
      {
        word: "square",
        meaningVi: "hình vuông",
        category: "school_things",
        phonics: "/skweər/",
        visualKey: "shape_square",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright blue geometric square with a friendly smiling face, pure white background",
      },
      {
        word: "circle",
        meaningVi: "hình tròn",
        category: "school_things",
        phonics: "/ˈsɜː.kəl/",
        visualKey: "shape_circle",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sunny yellow geometric circle with a cute smile, pure white background",
      },
      {
        word: "triangle",
        meaningVi: "hình tam giác",
        category: "school_things",
        phonics: "/ˈtraɪ.æŋ.ɡəl/",
        visualKey: "shape_triangle",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright green geometric triangle with a happy smile, pure white background",
      },
    ],
    patterns: [
      {
        pattern: "He / She has + [hair/eyes]. / He / She doesn't have + [feature].",
        usageVi: "Miêu tả mái tóc và đôi mắt của một người bạn mới",
        question: "Tell me about your new friend, Rosy!",
        answer: "Her name is Amy. She has long blond hair and blue eyes.",
        exampleVi: "Kể cho tớ nghe về người bạn mới của cậu đi Rosy! – Tên bạn ấy là Amy. Bạn ấy có mái tóc vàng dài và đôi mắt xanh.",
        visualKey: "blond_hair",
      },
      {
        pattern: "Does he / she have + [feature]? – Yes, he/she does. / No, he/she doesn't.",
        usageVi: "Hỏi xác nhận đặc điểm ngoại hình của một người bạn",
        question: "What about Billy? Does he have straight hair?",
        answer: "No, he doesn't! He has curly brown hair.",
        exampleVi: "Còn Billy thì sao? Em ấy có tóc thẳng không? – Không đâu! Em ấy có mái tóc nâu xoăn.",
        visualKey: "curly_hair",
      },
    ],
  },
  {
    id: "ff-g3-u11",
    bookId: "family-and-friends",
    grade: 3,
    semester: 2,
    unitNumber: 11,
    title: "Unit 11: Look at the animals!",
    topicVi: "Động vật nông trại & Trang phục dã ngoại",
    phonicsFocus: [
      "Consonant blends /dr/, /tr/, /kr/ (drum, truck, crayon)",
    ],
    vocabulary: [
      {
        word: "cow",
        meaningVi: "con bò sữa",
        category: "animals",
        phonics: "/kaʊ/",
        visualKey: "farm_cow",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly black-and-white dairy cow smiling on grass, isolated on a pure white background",
      },
      {
        word: "goat",
        meaningVi: "con dê",
        category: "animals",
        phonics: "/ɡəʊt/",
        visualKey: "farm_goat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute light-brown farm goat with little horns, isolated on a pure white background",
      },
      {
        word: "horse",
        meaningVi: "con ngựa",
        category: "animals",
        phonics: "/hɔːs/",
        visualKey: "brown_horse",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly chestnut brown horse with a flowing mane, isolated on a pure white background",
      },
      {
        word: "sheep",
        meaningVi: "con cừu",
        category: "animals",
        phonics: "/ʃiːp/",
        visualKey: "fluffy_sheep",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a fluffy white woolly sheep smiling, isolated on a pure white background",
      },
      {
        word: "goose",
        meaningVi: "con ngỗng",
        category: "animals",
        phonics: "/ɡuːs/",
        visualKey: "white_goose",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a white farm goose with an orange beak, isolated on a pure white background",
      },
      {
        word: "boots",
        meaningVi: "đôi ủng / giày bốt",
        category: "clothes",
        phonics: "/buːts/",
        visualKey: "rain_boots",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pair of bright yellow rubber farm boots, isolated on a pure white background",
      },
      {
        word: "scarf",
        meaningVi: "khăn quàng cổ",
        category: "clothes",
        phonics: "/skɑːf/",
        visualKey: "knitted_scarf",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a warm red-and-white striped knitted scarf, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "This [animal] is bigger / smaller than that [animal].",
        usageVi: "So sánh đặc điểm to hơn, nhỏ hơn, nhanh hơn giữa các con vật",
        question: "Look at the farm animals, Holly! Look at the horse and the goat!",
        answer: "The horse is bigger than the goat, and the cow is bigger than the sheep!",
        exampleVi: "Nhìn các con vật ở trang trại kìa Holly! Nhìn con ngựa và con dê xem! – Con ngựa to hơn con dê, và con bò thì to hơn con cừu!",
        visualKey: "brown_horse",
      },
      {
        pattern: "What are you wearing? – I'm wearing + [clothes].",
        usageVi: "Hỏi và nói trang phục đang mặc khi đi thăm trang trại",
        question: "What are you wearing at the farm, Max?",
        answer: "I'm wearing green boots and a warm scarf.",
        exampleVi: "Anh mặc gì khi ở trang trại vậy Max? – Anh đang đi ủng xanh và quàng khăn ấm.",
        visualKey: "rain_boots",
      },
    ],
  },
  {
    id: "ff-g3-u12",
    bookId: "family-and-friends",
    grade: 3,
    semester: 2,
    unitNumber: 12,
    title: "Unit 12: Dinnertime! / Party time!",
    topicVi: "Bữa tối gia đình & Bữa tiệc vui vẻ",
    phonicsFocus: [
      "Review short vowels /æ/, /e/, /ɪ/, /ɒ/, /ʌ/ (cat, bed, fig, dog, bus)",
    ],
    vocabulary: [
      {
        word: "cake",
        meaningVi: "bánh kem / bánh ngọt",
        category: "food_drink",
        phonics: "/keɪk/",
        visualKey: "party_cake",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a festive strawberry birthday cake with candles, isolated on a pure white background",
      },
      {
        word: "ice cream",
        meaningVi: "kem",
        category: "food_drink",
        phonics: "/ˈaɪs kriːm/",
        visualKey: "ice_cream_cone",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a double-scoop pink and vanilla ice cream cone, isolated on a pure white background",
      },
      {
        word: "pizza",
        meaningVi: "bánh pi-da",
        category: "food_drink",
        phonics: "/ˈpiːt.sə/",
        visualKey: "cheese_pizza",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a tasty round cheese and tomato pizza with one slice pulled slightly out, pure white background",
      },
      {
        word: "chicken",
        meaningVi: "thịt gà",
        category: "food_drink",
        phonics: "/ˈtʃɪk.ɪn/",
        visualKey: "roast_chicken",
        imagePrompt:
          "Cute flat vector primary textbook clipart of crispy golden chicken drumsticks on a white plate, isolated on a pure white background",
      },
      {
        word: "noodles",
        meaningVi: "mì / phở",
        category: "food_drink",
        phonics: "/ˈnuː.dəlz/",
        visualKey: "bowl_of_noodles",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a warm bowl of noodles with chopsticks, isolated on a pure white background",
      },
      {
        word: "party",
        meaningVi: "bữa tiệc",
        category: "festivals",
        phonics: "/ˈpɑː.ti/",
        visualKey: "birthday_party",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful party bunting banners, confetti, and a party hat, isolated on a pure white background",
      },
      {
        word: "present",
        meaningVi: "món quà",
        category: "festivals",
        phonics: "/ˈprez.ənt/",
        visualKey: "gift_present",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a wrapped gift box in blue paper with a big red ribbon bow, pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Would you like some + [food/drink]? – Yes, please. / No, thanks.",
        usageVi: "Mời đồ ăn, thức uống lịch sự trong bữa tối hoặc bữa tiệc",
        question: "It's dinnertime! Would you like some noodles, Amy?",
        answer: "Yes, please, Grandma! And some chicken, too.",
        exampleVi: "Đến giờ ăn tối rồi! Cháu có muốn ăn chút mì không Amy? – Dạ có ạ, bà ơi! Cho cháu thêm chút thịt gà nữa ạ.",
        visualKey: "bowl_of_noodles",
      },
      {
        pattern: "What do you like for the party? – I like + [food].",
        usageVi: "Hỏi ý kiến chọn món cho bữa tiệc",
        question: "It's Billy's party! Do you like cake and ice cream, Leo?",
        answer: "Yes, I do! Let's open the presents!",
        exampleVi: "Tiệc của Billy đến rồi! Cậu có thích bánh kem và kem không Leo? – Có chứ! Cùng mở quà thôi nào!",
        visualKey: "party_cake",
      },
    ],
  },
];

const GRADE_4_UNITS: CurriculumUnit[] = [
  {
    id: "ff-g4-u1",
    bookId: "family-and-friends",
    grade: 4,
    semester: 1,
    unitNumber: 1,
    title: "Unit 1: They're firefighters!",
    topicVi: "Nghề nghiệp trong cộng đồng",
    phonicsFocus: [
      "Two-syllable word stress on job nouns (doctor, pilot, teacher, farmer)",
    ],
    vocabulary: [
      {
        word: "teacher",
        meaningVi: "giáo viên",
        category: "jobs",
        phonics: "/ˈtiː.tʃər/",
        visualKey: "job_teacher",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly female teacher pointing at a green chalkboard, isolated on a pure white background",
      },
      {
        word: "student",
        meaningVi: "học sinh",
        category: "jobs",
        phonics: "/ˈstjuː.dənt/",
        visualKey: "job_student",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful primary school student wearing a backpack and holding a book, pure white background",
      },
      {
        word: "doctor",
        meaningVi: "bác sĩ",
        category: "jobs",
        phonics: "/ˈdɒk.tər/",
        visualKey: "job_doctor",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a kind doctor in a white lab coat with a stethoscope, isolated on a pure white background",
      },
      {
        word: "pilot",
        meaningVi: "phi công",
        category: "jobs",
        phonics: "/ˈpaɪ.lət/",
        visualKey: "job_pilot",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling airplane pilot in navy uniform and cap, isolated on a pure white background",
      },
      {
        word: "firefighter",
        meaningVi: "lính cứu hỏa",
        category: "jobs",
        phonics: "/ˈfaɪəˌfaɪ.tər/",
        visualKey: "job_firefighter",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a brave firefighter wearing a yellow helmet and red coat, isolated on a pure white background",
      },
      {
        word: "farmer",
        meaningVi: "nông dân",
        category: "jobs",
        phonics: "/ˈfɑː.mər/",
        visualKey: "job_farmer",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful farmer in a straw hat holding a basket of vegetables, pure white background",
      },
      {
        word: "police officer",
        meaningVi: "cảnh sát",
        category: "jobs",
        phonics: "/pəˈliːs ˌɒf.ɪ.sər/",
        visualKey: "job_police_officer",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly police officer in blue uniform waving, isolated on a pure white background",
      },
      {
        word: "office worker",
        meaningVi: "nhân viên văn phòng",
        category: "jobs",
        phonics: "/ˈɒf.ɪs ˌwɜː.kər/",
        visualKey: "job_office_worker",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling office worker holding a laptop and folder, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "We're / They're + [plural jobs].",
        usageVi: "Giới thiệu nghề nghiệp của nhiều người",
        question: "Who are those brave people, Max?",
        answer: "They're firefighters! They help people every day.",
        exampleVi: "Những người dũng cảm kia là ai vậy Max? – Họ là lính cứu hỏa! Họ giúp đỡ mọi người mỗi ngày.",
        visualKey: "job_firefighter",
      },
      {
        pattern: "What does he / she do? – He's / She's a + [job].",
        usageVi: "Hỏi và trả lời về nghề nghiệp của một người",
        question: "What does your uncle do, Rosy?",
        answer: "He's a pilot, and my aunt is a doctor.",
        exampleVi: "Chú của cậu làm nghề gì vậy Rosy? – Chú tớ là phi công, còn cô tớ là bác sĩ.",
        visualKey: "job_pilot",
      },
    ],
  },
  {
    id: "ff-g4-u2",
    bookId: "family-and-friends",
    grade: 4,
    semester: 1,
    unitNumber: 2,
    title: "Unit 2: Does he work in a police station?",
    topicVi: "Nơi làm việc quanh thành phố",
    phonicsFocus: [
      "Magic e long vowel a_e - /eɪ/ (lake, face, gate, plane)",
    ],
    vocabulary: [
      {
        word: "hospital",
        meaningVi: "bệnh viện",
        category: "places",
        phonics: "/ˈhɒs.pɪ.təl/",
        visualKey: "place_hospital",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a clean white hospital building with a red cross sign, isolated on a pure white background",
      },
      {
        word: "airport",
        meaningVi: "sân bay",
        category: "places",
        phonics: "/ˈeə.pɔːt/",
        visualKey: "place_airport",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an airport control tower with an airplane taking off, isolated on a pure white background",
      },
      {
        word: "police station",
        meaningVi: "đồn cảnh sát",
        category: "places",
        phonics: "/pəˈliːs ˌsteɪ.ʃən/",
        visualKey: "place_police_station",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a blue police station building with a badge emblem, isolated on a pure white background",
      },
      {
        word: "fire station",
        meaningVi: "trạm cứu hỏa",
        category: "places",
        phonics: "/ˈfaɪə ˌsteɪ.ʃən/",
        visualKey: "place_fire_station",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright red fire station with a fire truck parked inside, isolated on a pure white background",
      },
      {
        word: "store",
        meaningVi: "cửa hàng",
        category: "places",
        phonics: "/stɔːr/",
        visualKey: "place_store",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cozy neighborhood shop with a striped awning, isolated on a pure white background",
      },
      {
        word: "bank",
        meaningVi: "ngân hàng",
        category: "places",
        phonics: "/bæŋk/",
        visualKey: "place_bank",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a neat city bank building with columns and a coin icon, isolated on a pure white background",
      },
      {
        word: "farm",
        meaningVi: "nông trại",
        category: "places",
        phonics: "/fɑːm/",
        visualKey: "place_farm",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a red wooden barn and green fields on a sunny farm, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Does he / she work in a + [place]? – Yes, he/she does. / No, he/she doesn't.",
        usageVi: "Hỏi xác nhận nơi làm việc của một người",
        question: "Does your dad work in a police station, Tim?",
        answer: "No, he doesn't. He works in a bank.",
        exampleVi: "Bố cậu có làm việc ở đồn cảnh sát không Tim? – Không, bố tớ làm việc ở ngân hàng.",
        visualKey: "place_bank",
      },
      {
        pattern: "Where does he / she work? – He / She works in a(n) + [place].",
        usageVi: "Hỏi và trả lời cụ thể nơi ai đó làm việc",
        question: "Where does your mom work, Holly?",
        answer: "She's a doctor. She works in a hospital.",
        exampleVi: "Mẹ cậu làm việc ở đâu vậy Holly? – Mẹ tớ là bác sĩ. Mẹ làm việc ở bệnh viện.",
        visualKey: "place_hospital",
      },
    ],
  },
  {
    id: "ff-g4-u3",
    bookId: "family-and-friends",
    grade: 4,
    semester: 1,
    unitNumber: 3,
    title: "Unit 3: Would you like a bubble tea?",
    topicVi: "Gọi món ăn, thức uống & Giá tiền (Số 20–100)",
    phonicsFocus: [
      "Magic e long vowel i_e - /aɪ/ (bike, kite, nine, white, line)",
    ],
    vocabulary: [
      {
        word: "bubble tea",
        meaningVi: "trà sữa trân châu",
        category: "food_drink",
        phonics: "/ˈbʌb.əl tiː/",
        visualKey: "bubble_tea",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cup of milk bubble tea with tapioca pearls and a wide straw, pure white background",
      },
      {
        word: "fries",
        meaningVi: "khoai tây chiên",
        category: "food_drink",
        phonics: "/fraɪz/",
        visualKey: "french_fries",
        imagePrompt:
          "Cute flat vector primary textbook clipart of crispy golden french fries in a red paper carton, isolated on a pure white background",
      },
      {
        word: "noodles",
        meaningVi: "mì / bún / phở",
        category: "food_drink",
        phonics: "/ˈnuː.dəlz/",
        visualKey: "hot_noodles",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a steaming bowl of Vietnamese noodle soup with herbs, isolated on a pure white background",
      },
      {
        word: "pizza",
        meaningVi: "bánh pi-da",
        category: "food_drink",
        phonics: "/ˈpiːt.sə/",
        visualKey: "slice_pizza",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a delicious cheesy pizza slice, clean outlines, isolated on a pure white background",
      },
      {
        word: "chicken",
        meaningVi: "thịt gà",
        category: "food_drink",
        phonics: "/ˈtʃɪk.ɪn/",
        visualKey: "fried_chicken",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two golden roast chicken drumsticks on a plate, isolated on a pure white background",
      },
      {
        word: "watermelon",
        meaningVi: "dưa hấu",
        category: "food_drink",
        phonics: "/ˈwɔː.təˌmel.ən/",
        visualKey: "red_watermelon",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a juicy red watermelon wedge with black seeds and green rind, pure white background",
      },
      {
        word: "fifty",
        meaningVi: "số năm mươi (50)",
        category: "numbers",
        phonics: "/ˈfɪf.ti/",
        visualKey: "number_fifty",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright orange number 50 on a price tag badge, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Would you like a / some + [food/drink]? – Yes, please. / No, thanks.",
        usageVi: "Mời hoặc đề nghị món ăn, thức uống một cách lịch sự",
        question: "Would you like a bubble tea, Amy?",
        answer: "Yes, please! And some fries, too.",
        exampleVi: "Cậu có muốn uống một ly trà sữa không Amy? – Có chứ, làm ơn nhé! Và một ít khoai tây chiên nữa.",
        visualKey: "bubble_tea",
      },
      {
        pattern: "What would you like? – I'd like + [food/drink], please. / How much is it?",
        usageVi: "Hỏi khách muốn dùng gì và hỏi giá tiền",
        question: "What would you like, Leo? How much is the pizza?",
        answer: "I'd like a pizza, please. It's fifty thousand dong.",
        exampleVi: "Cậu muốn gọi món gì hả Leo? Bánh pi-da bao nhiêu tiền? – Cho tớ một bánh pi-da nhé. Giá năm mươi nghìn đồng.",
        visualKey: "slice_pizza",
      },
    ],
  },
  {
    id: "ff-g4-u4",
    bookId: "family-and-friends",
    grade: 4,
    semester: 1,
    unitNumber: 4,
    title: "Unit 4: We have English!",
    topicVi: "Thời khóa biểu môn học & Các phòng ở trường",
    phonicsFocus: [
      "Magic e long vowel o_e - /əʊ/ (stone, bone, rope, home)",
    ],
    vocabulary: [
      {
        word: "English",
        meaningVi: "môn Tiếng Anh",
        category: "school_things",
        phonics: "/ˈɪŋ.ɡlɪʃ/",
        visualKey: "subject_english",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an open English textbook with ABC letters floating above, isolated on a pure white background",
      },
      {
        word: "math",
        meaningVi: "môn Toán",
        category: "school_things",
        phonics: "/mæθ/",
        visualKey: "subject_math",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a math book, ruler, and colorful plus and equals symbols, isolated on a pure white background",
      },
      {
        word: "art",
        meaningVi: "môn Mỹ thuật",
        category: "school_things",
        phonics: "/ɑːt/",
        visualKey: "subject_art",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a wooden artist palette with colorful paints and two brushes, pure white background",
      },
      {
        word: "PE",
        meaningVi: "môn Thể dục",
        category: "school_things",
        phonics: "/ˌpiː ˈiː/",
        visualKey: "subject_pe",
        imagePrompt:
          "Cute flat vector primary textbook clipart of sporty sneakers, a whistle, and a basketball for PE class, pure white background",
      },
      {
        word: "music",
        meaningVi: "môn Âm nhạc",
        category: "school_things",
        phonics: "/ˈmjuː.zɪk/",
        visualKey: "subject_music",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a tambourine, recorder flute, and colorful musical notes, pure white background",
      },
      {
        word: "school yard",
        meaningVi: "sân trường",
        category: "places",
        phonics: "/ˈskuːl jɑːd/",
        visualKey: "school_yard",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sunny primary school yard with trees and basketball hoop, pure white background",
      },
      {
        word: "computer room",
        meaningVi: "phòng Tin học",
        category: "places",
        phonics: "/kəmˈpjuː.tə ruːm/",
        visualKey: "computer_room",
        imagePrompt:
          "Cute flat vector primary textbook clipart of neat student desks with desktop computers in a school lab, pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What do we have on + [Day]? – We have + [subjects].",
        usageVi: "Hỏi và trả lời thời khóa biểu môn học vào các thứ trong tuần",
        question: "What do we have on Monday, Tim?",
        answer: "We have English, math, and PE.",
        exampleVi: "Thứ Hai chúng mình có những môn gì vậy Tim? – Chúng mình có Tiếng Anh, Toán và Thể dục.",
        visualKey: "subject_english",
      },
      {
        pattern: "When do we have + [subject]? – We have [subject] on + [Day].",
        usageVi: "Hỏi môn học diễn ra vào ngày nào và mang theo đồ dùng gì",
        question: "When do we have art, Rosy?",
        answer: "We have art on Thursday in the art room!",
        exampleVi: "Khi nào chúng mình học Mỹ thuật vậy Rosy? – Chúng mình học Mỹ thuật vào thứ Năm ở phòng vẽ!",
        visualKey: "subject_art",
      },
    ],
  },
  {
    id: "ff-g4-u5",
    bookId: "family-and-friends",
    grade: 4,
    semester: 1,
    unitNumber: 5,
    title: "Unit 5: We're having fun at the beach!",
    topicVi: "Hoạt động vui chơi trên bãi biển (Thì hiện tại tiếp diễn)",
    phonicsFocus: [
      "Magic e long vowel u_e - /juː/ & /uː/ (cube, flute, June, tube)",
    ],
    vocabulary: [
      {
        word: "read",
        meaningVi: "đọc sách",
        category: "actions",
        phonics: "/riːd/",
        visualKey: "beach_read",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a boy sitting on a beach chair reading a comic book, isolated on a pure white background",
      },
      {
        word: "surf",
        meaningVi: "lướt sóng",
        category: "hobbies_sports",
        phonics: "/sɜːf/",
        visualKey: "beach_surf",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sporty boy balancing happily on a surfboard over a blue wave, pure white background",
      },
      {
        word: "play with a ball",
        meaningVi: "chơi bóng",
        category: "hobbies_sports",
        phonics: "/pleɪ wɪð ə bɔːl/",
        visualKey: "play_beach_ball",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two kids tossing a colorful beach ball on golden sand, isolated on a pure white background",
      },
      {
        word: "go on a boat",
        meaningVi: "đi thuyền",
        category: "hobbies_sports",
        phonics: "/ɡəʊ ɒn ə bəʊt/",
        visualKey: "go_on_boat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of happy children wearing life jackets riding in a small boat, pure white background",
      },
      {
        word: "snorkel",
        meaningVi: "lặn với ống thở",
        category: "hobbies_sports",
        phonics: "/ˈsnɔː.kəl/",
        visualKey: "beach_snorkel",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child wearing a diving mask and snorkel swimming near tropical fish, pure white background",
      },
      {
        word: "collect shells",
        meaningVi: "nhặt vỏ sò",
        category: "hobbies_sports",
        phonics: "/kəˈlekt ʃelz/",
        visualKey: "collect_shells",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a girl picking pastel seashells into a yellow beach bucket, pure white background",
      },
      {
        word: "sit in the sun",
        meaningVi: "tắm nắng",
        category: "actions",
        phonics: "/sɪt ɪn ðə sʌn/",
        visualKey: "sit_in_sun",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a person wearing sunglasses relaxing on a striped beach towel, pure white background",
      },
    ],
    patterns: [
      {
        pattern: "I'm + [V-ing]. / I'm not + [V-ing].",
        usageVi: "Nói về hoạt động bản thân đang làm hoặc không đang làm lúc này",
        question: "Are you surfing with Leo, Max?",
        answer: "No! I'm not surfing. I'm reading a book on the beach!",
        exampleVi: "Cậu đang lướt sóng cùng Leo hả Max? – Không! Tớ không lướt sóng. Tớ đang đọc sách trên bãi biển!",
        visualKey: "beach_read",
      },
      {
        pattern: "He's / She's / We're / They're + [V-ing].",
        usageVi: "Kể về hoạt động mọi người đang làm tại bãi biển",
        question: "What are Amy and Holly doing?",
        answer: "They're collecting shells, and Leo is surfing!",
        exampleVi: "Amy và Holly đang làm gì thế? – Hai bạn ấy đang nhặt vỏ sò, còn Leo đang lướt sóng!",
        visualKey: "collect_shells",
      },
    ],
  },
  {
    id: "ff-g4-u6",
    bookId: "family-and-friends",
    grade: 4,
    semester: 1,
    unitNumber: 6,
    title: "Unit 6: Funny monkeys!",
    topicVi: "Thế giới động vật sở thú & Câu hỏi hiện tại tiếp diễn",
    phonicsFocus: [
      "Long vowel /iː/ - ee, ea (tree, green, three, cheese, beach)",
    ],
    vocabulary: [
      {
        word: "penguin",
        meaningVi: "chim cánh cụt",
        category: "animals",
        phonics: "/ˈpeŋ.ɡwɪn/",
        visualKey: "cute_penguin",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful black-and-white penguin waddling on ice, isolated on a pure white background",
      },
      {
        word: "zebra",
        meaningVi: "ngựa vằn",
        category: "animals",
        phonics: "/ˈzeb.rə/",
        visualKey: "zoo_zebra",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly striped zebra trotting happily, isolated on a pure white background",
      },
      {
        word: "kangaroo",
        meaningVi: "chuột túi",
        category: "animals",
        phonics: "/ˌkæŋ.ɡərˈuː/",
        visualKey: "aus_kangaroo",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly brown kangaroo with a baby joey in its pouch, pure white background",
      },
      {
        word: "camel",
        meaningVi: "lạc đà",
        category: "animals",
        phonics: "/ˈkæm.əl/",
        visualKey: "desert_camel",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling golden-brown camel with two humps, isolated on a pure white background",
      },
      {
        word: "lizard",
        meaningVi: "thằn lằn",
        category: "animals",
        phonics: "/ˈlɪz.əd/",
        visualKey: "green_lizard",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a small friendly bright-green lizard resting on a rock, pure white background",
      },
      {
        word: "wear a hat",
        meaningVi: "đội mũ",
        category: "actions",
        phonics: "/weər ə hæt/",
        visualKey: "monkey_wear_hat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a funny brown monkey wearing a yellow sun hat, isolated on a pure white background",
      },
      {
        word: "take a photo",
        meaningVi: "chụp ảnh",
        category: "actions",
        phonics: "/teɪk ə ˈfəʊ.təʊ/",
        visualKey: "take_a_photo",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a girl holding up a digital camera taking a picture, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What are you / they doing? – We're / They're + [V-ing].",
        usageVi: "Hỏi và trả lời các con vật hoặc mọi người đang làm gì",
        question: "Look at those funny monkeys, Holly! What are they doing?",
        answer: "One monkey is wearing a hat, and the others are eating bananas!",
        exampleVi: "Nhìn mấy chú khỉ ngộ nghĩnh kìa Holly! Chúng đang làm gì vậy? – Một chú khỉ đang đội mũ, còn những chú khác đang ăn chuối!",
        visualKey: "monkey_wear_hat",
      },
      {
        pattern: "Is he / she / it + [V-ing]? – Yes, it is. / No, it isn't.",
        usageVi: "Hỏi xác nhận hành động đang diễn ra tại thời điểm nói",
        question: "Is Amy writing in a notebook, Leo?",
        answer: "No, she isn't. She's taking a photo of the penguins!",
        exampleVi: "Amy đang viết vào sổ hả Leo? – Không đâu. Em ấy đang chụp ảnh đàn chim cánh cụt!",
        visualKey: "take_a_photo",
      },
    ],
  },
  {
    id: "ff-g4-u7",
    bookId: "family-and-friends",
    grade: 4,
    semester: 2,
    unitNumber: 7,
    title: "Unit 7: It isn't cold today!",
    topicVi: "Thời tiết & Hoạt động ngoài trời",
    phonicsFocus: [
      "Long vowel /eɪ/ - ai, ay (rain, train, Monday, tray)",
    ],
    vocabulary: [
      {
        word: "raining",
        meaningVi: "trời đang mưa",
        category: "weather",
        phonics: "/ˈreɪ.nɪŋ/",
        visualKey: "weather_raining",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a soft blue raincloud dropping gentle raindrops, isolated on a pure white background",
      },
      {
        word: "windy",
        meaningVi: "trời nhiều gió",
        category: "weather",
        phonics: "/ˈwɪn.di/",
        visualKey: "weather_windy",
        imagePrompt:
          "Cute flat vector primary textbook clipart of swirling wind gusts bending a green tree with flying leaves, pure white background",
      },
      {
        word: "sunny",
        meaningVi: "trời nắng",
        category: "weather",
        phonics: "/ˈsʌn.i/",
        visualKey: "weather_sunny",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright smiling golden sun with warm rays, isolated on a pure white background",
      },
      {
        word: "snowing",
        meaningVi: "trời có tuyết rơi",
        category: "weather",
        phonics: "/ˈsnəʊ.ɪŋ/",
        visualKey: "weather_snowing",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a winter cloud with cute white snowflakes falling, isolated on a pure white background",
      },
      {
        word: "fly a kite",
        meaningVi: "thả diều",
        category: "hobbies_sports",
        phonics: "/flaɪ ə kaɪt/",
        visualKey: "fly_a_kite",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy boy flying a diamond kite on a breezy hill, isolated on a pure white background",
      },
      {
        word: "make a snowman",
        meaningVi: "đắp người tuyết",
        category: "hobbies_sports",
        phonics: "/meɪk ə ˈsnəʊ.mæn/",
        visualKey: "make_snowman",
        imagePrompt:
          "Cute flat vector primary textbook clipart of kids building a cheerful snowman with a carrot nose and scarf, pure white background",
      },
      {
        word: "go outside",
        meaningVi: "ra ngoài chơi",
        category: "actions",
        phonics: "/ɡəʊ ˌaʊtˈsaɪd/",
        visualKey: "go_outside",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two children stepping out an open house door into sunny park grass, pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What's the weather like? – It's + [weather].",
        usageVi: "Hỏi và miêu tả thời tiết hôm nay",
        question: "What's the weather like today, Rosy?",
        answer: "It isn't cold today! It's sunny and windy.",
        exampleVi: "Thời tiết hôm nay thế nào vậy Rosy? – Hôm nay trời không lạnh đâu! Trời nắng và có gió.",
        visualKey: "weather_sunny",
      },
      {
        pattern: "Put on / Don't put on your + [clothes]. / Let's + [activity]!",
        usageVi: "Khuyên mặc trang phục hoặc rủ bạn vui chơi phù hợp thời tiết",
        question: "It's windy outside, Tim! What can we do?",
        answer: "Don't put on your heavy coat. Let's go outside and fly a kite!",
        exampleVi: "Bên ngoài đang có gió kìa Tim! Chúng mình làm gì nhỉ? – Đừng mặc áo khoác dày. Hãy ra ngoài và thả diều thôi!",
        visualKey: "fly_a_kite",
      },
    ],
  },
  {
    id: "ff-g4-u8",
    bookId: "family-and-friends",
    grade: 4,
    semester: 2,
    unitNumber: 8,
    title: "Unit 8: Let's buy presents!",
    topicVi: "Mua quà tặng & Ngày lễ đặc biệt",
    phonicsFocus: [
      "Consonant blends /ɡl/, /kl/, /sl/ (gloves, glue, clock, cloud, slide, slippers)",
    ],
    vocabulary: [
      {
        word: "present",
        meaningVi: "món quà",
        category: "festivals",
        phonics: "/ˈprez.ənt/",
        visualKey: "birthday_present",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful polka-dot gift box tied with a golden ribbon, isolated on a pure white background",
      },
      {
        word: "candle",
        meaningVi: "ngọn nến",
        category: "festivals",
        phonics: "/ˈkæn.dəl/",
        visualKey: "party_candle",
        imagePrompt:
          "Cute flat vector primary textbook clipart of three striped birthday candles with warm little flames, isolated on a pure white background",
      },
      {
        word: "balloon",
        meaningVi: "bóng bay",
        category: "festivals",
        phonics: "/bəˈluːn/",
        visualKey: "bunch_balloons",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bunch of three colorful party balloons tied together, isolated on a pure white background",
      },
      {
        word: "card",
        meaningVi: "thiệp chúc mừng",
        category: "festivals",
        phonics: "/kɑːd/",
        visualKey: "greeting_card",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an open greeting card decorated with a red heart and stars, pure white background",
      },
      {
        word: "candy",
        meaningVi: "kẹo ngọt",
        category: "food_drink",
        phonics: "/ˈkæn.di/",
        visualKey: "sweet_candy",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful wrapped fruit candies and a swirl lollipop, isolated on a pure white background",
      },
      {
        word: "chocolate",
        meaningVi: "sô-cô-la",
        category: "food_drink",
        phonics: "/ˈtʃɒk.lət/",
        visualKey: "chocolate_box",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a heart-shaped red gift box of chocolates, isolated on a pure white background",
      },
      {
        word: "tie",
        meaningVi: "cà vạt",
        category: "clothes",
        phonics: "/taɪ/",
        visualKey: "striped_tie",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a neat blue-and-yellow striped necktie for Dad, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What does he / she like? – He / She likes + [noun].",
        usageVi: "Nói về sở thích của người thân để chọn quà phù hợp",
        question: "Let's buy presents for Mom, Billy! What does she like?",
        answer: "She likes chocolate and flowers. She doesn't like candy.",
        exampleVi: "Hãy mua quà cho mẹ nào Billy! Mẹ thích gì nhỉ? – Mẹ thích sô-cô-la và hoa. Mẹ không thích kẹo.",
        visualKey: "chocolate_box",
      },
      {
        pattern: "Does he / she like + [noun]? – Yes, he/she does. / No, he/she doesn't.",
        usageVi: "Hỏi xác nhận sở thích của một người",
        question: "Does Dad like this blue tie, Rosy?",
        answer: "Yes, he does! Let's make a card for him, too.",
        exampleVi: "Bố có thích chiếc cà vạt màu xanh này không Rosy? – Có đấy! Chúng mình làm thêm một tấm thiệp tặng bố nữa nhé.",
        visualKey: "striped_tie",
      },
    ],
  },
  {
    id: "ff-g4-u9",
    bookId: "family-and-friends",
    grade: 4,
    semester: 2,
    unitNumber: 9,
    title: "Unit 9: What time is it?",
    topicVi: "Giờ giấc & Hoạt động sinh hoạt hằng ngày",
    phonicsFocus: [
      "Long vowel /əʊ/ - oa, ow (goat, coat, boat, snow, yellow, window)",
    ],
    vocabulary: [
      {
        word: "get up",
        meaningVi: "thức dậy",
        category: "daily_routines",
        phonics: "/ɡet ʌp/",
        visualKey: "routine_get_up",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful child stretching in bed as morning sunlight shines in, pure white background",
      },
      {
        word: "have breakfast",
        meaningVi: "ăn sáng",
        category: "daily_routines",
        phonics: "/hæv ˈbrek.fəst/",
        visualKey: "routine_breakfast",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a schoolboy eating toast, egg, and milk for breakfast, pure white background",
      },
      {
        word: "go to school",
        meaningVi: "đi học",
        category: "daily_routines",
        phonics: "/ɡəʊ tə skuːl/",
        visualKey: "routine_go_school",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two smiling students walking toward a primary school building, pure white background",
      },
      {
        word: "go home",
        meaningVi: "đi về nhà",
        category: "daily_routines",
        phonics: "/ɡəʊ həʊm/",
        visualKey: "routine_go_home",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy student walking home toward a cozy house in afternoon, pure white background",
      },
      {
        word: "have dinner",
        meaningVi: "ăn tối",
        category: "daily_routines",
        phonics: "/hæv ˈdɪn.ər/",
        visualKey: "routine_dinner",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a happy family eating dinner together around a table, pure white background",
      },
      {
        word: "go to bed",
        meaningVi: "đi ngủ",
        category: "daily_routines",
        phonics: "/ɡəʊ tə bed/",
        visualKey: "routine_go_bed",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child sleeping peacefully under a starry blanket at night, pure white background",
      },
      {
        word: "o'clock",
        meaningVi: "giờ đúng",
        category: "time_days",
        phonics: "/əˈklɒk/",
        visualKey: "clock_seven",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a round colorful wall clock showing exactly seven o'clock, pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What time is it? – It's + [hour] o'clock / [hour] [minutes].",
        usageVi: "Hỏi và trả lời thời gian trên đồng hồ",
        question: "What time is it, Mom?",
        answer: "It's six forty-five! Time to have breakfast, Max.",
        exampleVi: "Mấy giờ rồi hả mẹ? – Sáu giờ bốn mươi lăm rồi! Đến giờ ăn sáng rồi Max ơi.",
        visualKey: "clock_seven",
      },
      {
        pattern: "What time does he / she + [routine]? – He / She + [V-s/es] at + [time].",
        usageVi: "Hỏi giờ giấc sinh hoạt hằng ngày của một người",
        question: "What time does Holly go to school?",
        answer: "She goes to school at seven fifteen, and she goes to bed at nine o'clock.",
        exampleVi: "Mấy giờ Holly đi học? – Em ấy đi học lúc bảy giờ mười lăm và đi ngủ lúc chín giờ đúng.",
        visualKey: "routine_go_school",
      },
    ],
  },
  {
    id: "ff-g4-u10",
    bookId: "family-and-friends",
    grade: 4,
    semester: 2,
    unitNumber: 10,
    title: "Unit 10: Do you have any hobbies?",
    topicVi: "Sở thích, Bộ sưu tập & Thói quen giải trí",
    phonicsFocus: [
      "Long vowel /aɪ/ - igh, y (night, light, right, sky, dry, fly)",
    ],
    vocabulary: [
      {
        word: "play chess",
        meaningVi: "chơi cờ vua",
        category: "hobbies_sports",
        phonics: "/pleɪ tʃes/",
        visualKey: "hobby_chess",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two children playing chess on a checkered chessboard, isolated on a pure white background",
      },
      {
        word: "do gymnastics",
        meaningVi: "tập thể dục dụng cụ",
        category: "hobbies_sports",
        phonics: "/duː dʒɪmˈnæs.tɪks/",
        visualKey: "hobby_gymnastics",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an agile girl doing a gymnastics pose on a blue mat, isolated on a pure white background",
      },
      {
        word: "read comics",
        meaningVi: "đọc truyện tranh",
        category: "hobbies_sports",
        phonics: "/riːd ˈkɒm.ɪks/",
        visualKey: "read_comics",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling boy reading a colorful superhero comic book, isolated on a pure white background",
      },
      {
        word: "play volleyball",
        meaningVi: "chơi bóng chuyền",
        category: "hobbies_sports",
        phonics: "/pleɪ ˈvɒl.i.bɔːl/",
        visualKey: "play_volleyball",
        imagePrompt:
          "Cute flat vector primary textbook clipart of kids hitting a white volleyball over a net, isolated on a pure white background",
      },
      {
        word: "play the guitar",
        meaningVi: "chơi đàn ghi-ta",
        category: "hobbies_sports",
        phonics: "/pleɪ ðə ɡɪˈtɑːr/",
        visualKey: "play_guitar",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful boy strumming an acoustic guitar with music notes, pure white background",
      },
      {
        word: "collect stickers",
        meaningVi: "sưu tầm hình dán",
        category: "hobbies_sports",
        phonics: "/kəˈlekt ˈstɪk.əz/",
        visualKey: "collect_stickers",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an open sticker album filled with star, animal, and fruit stickers, pure white background",
      },
      {
        word: "fish",
        meaningVi: "câu cá",
        category: "hobbies_sports",
        phonics: "/fɪʃ/",
        visualKey: "hobby_fishing",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a boy holding a fishing rod beside a calm pond, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Do you have any hobbies? – Yes, I like + [V-ing].",
        usageVi: "Hỏi và chia sẻ về sở thích lúc rảnh rỗi (like + V-ing)",
        question: "Do you have any hobbies, Max?",
        answer: "Yes! I like reading comics and playing chess, but I don't like fishing.",
        exampleVi: "Cậu có sở thích nào không Max? – Có chứ! Tớ thích đọc truyện tranh và chơi cờ vua, nhưng tớ không thích câu cá.",
        visualKey: "read_comics",
      },
      {
        pattern: "Does he / she like + [V-ing]? – Yes, he/she does. / No, he/she doesn't.",
        usageVi: "Hỏi về sở thích và thói quen của bạn khác",
        question: "Does Amy like collecting stickers, Leo?",
        answer: "Yes, she does! And she likes doing gymnastics after school.",
        exampleVi: "Amy có thích sưu tầm hình dán không Leo? – Có! Và em ấy cũng thích tập thể dục dụng cụ sau giờ học.",
        visualKey: "collect_stickers",
      },
    ],
  },
  {
    id: "ff-g4-u11",
    bookId: "family-and-friends",
    grade: 4,
    semester: 2,
    unitNumber: 11,
    title: "Unit 11: How do we get to the hospital?",
    topicVi: "Đi lại trong thành phố & Chỉ đường (Directions)",
    phonicsFocus: [
      "Diphthong /ɔɪ/ - oi, oy (coin, oil, soil, boy, toy, oyster)",
    ],
    vocabulary: [
      {
        word: "train station",
        meaningVi: "nhà ga tàu hỏa",
        category: "places",
        phonics: "/ˈtreɪn ˌsteɪ.ʃən/",
        visualKey: "train_station",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a modern train station with a clock and passenger train, isolated on a pure white background",
      },
      {
        word: "bus station",
        meaningVi: "bến xe buýt",
        category: "places",
        phonics: "/ˈbʌs ˌsteɪ.ʃən/",
        visualKey: "bus_station",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a covered city bus stop shelter with a green bus sign, isolated on a pure white background",
      },
      {
        word: "supermarket",
        meaningVi: "siêu thị",
        category: "places",
        phonics: "/ˈsuː.pəˌmɑː.kɪt/",
        visualKey: "city_supermarket",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright supermarket storefront with a shopping cart icon, pure white background",
      },
      {
        word: "library",
        meaningVi: "thư viện",
        category: "places",
        phonics: "/ˈlaɪ.brər.i/",
        visualKey: "city_library",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a welcoming library building with a book emblem above the door, pure white background",
      },
      {
        word: "turn left",
        meaningVi: "rẽ trái",
        category: "actions",
        phonics: "/tɜːn left/",
        visualKey: "sign_turn_left",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a blue road direction sign with a white arrow curving left, pure white background",
      },
      {
        word: "turn right",
        meaningVi: "rẽ phải",
        category: "actions",
        phonics: "/tɜːn raɪt/",
        visualKey: "sign_turn_right",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a blue road direction sign with a white arrow curving right, pure white background",
      },
      {
        word: "go straight",
        meaningVi: "đi thẳng",
        category: "actions",
        phonics: "/ɡəʊ streɪt/",
        visualKey: "sign_go_straight",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a blue road direction sign with a straight upward white arrow, pure white background",
      },
      {
        word: "opposite",
        meaningVi: "đối diện",
        category: "places",
        phonics: "/ˈɒp.ə.zɪt/",
        visualKey: "prep_opposite",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two small buildings facing each other across a street with double arrow, pure white background",
      },
    ],
    patterns: [
      {
        pattern: "How do we get to the + [place]? – Go straight. Then turn left / right.",
        usageVi: "Hỏi và chỉ đường đến một địa điểm trong thành phố",
        question: "Excuse me, how do we get to the hospital, Dad?",
        answer: "Go straight to the traffic lights, then turn right. It's opposite the library.",
        exampleVi: "Bố ơi, làm thế nào để chúng mình đến bệnh viện ạ? – Đi thẳng tới đèn giao thông rồi rẽ phải. Nó nằm đối diện thư viện.",
        visualKey: "sign_turn_right",
      },
      {
        pattern: "Where's the + [place]? – It's next to / between / opposite the + [place].",
        usageVi: "Mô tả vị trí của một địa điểm so với các tòa nhà xung quanh",
        question: "Where's the supermarket, Max?",
        answer: "It's between the bus station and the bank.",
        exampleVi: "Siêu thị ở đâu vậy Max? – Nó nằm ở giữa bến xe buýt và ngân hàng.",
        visualKey: "city_supermarket",
      },
    ],
  },
  {
    id: "ff-g4-u12",
    bookId: "family-and-friends",
    grade: 4,
    semester: 2,
    unitNumber: 12,
    title: "Unit 12: A clever baby!",
    topicVi: "Miêu tả đặc điểm trong quá khứ (was / were)",
    phonicsFocus: [
      "Diphthong /aʊ/ - ow, ou (cow, clown, flower, house, mouse, round)",
    ],
    vocabulary: [
      {
        word: "young",
        meaningVi: "trẻ tuổi",
        category: "adjectives",
        phonics: "/jʌŋ/",
        visualKey: "adj_young",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cute smiling toddler baby playing with blocks, isolated on a pure white background",
      },
      {
        word: "handsome",
        meaningVi: "đẹp trai",
        category: "adjectives",
        phonics: "/ˈhæn.səm/",
        visualKey: "adj_handsome",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a neat smiling young man in a smart suit and tie, isolated on a pure white background",
      },
      {
        word: "pretty",
        meaningVi: "xinh đẹp",
        category: "adjectives",
        phonics: "/ˈprɪt.i/",
        visualKey: "adj_pretty",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a pretty young woman smiling in a floral dress, isolated on a pure white background",
      },
      {
        word: "clever",
        meaningVi: "thông minh, lanh lợi",
        category: "adjectives",
        phonics: "/ˈklev.ər/",
        visualKey: "adj_clever",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright child with a glowing lightbulb idea above head, pure white background",
      },
      {
        word: "shy",
        meaningVi: "nhút nhát, hay ngại",
        category: "adjectives",
        phonics: "/ʃaɪ/",
        visualKey: "adj_shy",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bashful little child peeking shyly with rosy cheeks, pure white background",
      },
      {
        word: "friendly",
        meaningVi: "thân thiện",
        category: "adjectives",
        phonics: "/ˈfrend.li/",
        visualKey: "adj_friendly",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two smiling children shaking hands warmly, isolated on a pure white background",
      },
      {
        word: "cheerful",
        meaningVi: "tươi vui, rạng rỡ",
        category: "adjectives",
        phonics: "/ˈtʃɪə.fəl/",
        visualKey: "adj_cheerful",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a beaming grandmother laughing happily, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "I / He / She was + [adjective]. / wasn't + [adjective].",
        usageVi: "Miêu tả ngoại hình hoặc tính cách của một người khi còn nhỏ (quá khứ của am/is)",
        question: "Look at this old photo of Billy, Grandma!",
        answer: "Aww! He wasn't shy. He was a very cute and clever baby!",
        exampleVi: "Bà xem bức ảnh cũ này của Billy nè! – Ôi chao! Hồi đó cháu không nhút nhát đâu. Cháu là một em bé rất đáng yêu và lanh lợi!",
        visualKey: "adj_clever",
      },
      {
        pattern: "You / We / They were + [adjective]. / weren't + [adjective].",
        usageVi: "Miêu tả trạng thái của nhiều người trong quá khứ (quá khứ của are)",
        question: "Look at Mom and Dad in this wedding photo, Rosy!",
        answer: "Wow! Dad was handsome, Mom was pretty, and everyone was so cheerful!",
        exampleVi: "Nhìn bố và mẹ trong ảnh cưới này kìa Rosy! – Chà! Bố thật đẹp trai, mẹ thật xinh đẹp và ai cũng rạng rỡ!",
        visualKey: "adj_cheerful",
      },
    ],
  },
];

const GRADE_5_UNITS: CurriculumUnit[] = [
  {
    id: "ff-g5-u1",
    bookId: "family-and-friends",
    grade: 5,
    semester: 1,
    unitNumber: 1,
    title: "Unit 1: Jim's day",
    topicVi: "Thói quen sinh hoạt hằng ngày (Thì hiện tại đơn)",
    phonicsFocus: [
      "Third-person singular endings -s / -es: /s/ (walks, gets), /z/ (rides, goes), /ɪz/ (brushes, catches)",
    ],
    vocabulary: [
      {
        word: "take a shower",
        meaningVi: "tắm vòi hoa sen",
        category: "daily_routines",
        phonics: "/teɪk ə ˈʃaʊ.ər/",
        visualKey: "take_a_shower",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful bathroom shower head spraying sparkling water droplets, pure white background",
      },
      {
        word: "brush my teeth",
        meaningVi: "đánh răng",
        category: "daily_routines",
        phonics: "/brʌʃ maɪ tiːθ/",
        visualKey: "brush_teeth",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling boy brushing his teeth with a blue toothbrush, pure white background",
      },
      {
        word: "get dressed",
        meaningVi: "mặc quần áo",
        category: "daily_routines",
        phonics: "/ɡet drest/",
        visualKey: "get_dressed",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a student buttoning a clean school uniform shirt, isolated on a pure white background",
      },
      {
        word: "catch the bus",
        meaningVi: "bắt xe buýt",
        category: "daily_routines",
        phonics: "/kætʃ ðə bʌs/",
        visualKey: "catch_the_bus",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a student boarding a yellow school bus at a bus stop, isolated on a pure white background",
      },
      {
        word: "walk to school",
        meaningVi: "đi bộ đến trường",
        category: "daily_routines",
        phonics: "/wɔːk tə skuːl/",
        visualKey: "walk_to_school",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two school friends walking on a sidewalk toward school, pure white background",
      },
      {
        word: "have a snack",
        meaningVi: "ăn bữa phụ",
        category: "daily_routines",
        phonics: "/hæv ə snæk/",
        visualKey: "have_a_snack",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child enjoying an apple, biscuits, and milk after school, pure white background",
      },
      {
        word: "do my homework",
        meaningVi: "làm bài tập về nhà",
        category: "daily_routines",
        phonics: "/duː maɪ ˈhəʊm.wɜːk/",
        visualKey: "do_homework",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a focused student writing in a notebook at a study desk with a lamp, pure white background",
      },
      {
        word: "ride my bike",
        meaningVi: "đạp xe đạp",
        category: "daily_routines",
        phonics: "/raɪd maɪ baɪk/",
        visualKey: "ride_my_bike",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a girl wearing a helmet riding a turquoise bicycle, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "I + [V] / don't + [V]. | He / She + [V-s/es] / doesn't + [V].",
        usageVi: "Kể về thói quen sinh hoạt hằng ngày ở thì hiện tại đơn",
        question: "How does Leo go to school every morning, Amy?",
        answer: "He doesn't catch the bus. He walks to school with Max every day!",
        exampleVi: "Mỗi sáng Leo đi học bằng cách nào vậy Amy? – Anh ấy không bắt xe buýt. Anh ấy đi bộ đến trường cùng Max mỗi ngày!",
        visualKey: "walk_to_school",
      },
      {
        pattern: "Does he / she + [routine]? – Yes, he/she does. / No, he/she doesn't.",
        usageVi: "Hỏi xác nhận thói quen hằng ngày của một người",
        question: "What time do you do your homework, Holly?",
        answer: "I have a snack at four thirty, and then I do my homework at five o'clock.",
        exampleVi: "Mấy giờ cậu làm bài tập về nhà vậy Holly? – Tớ ăn bữa phụ lúc bốn giờ ba mươi, rồi làm bài tập lúc năm giờ đúng.",
        visualKey: "do_homework",
      },
    ],
  },
  {
    id: "ff-g5-u2",
    bookId: "family-and-friends",
    grade: 5,
    semester: 1,
    unitNumber: 2,
    title: "Unit 2: Places to go!",
    topicVi: "Địa điểm vui chơi & Trạng từ chỉ tần suất",
    phonicsFocus: [
      "Final consonant clusters -ts /ts/ (cats, vets, hats) and -st /st/ (nest, forest, vest)",
    ],
    vocabulary: [
      {
        word: "café",
        meaningVi: "quán cà phê / quán nước",
        category: "places",
        phonics: "/ˈkæf.eɪ/",
        visualKey: "place_cafe",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a charming sidewalk café with striped awning and juice cups, pure white background",
      },
      {
        word: "sports center",
        meaningVi: "trung tâm thể thao",
        category: "places",
        phonics: "/ˈspɔːts ˌsen.tər/",
        visualKey: "sports_center",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a modern sports center building with basketball and racket icons, pure white background",
      },
      {
        word: "market",
        meaningVi: "khu chợ",
        category: "places",
        phonics: "/ˈmɑː.kɪt/",
        visualKey: "local_market",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a colorful outdoor fruit and vegetable market stall, isolated on a pure white background",
      },
      {
        word: "playground",
        meaningVi: "sân chơi",
        category: "places",
        phonics: "/ˈpleɪ.ɡraʊnd/",
        visualKey: "park_playground",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cheerful kids' playground with swings and a slide, isolated on a pure white background",
      },
      {
        word: "shopping mall",
        meaningVi: "trung tâm thương mại",
        category: "places",
        phonics: "/ˈʃɒp.ɪŋ mɔːl/",
        visualKey: "shopping_mall",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright glass-front shopping mall with shopping bag sign, pure white background",
      },
      {
        word: "swimming pool",
        meaningVi: "hồ bơi",
        category: "places",
        phonics: "/ˈswɪm.ɪŋ puːl/",
        visualKey: "swimming_pool",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sparkling blue swimming pool with lane ropes and ladder, pure white background",
      },
      {
        word: "movie theater",
        meaningVi: "rạp chiếu phim",
        category: "places",
        phonics: "/ˈmuː.vi ˌθɪə.tər/",
        visualKey: "movie_theater",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cinema entrance with marquee lights and popcorn icon, pure white background",
      },
      {
        word: "skatepark",
        meaningVi: "công viên trượt ván",
        category: "places",
        phonics: "/ˈskeɪt.pɑːk/",
        visualKey: "city_skatepark",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smooth skatepark ramp with a colorful skateboard, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "I / He / She + always / usually / often / sometimes / never + [V / V-s].",
        usageVi: "Dùng trạng từ chỉ tần suất và giới từ in / on / at để nói về thói quen đi chơi",
        question: "Where do you go on Saturdays, Leo?",
        answer: "I always go to the skatepark in the morning, and I sometimes go to the movie theater!",
        exampleVi: "Cậu thường đi đâu vào thứ Bảy vậy Leo? – Tớ luôn đi công viên trượt ván vào buổi sáng, và thỉnh thoảng đi rạp chiếu phim!",
        visualKey: "city_skatepark",
      },
      {
        pattern: "How often does he / she go to the + [place]?",
        usageVi: "Hỏi mức độ thường xuyên đến một địa điểm",
        question: "Does Max often go to the shopping mall, Holly?",
        answer: "No! Max never goes to the shopping mall. He usually reads at the library.",
        exampleVi: "Max có hay đến trung tâm thương mại không Holly? – Không đâu! Max không bao giờ đi trung tâm thương mại. Anh ấy thường đọc sách ở thư viện.",
        visualKey: "shopping_mall",
      },
    ],
  },
  {
    id: "ff-g5-u3",
    bookId: "family-and-friends",
    grade: 5,
    semester: 1,
    unitNumber: 3,
    title: "Unit 3: Could you give me a melon, please?",
    topicVi: "Thực phẩm đi chợ, Danh từ đếm được / không đếm được & Yêu cầu lịch sự",
    phonicsFocus: [
      "Plural noun endings -s / -es: /s/ (caps, cakes), /z/ (melons, onions), /ɪz/ (sandwiches, dishes)",
    ],
    vocabulary: [
      {
        word: "lemonade",
        meaningVi: "nước chanh",
        category: "food_drink",
        phonics: "/ˌlem.əˈneɪd/",
        visualKey: "pitcher_lemonade",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a glass pitcher of refreshing yellow lemonade with lemon slices, pure white background",
      },
      {
        word: "mushrooms",
        meaningVi: "nấm",
        category: "food_drink",
        phonics: "/ˈmʌʃ.ruːmz/",
        visualKey: "fresh_mushrooms",
        imagePrompt:
          "Cute flat vector primary textbook clipart of three cute white cooking mushrooms, clean outlines, isolated on a pure white background",
      },
      {
        word: "melon",
        meaningVi: "dưa lưới / dưa gang",
        category: "food_drink",
        phonics: "/ˈmel.ən/",
        visualKey: "green_melon",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a round netted green cantaloupe melon with a cut slice, pure white background",
      },
      {
        word: "cucumber",
        meaningVi: "dưa chuột (dưa leo)",
        category: "food_drink",
        phonics: "/ˈkjuː.kʌm.bər/",
        visualKey: "green_cucumber",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a crisp green cucumber with two fresh round slices, isolated on a pure white background",
      },
      {
        word: "onion",
        meaningVi: "củ hành tây",
        category: "food_drink",
        phonics: "/ˈʌn.jən/",
        visualKey: "brown_onion",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a golden-brown kitchen onion bulb, clean outlines, isolated on a pure white background",
      },
      {
        word: "fish sauce",
        meaningVi: "nước mắm",
        category: "food_drink",
        phonics: "/ˈfɪʃ sɔːs/",
        visualKey: "fish_sauce",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a small dipping bowl and bottle of Vietnamese amber fish sauce, pure white background",
      },
      {
        word: "bean sprouts",
        meaningVi: "giá đỗ",
        category: "food_drink",
        phonics: "/ˈbiːn spraʊts/",
        visualKey: "bean_sprouts",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a green bowl of fresh white crunchy bean sprouts, isolated on a pure white background",
      },
      {
        word: "rice paper",
        meaningVi: "bánh tráng",
        category: "food_drink",
        phonics: "/ˈraɪs ˌpeɪ.pər/",
        visualKey: "rice_paper",
        imagePrompt:
          "Cute flat vector primary textbook clipart of Vietnamese round white rice paper sheets with fresh spring rolls, pure white background",
      },
    ],
    patterns: [
      {
        pattern: "Could you give me a / an / some + [food], please? – Sure. / No, sorry.",
        usageVi: "Đưa ra lời nhờ hoặc yêu cầu lịch sự ở siêu thị hay bàn ăn (a/an/some)",
        question: "Could you give me a melon and some mushrooms, please, Amy?",
        answer: "Sure! Here you are, Mom.",
        exampleVi: "Con lấy giúp mẹ một quả dưa lưới và một ít nấm được không Amy? – Vâng ạ! Của mẹ đây ạ.",
        visualKey: "green_melon",
      },
      {
        pattern: "We need some + [uncountable / plural noun] to make spring rolls.",
        usageVi: "Kể nguyên liệu nấu món ăn truyền thống",
        question: "What do we need for dinner, Max?",
        answer: "We need some rice paper, some bean sprouts, a cucumber, and some fish sauce!",
        exampleVi: "Chúng mình cần gì cho bữa tối vậy Max? – Chúng mình cần bánh tráng, giá đỗ, một quả dưa leo và một ít nước mắm!",
        visualKey: "rice_paper",
      },
    ],
  },
  {
    id: "ff-g5-u4",
    bookId: "family-and-friends",
    grade: 5,
    semester: 1,
    unitNumber: 4,
    title: "Unit 4: Getting around",
    topicVi: "Phương tiện giao thông & Phố phường xưa – nay (There was / There were)",
    phonicsFocus: [
      "End blends -ld /ld/ (child, shield, field) and -lt /lt/ (belt, salt, adult)",
    ],
    vocabulary: [
      {
        word: "electric bike",
        meaningVi: "xe đạp điện",
        category: "transport",
        phonics: "/ɪˈlek.trɪk baɪk/",
        visualKey: "electric_bike",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sleek blue electric bicycle with battery icon, isolated on a pure white background",
      },
      {
        word: "motorcycle",
        meaningVi: "xe mô-tô / xe máy",
        category: "transport",
        phonics: "/ˈməʊ.təˌsaɪ.kəl/",
        visualKey: "city_motorcycle",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a red modern commuter motorcycle, clean outlines, isolated on a pure white background",
      },
      {
        word: "taxi",
        meaningVi: "xe tắc-xi",
        category: "transport",
        phonics: "/ˈtæk.si/",
        visualKey: "yellow_taxi",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright yellow city taxi cab with checkered stripe, isolated on a pure white background",
      },
      {
        word: "trolley",
        meaningVi: "tàu điện cổ",
        category: "transport",
        phonics: "/ˈtrɒl.i/",
        visualKey: "vintage_trolley",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a charming vintage green-and-cream streetcar trolley on rails, pure white background",
      },
      {
        word: "scooter",
        meaningVi: "xe trượt scooter",
        category: "transport",
        phonics: "/ˈskuː.tər/",
        visualKey: "kick_scooter",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sporty orange kids' kick scooter, isolated on a pure white background",
      },
      {
        word: "plane",
        meaningVi: "máy bay",
        category: "transport",
        phonics: "/pleɪn/",
        visualKey: "passenger_plane",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a white-and-blue passenger airplane flying smoothly, isolated on a pure white background",
      },
      {
        word: "on foot",
        meaningVi: "đi bộ",
        category: "transport",
        phonics: "/ɒn fʊt/",
        visualKey: "go_on_foot",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful walking sneakers taking brisk steps on a path, pure white background",
      },
    ],
    patterns: [
      {
        pattern: "There was / wasn't a + [singular]. | There were some / weren't any + [plural].",
        usageVi: "Mô tả những phương tiện hoặc cảnh vật từng có hoặc chưa có trong quá khứ",
        question: "Look at our town one hundred years ago, Holly!",
        answer: "Wow! There weren't any electric bikes or buses, but there were some horses and trolleys!",
        exampleVi: "Nhìn thị trấn của chúng mình một trăm năm trước nè Holly! – Chà! Hồi đó chưa có xe đạp điện hay xe buýt nào cả, nhưng có ngựa và tàu điện!",
        visualKey: "vintage_trolley",
      },
      {
        pattern: "How did people get around? – They went on foot / by bike.",
        usageVi: "Nói về cách di chuyển bằng by + phương tiện hoặc on foot",
        question: "Was there an airport near our town fifty years ago, Grandpa?",
        answer: "No, there wasn't an airport. Most people went around by bike or on foot.",
        exampleVi: "Năm mươi năm trước gần thị trấn mình có sân bay không ông? – Không có sân bay đâu cháu. Hầu hết mọi người đi lại bằng xe đạp hoặc đi bộ.",
        visualKey: "electric_bike",
      },
    ],
  },
  {
    id: "ff-g5-u5",
    bookId: "family-and-friends",
    grade: 5,
    semester: 1,
    unitNumber: 5,
    title: "Unit 5: They had a long trip",
    topicVi: "Các quốc gia, Thời tiết & Chuyến du lịch đã qua (had / was / were)",
    phonicsFocus: [
      "End blends -nd (hand, pond), -nt (plant, tent), -mp (lamp, camp)",
    ],
    vocabulary: [
      {
        word: "Viet Nam",
        meaningVi: "Việt Nam",
        category: "countries",
        phonics: "/ˌvjetˈnæm/",
        visualKey: "country_vietnam",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a waving red flag with a golden star of Viet Nam and a lotus flower, pure white background",
      },
      {
        word: "Australia",
        meaningVi: "nước Úc",
        category: "countries",
        phonics: "/ɒsˈtreɪ.li.ə/",
        visualKey: "country_australia",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a travel postcard emblem showing Sydney Opera House and a koala, pure white background",
      },
      {
        word: "Thailand",
        meaningVi: "Thái Lan",
        category: "countries",
        phonics: "/ˈtaɪ.lænd/",
        visualKey: "country_thailand",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a golden Thai temple roof and tuk-tuk travel icon, isolated on a pure white background",
      },
      {
        word: "Cambodia",
        meaningVi: "Campuchia",
        category: "countries",
        phonics: "/kæmˈbəʊ.di.ə/",
        visualKey: "country_cambodia",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a stone Angkor temple travel badge with palm trees, isolated on a pure white background",
      },
      {
        word: "Singapore",
        meaningVi: "Xin-ga-po",
        category: "countries",
        phonics: "/ˌsɪŋ.əˈpɔːr/",
        visualKey: "country_singapore",
        imagePrompt:
          "Cute flat vector primary textbook clipart of the Merlion fountain statue travel badge of Singapore, pure white background",
      },
      {
        word: "humid",
        meaningVi: "ẩm ướt",
        category: "weather",
        phonics: "/ˈhjuː.mɪd/",
        visualKey: "weather_humid",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a warm sun and water vapor droplets showing humid tropical weather, pure white background",
      },
      {
        word: "stormy",
        meaningVi: "có giông bão",
        category: "weather",
        phonics: "/ˈstɔː.mi/",
        visualKey: "weather_stormy",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a dark purple storm cloud with a bright yellow lightning bolt and rain, pure white background",
      },
      {
        word: "foggy",
        meaningVi: "có sương mù",
        category: "weather",
        phonics: "/ˈfɒɡ.i/",
        visualKey: "weather_foggy",
        imagePrompt:
          "Cute flat vector primary textbook clipart of soft gray mist layers gently covering green hills, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "They had / didn't have + [noun]. | Did they have...? – Yes, they did. / No, they didn't.",
        usageVi: "Kể và hỏi về trải nghiệm chuyến đi trong quá khứ với động từ had",
        question: "How was Leo and Amy's vacation in Thailand, Max?",
        answer: "They had a long trip, and they had a great time! They didn't have an umbrella when it rained.",
        exampleVi: "Kỳ nghỉ của Leo và Amy ở Thái Lan thế nào vậy Max? – Hai bạn ấy đã có một chuyến đi dài và rất vui! Hai bạn ấy không mang ô khi trời mưa.",
        visualKey: "country_thailand",
      },
      {
        pattern: "Was the weather + [weather]? – Yes, it was. / No, it wasn't.",
        usageVi: "Hỏi về thời tiết của chuyến đi đã qua",
        question: "Was it stormy in Singapore last week, Amy?",
        answer: "No, it wasn't. It was sunny and a little humid.",
        exampleVi: "Tuần trước ở Xin-ga-po trời có bão không Amy? – Không đâu. Trời nắng và hơi ẩm một chút.",
        visualKey: "country_singapore",
      },
    ],
  },
  {
    id: "ff-g5-u6",
    bookId: "family-and-friends",
    grade: 5,
    semester: 1,
    unitNumber: 6,
    title: "Unit 6: The Ancient Mayans",
    topicVi: "Lịch sử văn minh cổ đại & Thì quá khứ đơn (Động từ có quy tắc -ed)",
    phonicsFocus: [
      "Past simple -ed endings: /t/ (cooked, finished), /d/ (lived, loved), /ɪd/ (started, wanted)",
    ],
    vocabulary: [
      {
        word: "live",
        meaningVi: "sinh sống",
        category: "actions",
        phonics: "/lɪv/",
        visualKey: "ancient_live",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an ancient stone pyramid and thatched village huts in green jungle, pure white background",
      },
      {
        word: "cook",
        meaningVi: "nấu ăn",
        category: "actions",
        phonics: "/kʊk/",
        visualKey: "action_cook",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a clay pot cooking corn soup over a small campfire, isolated on a pure white background",
      },
      {
        word: "start",
        meaningVi: "bắt đầu",
        category: "actions",
        phonics: "/stɑːt/",
        visualKey: "action_start",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a green START flag at the beginning of a race track, pure white background",
      },
      {
        word: "finish",
        meaningVi: "hoàn thành, kết thúc",
        category: "actions",
        phonics: "/ˈfɪn.ɪʃ/",
        visualKey: "action_finish",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a checkered black-and-white FINISH banner ribbon, isolated on a pure white background",
      },
      {
        word: "fireworks",
        meaningVi: "pháo hoa",
        category: "festivals",
        phonics: "/ˈfaɪə.wɜːks/",
        visualKey: "tet_fireworks",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful sparkling fireworks bursting happily, isolated on a pure white background",
      },
      {
        word: "lucky money",
        meaningVi: "tiền lì xì may mắn",
        category: "festivals",
        phonics: "/ˈlʌk.i ˈmʌn.i/",
        visualKey: "lucky_money",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two bright red Vietnamese Tet lucky money envelopes with gold blossom patterns, pure white background",
      },
      {
        word: "enjoy",
        meaningVi: "yêu thích, thưởng thức",
        category: "actions",
        phonics: "/ɪnˈdʒɔɪ/",
        visualKey: "action_enjoy",
        imagePrompt:
          "Cute flat vector primary textbook clipart of happy children clapping and enjoying a festival celebration, pure white background",
      },
    ],
    patterns: [
      {
        pattern: "They + [V-ed]. / They didn't + [V].",
        usageVi: "Kể về cuộc sống trong quá khứ hoặc dịp lễ vừa qua với động từ có quy tắc (-ed)",
        question: "What did you read about the Ancient Mayans, Max?",
        answer: "They lived four thousand years ago! They cooked corn and loved chocolate, and they didn't use electricity.",
        exampleVi: "Cậu đọc được gì về người Maya cổ đại vậy Max? – Họ sống cách đây bốn nghìn năm! Họ nấu ngô và rất thích sô-cô-la, và họ không dùng điện.",
        visualKey: "ancient_live",
      },
      {
        pattern: "Did you + [V]...? – Yes, I did. / No, I didn't.",
        usageVi: "Hỏi và trả lời về các hoạt động đã làm vào kỳ nghỉ Tết",
        question: "Did you watch fireworks on Tet holiday, Holly?",
        answer: "Yes, I did! We watched fireworks and received lucky money from Grandma.",
        exampleVi: "Cậu có xem pháo hoa dịp Tết không Holly? – Có chứ! Tụi mình đã xem pháo hoa và nhận lì xì từ bà.",
        visualKey: "lucky_money",
      },
    ],
  },
  {
    id: "ff-g5-u7",
    bookId: "family-and-friends",
    grade: 5,
    semester: 2,
    unitNumber: 7,
    title: "Unit 7: The dinosaur museum",
    topicVi: "Khám phá bảo tàng khủng long & Động từ bất quy tắc",
    phonicsFocus: [
      "/f/ spelled f and ph (flamingo, scarf, feet, phone, nephew, alphabet)",
    ],
    vocabulary: [
      {
        word: "dinosaur",
        meaningVi: "khủng long",
        category: "animals",
        phonics: "/ˈdaɪ.nə.sɔːr/",
        visualKey: "green_dinosaur",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly green T-Rex dinosaur figure, clean outlines, isolated on a pure white background",
      },
      {
        word: "museum",
        meaningVi: "viện bảo tàng",
        category: "places",
        phonics: "/mjuːˈziː.əm/",
        visualKey: "natural_museum",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a grand museum building with classic columns and a dinosaur banner, pure white background",
      },
      {
        word: "skeleton",
        meaningVi: "bộ xương hóa thạch",
        category: "nature",
        phonics: "/ˈskel.ə.tən/",
        visualKey: "dino_skeleton",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a dinosaur fossil skeleton display on a museum stand, isolated on a pure white background",
      },
      {
        word: "model",
        meaningVi: "mô hình",
        category: "toys",
        phonics: "/ˈmɒd.əl/",
        visualKey: "dino_model",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a small plastic craft model of a triceratops dinosaur on a base, pure white background",
      },
      {
        word: "scary",
        meaningVi: "đáng sợ",
        category: "adjectives",
        phonics: "/ˈskeə.ri/",
        visualKey: "adj_scary",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a surprised boy gasping slightly at a roaring toy dinosaur, pure white background",
      },
      {
        word: "roar",
        meaningVi: "gầm vang",
        category: "actions",
        phonics: "/rɔːr/",
        visualKey: "action_roar",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cartoon lion or dinosaur letting out a playful big ROAR sound wave, pure white background",
      },
      {
        word: "scientist",
        meaningVi: "nhà khoa học",
        category: "jobs",
        phonics: "/ˈsaɪən.tɪst/",
        visualKey: "job_scientist",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a smiling scientist with a magnifying glass examining a fossil, pure white background",
      },
      {
        word: "cave",
        meaningVi: "hang động",
        category: "nature",
        phonics: "/keɪv/",
        visualKey: "rocky_cave",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a rocky mountain cave entrance surrounded by green ferns, pure white background",
      },
    ],
    patterns: [
      {
        pattern: "We went / saw / bought / ate ... | We didn't go / see / buy ...",
        usageVi: "Kể lại chuyến tham quan bằng động từ bất quy tắc ở thì quá khứ đơn",
        question: "Where did you go yesterday, Amy?",
        answer: "We went to the dinosaur museum! We saw a huge dinosaur skeleton and I bought a postcard.",
        exampleVi: "Hôm qua các cậu đã đi đâu vậy Amy? – Tụi mình đã đi bảo tàng khủng long! Tụi mình nhìn thấy một bộ xương khủng long khổng lồ và tớ đã mua một tấm bưu thiếp.",
        visualKey: "dino_skeleton",
      },
      {
        pattern: "Did they see / hear / buy...? – Yes, they did. / No, they didn't.",
        usageVi: "Đặt câu hỏi Yes/No và câu hỏi Wh- ở thì quá khứ đơn",
        question: "Did the dinosaur model roar, Holly?",
        answer: "Yes, it did! Suddenly it roared loudly, and Leo screamed!",
        exampleVi: "Mô hình khủng long có gầm lên không Holly? – Có chứ! Đột nhiên nó gầm thật to làm anh Leo hét lên!",
        visualKey: "green_dinosaur",
      },
    ],
  },
  {
    id: "ff-g5-u8",
    bookId: "family-and-friends",
    grade: 5,
    semester: 2,
    unitNumber: 8,
    title: "Unit 8: Mountains high, oceans deep",
    topicVi: "Kỳ quan thiên nhiên & Câu so sánh hơn, so sánh nhất",
    phonicsFocus: [
      "Endings -nk /ŋk/ (sink, think, pink, drink) and -ng /ŋ/ (ring, king, sing, bang)",
    ],
    vocabulary: [
      {
        word: "lake",
        meaningVi: "hồ nước",
        category: "nature",
        phonics: "/leɪk/",
        visualKey: "calm_lake",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a calm blue lake surrounded by green pine trees, isolated on a pure white background",
      },
      {
        word: "mountain",
        meaningVi: "ngọn núi",
        category: "nature",
        phonics: "/ˈmaʊn.tɪn/",
        visualKey: "high_mountain",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a majestic tall mountain peak with a snowy cap, isolated on a pure white background",
      },
      {
        word: "waterfall",
        meaningVi: "thác nước",
        category: "nature",
        phonics: "/ˈwɔː.tə.fɔːl/",
        visualKey: "blue_waterfall",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sparkling blue waterfall cascading down green rocks, isolated on a pure white background",
      },
      {
        word: "ocean",
        meaningVi: "đại dương",
        category: "nature",
        phonics: "/ˈəʊ.ʃən/",
        visualKey: "deep_ocean",
        imagePrompt:
          "Cute flat vector primary textbook clipart of deep blue ocean waves with a jumping dolphin on the horizon, pure white background",
      },
      {
        word: "island",
        meaningVi: "hòn đảo",
        category: "nature",
        phonics: "/ˈaɪ.lənd/",
        visualKey: "tropical_island",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a small sunny sandy island with two coconut palm trees in blue water, pure white background",
      },
      {
        word: "wide",
        meaningVi: "rộng",
        category: "adjectives",
        phonics: "/waɪd/",
        visualKey: "adj_wide",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a wide flowing blue river with a horizontal double-headed arrow across it, pure white background",
      },
      {
        word: "deep",
        meaningVi: "sâu",
        category: "adjectives",
        phonics: "/diːp/",
        visualKey: "adj_deep",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a cross-section of deep blue sea water with a vertical downward arrow, pure white background",
      },
      {
        word: "high",
        meaningVi: "cao (núi, thác)",
        category: "adjectives",
        phonics: "/haɪ/",
        visualKey: "adj_high",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a soaring rocky peak reaching white clouds with an upward arrow, pure white background",
      },
    ],
    patterns: [
      {
        pattern: "[A] is + [adj-er] + than + [B].",
        usageVi: "So sánh hơn giữa hai địa danh tự nhiên với tính từ ngắn",
        question: "Let's do this geography quiz, Leo! Is an ocean deeper than a lake?",
        answer: "Yes! An ocean is much wider and deeper than a lake.",
        exampleVi: "Cùng làm câu đố địa lý này nào Leo! Đại dương có sâu hơn hồ không? – Có chứ! Đại dương rộng hơn và sâu hơn hồ rất nhiều.",
        visualKey: "deep_ocean",
      },
      {
        pattern: "[A] is the + [adj-est] + [noun] in Viet Nam / in the world.",
        usageVi: "So sánh nhất để nói về kỷ lục thiên nhiên ở Việt Nam hoặc trên thế giới",
        question: "What's the highest mountain in Viet Nam, Max?",
        answer: "Fansipan is the highest mountain in Viet Nam, and Son Doong is the biggest cave in the world!",
        exampleVi: "Ngọn núi nào cao nhất Việt Nam vậy Max? – Phan Xi Păng là ngọn núi cao nhất Việt Nam, còn Sơn Đoòng là hang động lớn nhất thế giới!",
        visualKey: "high_mountain",
      },
    ],
  },
  {
    id: "ff-g5-u9",
    bookId: "family-and-friends",
    grade: 5,
    semester: 2,
    unitNumber: 9,
    title: "Unit 9: In the park",
    topicVi: "Nội quy công viên (must / mustn't) & Trạng từ chỉ cách thức (-ly)",
    phonicsFocus: [
      "Adverbs ending in -ly and sentence rhythm (neatly, quietly, loudly, slowly, quickly)",
    ],
    vocabulary: [
      {
        word: "path",
        meaningVi: "lối đi trong công viên",
        category: "nature",
        phonics: "/pɑːθ/",
        visualKey: "park_path",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a neat winding stone path through green park grass, isolated on a pure white background",
      },
      {
        word: "grass",
        meaningVi: "bãi cỏ",
        category: "nature",
        phonics: "/ɡrɑːs/",
        visualKey: "green_grass",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a patch of lush bright-green park grass blades, isolated on a pure white background",
      },
      {
        word: "garbage can",
        meaningVi: "thùng rác",
        category: "places",
        phonics: "/ˈɡɑː.bɪdʒ kæn/",
        visualKey: "garbage_can",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a clean green park recycling and garbage bin, isolated on a pure white background",
      },
      {
        word: "fountain",
        meaningVi: "đài phun nước",
        category: "places",
        phonics: "/ˈfaʊn.tɪn/",
        visualKey: "park_fountain",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a stone park water fountain spraying sparkling blue water, pure white background",
      },
      {
        word: "litter",
        meaningVi: "rác xả bừa bãi",
        category: "nature",
        phonics: "/ˈlɪt.ər/",
        visualKey: "no_litter",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child putting a wrapper neatly into a trash bin with a green checkmark, pure white background",
      },
      {
        word: "chase",
        meaningVi: "đuổi theo",
        category: "actions",
        phonics: "/tʃeɪs/",
        visualKey: "dog_chase",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a playful puppy running after a rolling ball on grass, isolated on a pure white background",
      },
      {
        word: "quietly",
        meaningVi: "một cách trật tự, yên lặng",
        category: "adjectives",
        phonics: "/ˈkwaɪ.ət.li/",
        visualKey: "read_quietly",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a polite student reading peacefully with a gentle finger on lips, pure white background",
      },
    ],
    patterns: [
      {
        pattern: "You must + [V]. / You mustn't + [V].",
        usageVi: "Nói về quy định bắt buộc phải làm (must) và không được phép làm (mustn't) ở nơi công cộng",
        question: "Look at the park signs, Holly! Can we walk on the flowers?",
        answer: "No! You must walk on the path, and you mustn't pick the flowers. Put litter in the garbage can!",
        exampleVi: "Nhìn biển báo trong công viên kìa Holly! Mình có được giẫm lên hoa không? – Không đâu! Em phải đi trên lối đi và không được hái hoa. Hãy bỏ rác vào thùng rác!",
        visualKey: "garbage_can",
      },
      {
        pattern: "Subject + [verb] + [adverb -ly / fast / well].",
        usageVi: "Dùng trạng từ chỉ cách thức để miêu tả hành động diễn ra như thế nào",
        question: "How should we behave in the library, Miss Jones?",
        answer: "Please walk slowly and speak quietly so everyone can read well.",
        exampleVi: "Chúng em nên cư xử thế nào trong thư viện thưa cô Jones? – Các em hãy đi nhẹ nhàng và nói khẽ để mọi người đọc sách tốt nhé.",
        visualKey: "read_quietly",
      },
    ],
  },
  {
    id: "ff-g5-u10",
    bookId: "family-and-friends",
    grade: 5,
    semester: 2,
    unitNumber: 10,
    title: "Unit 10: What's the matter?",
    topicVi: "Sức khỏe thường ngày & Lời khuyên (should / shouldn't)",
    phonicsFocus: [
      "Endings -le /əl/ (candle, castle, table) and -al /əl/ (sandal, hospital, animal, cereal)",
    ],
    vocabulary: [
      {
        word: "a headache",
        meaningVi: "đau đầu",
        category: "health",
        phonics: "/ə ˈhed.eɪk/",
        visualKey: "health_headache",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a boy gently touching his forehead with a mild headache icon, pure white background",
      },
      {
        word: "a fever",
        meaningVi: "bị sốt",
        category: "health",
        phonics: "/ə ˈfiː.vər/",
        visualKey: "health_fever",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child resting with a cool towel on forehead and a thermometer, pure white background",
      },
      {
        word: "a toothache",
        meaningVi: "đau răng",
        category: "health",
        phonics: "/ə ˈtuːθ.eɪk/",
        visualKey: "health_toothache",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child holding cheek softly with a cute tooth icon nearby, pure white background",
      },
      {
        word: "a cough",
        meaningVi: "bị ho",
        category: "health",
        phonics: "/ə kɒf/",
        visualKey: "health_cough",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a polite child covering mouth with elbow while coughing, pure white background",
      },
      {
        word: "a stomachache",
        meaningVi: "đau bụng",
        category: "health",
        phonics: "/ə ˈstʌm.ək.eɪk/",
        visualKey: "health_stomachache",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child holding tummy after eating too many sweets, isolated on a pure white background",
      },
      {
        word: "a sore throat",
        meaningVi: "đau họng",
        category: "health",
        phonics: "/ə ˌsɔː ˈθrəʊt/",
        visualKey: "health_sore_throat",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a child wearing a soft scarf touching throat gently with warm tea cup, pure white background",
      },
      {
        word: "take medicine",
        meaningVi: "uống thuốc",
        category: "health",
        phonics: "/teɪk ˈmed.ɪ.sən/",
        visualKey: "take_medicine",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a spoonful of kids' cherry syrup medicine bottle with a cross label, pure white background",
      },
      {
        word: "healthy",
        meaningVi: "khỏe mạnh, lành mạnh",
        category: "health",
        phonics: "/ˈhel.θi/",
        visualKey: "stay_healthy",
        imagePrompt:
          "Cute flat vector primary textbook clipart of an energetic smiling child flexing arm surrounded by fruits and veggies, pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What's the matter? – I have + [illness].",
        usageVi: "Hỏi thăm tình trạng sức khỏe khi thấy ai đó không khỏe",
        question: "What's the matter, Max? You don't look well.",
        answer: "I have a stomachache because I ate too many cupcakes!",
        exampleVi: "Con sao thế Max? Trông con không được khỏe. – Con bị đau bụng vì đã ăn quá nhiều bánh nướng nhỏ ạ!",
        visualKey: "health_stomachache",
      },
      {
        pattern: "You should + [V]. / You shouldn't + [V].",
        usageVi: "Đưa ra lời khuyên chăm sóc sức khỏe hợp lý",
        question: "I have a sore throat and a fever, Mom. Can I play outside?",
        answer: "No, Leo. You shouldn't go outside today. You should drink warm water, take medicine, and rest in bed.",
        exampleVi: "Con bị đau họng và sốt mẹ ơi. Con ra ngoài chơi được không ạ? – Không được đâu Leo. Hôm nay con không nên ra ngoài. Con nên uống nước ấm, uống thuốc và nghỉ ngơi trên giường nhé.",
        visualKey: "take_medicine",
      },
    ],
  },
  {
    id: "ff-g5-u11",
    bookId: "family-and-friends",
    grade: 5,
    semester: 2,
    unitNumber: 11,
    title: "Unit 11: Will it really happen?",
    topicVi: "Du hành không gian & Dự đoán tương lai (will / won't)",
    phonicsFocus: [
      "Long /ɔː/ spelled au, aw, or (sauce, August, jigsaw, straw, paw, horse, morning)",
    ],
    vocabulary: [
      {
        word: "Earth",
        meaningVi: "Trái Đất",
        category: "nature",
        phonics: "/ɜːθ/",
        visualKey: "planet_earth",
        imagePrompt:
          "Cute flat vector primary textbook clipart of our blue-and-green planet Earth smiling cheerfully, isolated on a pure white background",
      },
      {
        word: "moon",
        meaningVi: "Mặt Trăng",
        category: "nature",
        phonics: "/muːn/",
        visualKey: "crescent_moon",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a glowing pale-yellow full moon with gentle craters and stars, pure white background",
      },
      {
        word: "rocket",
        meaningVi: "tên lửa vũ trụ",
        category: "transport",
        phonics: "/ˈrɒk.ɪt/",
        visualKey: "space_rocket",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a sleek red-and-white space rocket blasting off with orange flame, pure white background",
      },
      {
        word: "astronaut",
        meaningVi: "phi hành gia",
        category: "jobs",
        phonics: "/ˈæs.trə.nɔːt/",
        visualKey: "job_astronaut",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly astronaut in a white spacesuit and helmet waving, pure white background",
      },
      {
        word: "spaceship",
        meaningVi: "tàu vũ trụ",
        category: "transport",
        phonics: "/ˈspeɪs.ʃɪp/",
        visualKey: "future_spaceship",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a futuristic silver-and-blue spaceship flying among stars, pure white background",
      },
      {
        word: "supersonic plane",
        meaningVi: "máy bay siêu thanh",
        category: "transport",
        phonics: "/ˌsuː.pəˈsɒn.ɪk pleɪn/",
        visualKey: "supersonic_plane",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a fast streamlined white supersonic jet airplane, isolated on a pure white background",
      },
      {
        word: "robot",
        meaningVi: "rô-bốt thông minh",
        category: "toys",
        phonics: "/ˈrəʊ.bɒt/",
        visualKey: "helper_robot",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly futuristic helper robot carrying a tray, isolated on a pure white background",
      },
      {
        word: "crowded",
        meaningVi: "đông đúc",
        category: "adjectives",
        phonics: "/ˈkraʊ.dɪd/",
        visualKey: "crowded_road",
        imagePrompt:
          "Cute flat vector primary textbook clipart of many colorful cars lined up on a busy city street, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "People will + [V] + in the future. / People won't + [V].",
        usageVi: "Đưa ra dự đoán về cuộc sống trong tương lai với will / won't (in a hundred years, next month...)",
        question: "What do you think life will be like in one hundred years, Max?",
        answer: "People will travel by supersonic planes and go on vacation to the moon! Roads won't be crowded.",
        exampleVi: "Cậu nghĩ cuộc sống một trăm năm nữa sẽ thế nào vậy Max? – Con người sẽ đi lại bằng máy bay siêu thanh và đi nghỉ mát trên Mặt Trăng! Đường phố sẽ không còn đông đúc nữa.",
        visualKey: "space_rocket",
      },
      {
        pattern: "Will robots / people + [V]...? – Yes, they will. / No, they won't.",
        usageVi: "Đặt câu hỏi dự đoán tương lai",
        question: "Will robots do our homework for us, Miss Jones?",
        answer: "No, they won't, Leo! Robots will help clean our houses, but children will still study and learn!",
        exampleVi: "Rô-bốt sẽ làm bài tập về nhà giúp chúng em chứ cô Jones? – Không đâu Leo! Rô-bốt sẽ giúp dọn nhà, còn các em vẫn sẽ học tập!",
        visualKey: "helper_robot",
      },
    ],
  },
  {
    id: "ff-g5-u12",
    bookId: "family-and-friends",
    grade: 5,
    semester: 2,
    unitNumber: 12,
    title: "Unit 12: Something new to watch!",
    topicVi: "Truyền hình, Giải trí & Dự định tương lai gần (be going to)",
    phonicsFocus: [
      "Unstressed /ə/ endings -er and -or (mother, father, brother, visitor, doctor, actor)",
    ],
    vocabulary: [
      {
        word: "cartoon",
        meaningVi: "phim hoạt hình",
        category: "hobbies_sports",
        phonics: "/kɑːˈtuːn/",
        visualKey: "tv_cartoon",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a flat-screen TV showing a cheerful animated cartoon cat and dog, pure white background",
      },
      {
        word: "the news",
        meaningVi: "bản tin thời sự",
        category: "hobbies_sports",
        phonics: "/ðə njuːz/",
        visualKey: "tv_news",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a friendly news presenter on a television screen with a globe graphic, pure white background",
      },
      {
        word: "documentary",
        meaningVi: "phim tài liệu",
        category: "hobbies_sports",
        phonics: "/ˌdɒk.jəˈmen.tər.i/",
        visualKey: "tv_documentary",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a TV screen showing a wildlife nature documentary about whales, pure white background",
      },
      {
        word: "channel",
        meaningVi: "kênh truyền hình",
        category: "hobbies_sports",
        phonics: "/ˈtʃæn.əl/",
        visualKey: "tv_channel",
        imagePrompt:
          "Cute flat vector primary textbook clipart of colorful numbered TV channel icons 1, 2, 3 on a display, pure white background",
      },
      {
        word: "remote control",
        meaningVi: "điều khiển từ xa",
        category: "rooms_house",
        phonics: "/rɪˌməʊt kənˈtrəʊl/",
        visualKey: "remote_control",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a handy gray TV remote control with colorful buttons, isolated on a pure white background",
      },
      {
        word: "cell phone",
        meaningVi: "điện thoại thông minh",
        category: "school_things",
        phonics: "/ˈsel fəʊn/",
        visualKey: "smart_cellphone",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a modern smartphone showing a video play button on screen, pure white background",
      },
      {
        word: "stadium",
        meaningVi: "sân vận động",
        category: "places",
        phonics: "/ˈsteɪ.di.əm/",
        visualKey: "soccer_stadium",
        imagePrompt:
          "Cute flat vector primary textbook clipart of a bright green sports stadium with cheering banners and floodlights, pure white background",
      },
      {
        word: "ticket",
        meaningVi: "tấm vé",
        category: "hobbies_sports",
        phonics: "/ˈtɪk.ɪt/",
        visualKey: "event_ticket",
        imagePrompt:
          "Cute flat vector primary textbook clipart of two golden admission tickets with star emblems, isolated on a pure white background",
      },
    ],
    patterns: [
      {
        pattern: "What are you going to + [V]? – I'm going to + [V].",
        usageVi: "Hỏi và nói về kế hoạch, dự định chắc chắn trong tương lai gần (be going to)",
        question: "Pass me the remote control, please, Holly! What are you going to watch tonight?",
        answer: "I'm going to watch my favorite cartoon, and Max is going to watch a documentary about space!",
        exampleVi: "Đưa anh chiếc điều khiển với Holly! Tối nay em định xem gì? – Em định xem phim hoạt hình yêu thích, còn anh Max định xem phim tài liệu về vũ trụ!",
        visualKey: "tv_cartoon",
      },
      {
        pattern: "Is he / she going to + [V]...? – Yes, he/she is. / No, he/she isn't.",
        usageVi: "Hỏi xác nhận dự định sắp tới của một người bạn",
        question: "Look at these tickets! Is Leo going to watch the soccer match on TV?",
        answer: "No, he isn't! He's going to go to the stadium with Dad this evening!",
        exampleVi: "Nhìn mấy tấm vé này kìa! Có phải Leo định xem trận bóng đá trên TV không? – Không đâu! Chiều tối nay anh ấy sẽ đến thẳng sân vận động cùng bố!",
        visualKey: "soccer_stadium",
      },
    ],
  },
];

export const FAMILY_AND_FRIENDS_UNITS: CurriculumUnit[] = [
  ...GRADE_1_UNITS,
  ...GRADE_2_UNITS,
  ...GRADE_3_UNITS,
  ...GRADE_4_UNITS,
  ...GRADE_5_UNITS,
];
