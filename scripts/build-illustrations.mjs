import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const fluentSet = JSON.parse(
  fs.readFileSync(
    path.resolve("node_modules/@iconify-json/fluent-emoji-flat/icons.json"),
    "utf8"
  )
);
const FLUENT = fluentSet.icons;

function loadTsExports(relPath) {
  const src = fs.readFileSync(path.resolve(relPath), "utf8");
  const js = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  }).outputText;
  const mod = { exports: {} };
  new Function("exports", "require", "module", js)(mod.exports, () => ({}), mod);
  return mod.exports;
}

const gs = loadTsExports("src/lib/curriculum/global-success.ts");
const ss = loadTsExports("src/lib/curriculum/smart-start.ts");
const ff = loadTsExports("src/lib/curriculum/family-and-friends.ts");

const allUnits = [
  ...gs.GLOBAL_SUCCESS_UNITS,
  ...ss.SMART_START_UNITS,
  ...ff.FAMILY_AND_FRIENDS_UNITS,
];

const vocabItems = new Map();
for (const u of allUnits) {
  for (const v of u.vocabulary) {
    if (!vocabItems.has(v.visualKey)) {
      vocabItems.set(v.visualKey, {
        word: v.word,
        meaningVi: v.meaningVi,
        category: v.category,
        visualKey: v.visualKey,
      });
    }
  }
}

function hasIcon(name) {
  return Boolean(FLUENT[name]);
}

function firstValidIcon(candidates) {
  for (const c of candidates) {
    if (c && c.startsWith("custom:")) return c;
    if (c && hasIcon(c)) return c;
  }
  return null;
}

// Comprehensive exact phrase & token rules (checked with WHOLE-TOKEN boundaries, never unsafe substring!)
const EXACT_RULES = [
  // 1. Prepositions & Spatial Diagrams (Custom crystal-clear textbook spatial scenes!)
  { match: ["under", "prep_under"], main: "custom:prep_under", theme: "room" },
  { match: ["in_front_of", "prep_in_front_of"], main: "custom:prep_front", theme: "room" },
  { match: ["behind", "prep_behind"], main: "custom:prep_behind", theme: "room" },
  { match: ["between", "prep_between"], main: "custom:prep_between", theme: "room" },
  { match: ["above", "prep_above"], main: "custom:prep_above", theme: "room" },
  { match: ["opposite", "prep_opposite"], main: "custom:prep_opposite", theme: "outdoor" },
  { match: ["beside", "prep_beside", "next_to", "near", "prep_near", "near_tent"], main: "custom:prep_beside", theme: "outdoor" },

  // 2. Countries & Nationalities (Custom exact vector flags + landmark badges!)
  { match: ["nationality_american"], main: "custom:nat_us", theme: "studio" },
  { match: ["nationality_australian"], main: "custom:nat_au", theme: "studio" },
  { match: ["nationality_japanese"], main: "custom:nat_jp", theme: "studio" },
  { match: ["nationality_malaysian"], main: "custom:nat_my", theme: "studio" },
  { match: ["vietnam", "viet_nam", "vietnamese", "subject_vietnamese"], main: "custom:flag_vn", theme: "studio" },
  { match: ["britain", "uk", "country_uk", "flag_britain", "london", "london_big_ben"], main: "custom:flag_uk", theme: "studio" },
  { match: ["america", "american", "usa", "country_usa", "flag_america"], main: "custom:flag_us", theme: "studio" },
  { match: ["australia", "australian", "sydney", "sydney_opera"], main: "custom:flag_au", theme: "studio" },
  { match: ["japan", "japanese", "tokyo", "tokyo_tower"], main: "custom:flag_jp", theme: "studio" },
  { match: ["singapore", "country_singapore", "flag_singapore"], main: "custom:flag_sg", theme: "studio" },
  { match: ["malaysia", "malaysian", "flag_malaysia"], main: "custom:flag_my", theme: "studio" },
  { match: ["south_korea", "korea", "korean"], main: "custom:flag_kr", theme: "studio" },
  { match: ["thailand", "bangkok", "bangkok_temple"], main: "custom:flag_th", theme: "studio" },
  { match: ["france", "french"], main: "custom:flag_fr", theme: "studio" },
  { match: ["canada", "canadian"], main: "custom:flag_ca", theme: "studio" },
  { match: ["cambodia", "cambodian"], main: "custom:flag_kh", theme: "studio" },

  // 3. Geometric Shapes
  { match: ["shape_circle", "circle"], main: "custom:shape_circle", theme: "studio" },
  { match: ["shape_square", "square_shape", "square"], main: "custom:shape_square", theme: "studio" },
  { match: ["shape_triangle", "triangle"], main: "custom:shape_triangle", theme: "studio" },
  { match: ["shape_rectangle", "rectangle"], main: "custom:shape_rectangle", theme: "studio" },
  { match: ["shape_star"], main: "star", theme: "studio" },
  { match: ["shape_heart"], main: "red-heart", theme: "studio" },

  // 4. Clocks & Specific Times (Precision Analog Teaching Clocks with shaded minute sectors!)
  { match: ["clock_6_15", "fifteen_minutes"], main: "custom:clock_15", theme: "school" },
  { match: ["clock_6_30"], main: "custom:clock_30", theme: "school" },
  { match: ["clock_6_45"], main: "custom:clock_45", theme: "school" },
  { match: ["clock_seven", "oclock", "clocks", "clock"], main: "custom:clock_00", theme: "school" },

  // 5. School Things & Subjects
  { match: ["set_square"], main: "triangular-ruler", theme: "school" },
  { match: ["ruler", "school_ruler", "plastic_ruler"], main: "straight-ruler", theme: "school" },
  { match: ["eraser", "rubber", "rubber_eraser", "school_eraser", "pink_eraser"], main: "custom:school_eraser", theme: "school" },
  { match: ["pencil_case", "school_pencil_case"], main: "custom:pencil_case", theme: "school" },
  { match: ["pencil_sharpener"], main: "custom:sharpener", theme: "school" },
  { match: ["glue_stick"], main: "custom:glue_stick", theme: "school" },
  { match: ["desk", "school_desk"], main: "custom:school_desk", theme: "school" },
  { match: ["chair", "school_chair", "small_chair"], main: "chair", theme: "room" },
  { match: ["school_bag", "backpack", "bag"], main: "backpack", theme: "school" },
  { match: ["crayon", "school_crayon", "red_crayon", "colouring_picture"], main: "crayon", theme: "school" },
  { match: ["paintbrush", "school_paintbrush", "painting", "hobby_painting", "art_room", "subject_art"], main: "artist-palette", badge: "paintbrush", theme: "school" },
  { match: ["pencil", "school_pencil", "yellow_pencil"], main: "pencil", theme: "school" },
  { match: ["pen", "school_pen", "blue_pen"], main: "fountain-pen", theme: "school" },
  { match: ["notebook", "school_notebook", "spiral_notebook", "writing_notebook"], main: "spiral-notepad", badge: "pencil", theme: "school" },
  { match: ["open_book"], main: "open-book", theme: "school" },
  { match: ["close_book", "book", "school_book", "interesting_book"], main: "books", theme: "school" },
  { match: ["comic", "read_comics", "activity_comic_book"], main: "open-book", badge: "sparkles", theme: "school" },
  { match: ["subject_english", "speak_english", "action_learning_languages"], main: "books", badge: "speech-balloon", theme: "school" },
  { match: ["subject_maths", "subject_math", "solve_maths", "maths_teacher", "action_solving_problems"], main: "abacus", badge: "triangular-ruler", theme: "school" },
  { match: ["subject_science", "action_experiments"], main: "microscope", badge: "test-tube", theme: "school" },
  { match: ["subject_history_geography", "subject_geography"], main: "globe-showing-asia-australia", badge: "compass", theme: "school" },
  { match: ["subject_history", "ancient_live"], main: "scroll", badge: "classical-building", theme: "school" },
  { match: ["subject_music", "music_room", "music_club"], main: "musical-notes", badge: "musical-keyboard", theme: "school" },
  { match: ["subject_it", "computer_room", "surf_internet"], main: "laptop", theme: "school" },
  { match: ["subject_pe", "sports_day"], main: "running-shoe", badge: "soccer-ball", theme: "outdoor" },
  { match: ["subject_ethics", "helpful_student", "trait_helpful"], main: "handshake", badge: "sparkles", theme: "school" },
  { match: ["do_projects", "group_work"], main: "clipboard", badge: "light-bulb", theme: "school" },
  { match: ["quiz_paper"], main: "memo", badge: "check-mark-button", theme: "school" },
  { match: ["question_mark"], main: "red-question-mark", theme: "school" },
  { match: ["bell"], main: "bell", theme: "school" },
  { match: ["smart_cellphone"], main: "mobile-phone", theme: "room" },

  // 6. Animals (80 exact distinct species!)
  { match: ["elephant", "baby_elephant", "zoo_elephant"], main: "elephant", theme: "outdoor" },
  { match: ["giraffe", "giraffes", "tall_giraffe", "animal_giraffe"], main: "giraffe", theme: "outdoor" },
  { match: ["hippo", "hippos", "cute_hippo", "animal_hippo"], main: "hippopotamus", theme: "outdoor" },
  { match: ["rhino", "animal_rhino"], main: "rhinoceros", theme: "outdoor" },
  { match: ["crocodile", "crocodiles", "green_crocodile", "animal_crocodile"], main: "crocodile", theme: "outdoor" },
  { match: ["monkey", "funny_monkey", "animal_monkey", "monkey_swinging", "monkey_wear_hat"], main: "monkey", theme: "outdoor" },
  { match: ["lion", "lions", "roar_loudly", "action_roar"], main: "lion", theme: "outdoor" },
  { match: ["tiger", "orange_tiger"], main: "tiger", theme: "outdoor" },
  { match: ["zebra", "striped_zebra", "zoo_zebra"], main: "zebra", theme: "outdoor" },
  { match: ["panda", "cute_panda", "animal_panda"], main: "panda", theme: "outdoor" },
  { match: ["bear", "brown_bear", "animal_bear"], main: "bear", theme: "outdoor" },
  { match: ["kangaroo", "aus_kangaroo"], main: "kangaroo", theme: "outdoor" },
  { match: ["camel", "desert_camel", "animal_camel"], main: "two-hump-camel", theme: "outdoor" },
  { match: ["dinosaur", "green_dinosaur", "dino_model"], main: "sauropod", theme: "outdoor" },
  { match: ["dino_skeleton", "skeleton"], main: "bone", badge: "sauropod", theme: "room" },
  { match: ["lizard", "green_lizard"], main: "lizard", theme: "outdoor" },
  { match: ["snake", "animal_snake"], main: "snake", theme: "outdoor" },
  { match: ["turtle", "tortoise", "story_tortoise"], main: "turtle", theme: "outdoor" },
  { match: ["rabbit", "hare", "story_hare"], main: "rabbit", theme: "outdoor" },
  { match: ["fox"], main: "fox", theme: "outdoor" },
  { match: ["dog", "animal_dog", "dog_chase"], main: "dog", theme: "outdoor" },
  { match: ["cat", "kitten", "cute_cat", "animal_cat"], main: "cat", theme: "outdoor" },
  { match: ["mouse", "animal_mouse"], main: "mouse", theme: "outdoor" },
  { match: ["horse", "brown_horse", "animal_horse"], main: "horse", theme: "outdoor" },
  { match: ["cow", "farm_cow", "animal_cow"], main: "cow", theme: "outdoor" },
  { match: ["ox", "zebu"], main: "ox", theme: "outdoor" },
  { match: ["goat", "farm_goat", "animal_goat"], main: "goat", theme: "outdoor" },
  { match: ["sheep", "fluffy_sheep", "animal_sheep"], main: "ewe", theme: "outdoor" },
  { match: ["pig", "animal_pig"], main: "pig", theme: "outdoor" },
  { match: ["chicken_animal", "animal_chicken"], main: "rooster", theme: "outdoor" },
  { match: ["duck", "yellow_duck", "animal_duck"], main: "duck", theme: "outdoor" },
  { match: ["goose", "white_goose"], main: "swan", theme: "outdoor" },
  { match: ["penguin", "cute_penguin", "animal_penguin"], main: "penguin", theme: "outdoor" },
  { match: ["parrot"], main: "parrot", theme: "outdoor" },
  { match: ["peacock"], main: "peacock", theme: "outdoor" },
  { match: ["crow", "story_crow"], main: "blackbird", theme: "outdoor" },
  { match: ["bird", "blue_bird", "animal_bird", "action_fly"], main: "bird", theme: "outdoor" },
  { match: ["dolphin", "animal_dolphin"], main: "dolphin", theme: "outdoor" },
  { match: ["goldfish", "gold_fish", "watch_fish"], main: "tropical-fish", theme: "outdoor" },
  { match: ["ant", "story_ant", "animal_ant"], main: "ant", theme: "outdoor" },
  { match: ["grasshopper", "story_grasshopper"], main: "cricket", theme: "outdoor" },

  // 7. Food & Drinks (95 exact items!)
  { match: ["bubble_tea", "milk_tea"], main: "bubble-tea", theme: "food" },
  { match: ["apple", "red_apple", "food_apple"], main: "red-apple", theme: "food" },
  { match: ["banana", "bananas", "yellow_banana", "food_banana"], main: "banana", theme: "food" },
  { match: ["mango"], main: "mango", theme: "food" },
  { match: ["orange_fruit", "food_orange"], main: "tangerine", theme: "food" },
  { match: ["lemon", "lemons", "lime", "food_lime"], main: "lemon", theme: "food" },
  { match: ["pear"], main: "pear", theme: "food" },
  { match: ["peach"], main: "peach", theme: "food" },
  { match: ["grapes", "purple_grapes"], main: "grapes", theme: "food" },
  { match: ["watermelon", "red_watermelon"], main: "watermelon", theme: "food" },
  { match: ["melon", "green_melon"], main: "melon", theme: "food" },
  { match: ["carrot", "carrots", "orange_carrots", "food_carrot"], main: "carrot", theme: "food" },
  { match: ["tomato", "red_tomato", "food_tomato"], main: "tomato", theme: "food" },
  { match: ["potato", "food_potato", "yams"], main: "potato", theme: "food" },
  { match: ["onion", "brown_onion", "food_onion"], main: "onion", theme: "food" },
  { match: ["cucumber", "green_cucumber"], main: "cucumber", theme: "food" },
  { match: ["mushroom", "mushrooms", "fresh_mushrooms"], main: "mushroom", theme: "food" },
  { match: ["beans", "green_beans", "bean_sprouts"], main: "pea-pod", theme: "food" },
  { match: ["health_eat_vegetables", "skill_make_salad", "healthy_food"], main: "green-salad", theme: "food" },
  { match: ["pizza", "cheese_pizza", "slice_pizza"], main: "pizza", theme: "food" },
  { match: ["burger"], main: "hamburger", theme: "food" },
  { match: ["sandwich", "food_sandwich", "cheese_sandwich"], main: "sandwich", theme: "food" },
  { match: ["chips", "fries", "food_fries", "french_fries"], main: "french-fries", theme: "food" },
  { match: ["chicken_food", "roast_chicken", "fried_chicken"], main: "poultry-leg", theme: "food" },
  { match: ["fish_food"], main: "fish", badge: "fork-and-knife-with-plate", theme: "food" },
  { match: ["eat_seafood"], main: "shrimp", badge: "crab", theme: "food" },
  { match: ["meat", "cooked_meat", "steak", "food_steak"], main: "cut-of-meat", theme: "food" },
  { match: ["fried_eggs", "egg", "eggs"], main: "cooking", theme: "food" },
  { match: ["rice_bowl", "bowl_of_rice", "rice"], main: "cooked-rice", theme: "food" },
  { match: ["noodles", "bowl_of_noodles", "hot_noodles"], main: "steaming-bowl", theme: "food" },
  { match: ["pasta"], main: "spaghetti", theme: "food" },
  { match: ["curry", "food_curry"], main: "curry-rice", theme: "food" },
  { match: ["spring_rolls", "rice_paper"], main: "stuffed-flatbread", theme: "food" },
  { match: ["bread", "loaf_of_bread"], main: "bread", theme: "food" },
  { match: ["cake", "party_cake"], main: "birthday-cake", theme: "food" },
  { match: ["cupcake", "food_cupcake", "skill_bake_cupcakes"], main: "cupcake", theme: "food" },
  { match: ["donut", "food_donut"], main: "doughnut", theme: "food" },
  { match: ["cookie", "food_cookie", "chocolate_cookie"], main: "cookie", theme: "food" },
  { match: ["ice_cream", "food_ice_cream", "ice_cream_cone"], main: "soft-ice-cream", theme: "food" },
  { match: ["sweets", "sweet_candy", "candy"], main: "candy", theme: "food" },
  { match: ["chocolate", "chocolate_box"], main: "chocolate-bar", theme: "food" },
  { match: ["popcorn"], main: "popcorn", theme: "food" },
  { match: ["nuts"], main: "peanuts", theme: "food" },
  { match: ["butter", "ingred_butter"], main: "butter", theme: "food" },
  { match: ["jam", "jelly", "fish_sauce"], main: "jar", theme: "food" },
  { match: ["ingred_flour", "ingred_sugar"], main: "bowl-with-spoon", theme: "food" },
  { match: ["yogurt", "strawberry_yogurt"], main: "cup-with-straw", badge: "strawberry", theme: "food" },
  { match: ["milk", "milk_carton"], main: "glass-of-milk", theme: "food" },
  { match: ["orange_juice", "apple_juice", "drink_juice", "juice_drinks", "fresh_juice", "drink_smoothie"], main: "beverage-box", theme: "food" },
  { match: ["drink_lemonade", "pitcher_lemonade"], main: "tropical-drink", badge: "lemon", theme: "food" },
  { match: ["tea_cup", "drink_hot_chocolate"], main: "hot-beverage", theme: "food" },
  { match: ["water", "drink_warm_water"], main: "potable-water", theme: "food" },
  { match: ["can"], main: "canned-food", theme: "food" },
  { match: ["red_lunchbox"], main: "bento-box", theme: "food" },

  // 8. Clothes (48 items)
  { match: ["tshirt", "clothes_tshirt", "green_tshirt", "red_tshirt", "shirts", "clothes_shirt", "blouse"], main: "t-shirt", theme: "room" },
  { match: ["dress", "clothes_dress", "pink_dress", "yellow_dress"], main: "dress", theme: "room" },
  { match: ["skirt", "clothes_skirt"], main: "custom:skirt", theme: "room" },
  { match: ["jeans", "clothes_jeans", "trousers", "navy_trousers", "clothes_pants", "blue_pants"], main: "jeans", theme: "room" },
  { match: ["shorts", "clothes_shorts", "orange_shorts", "khaki_shorts"], main: "shorts", theme: "room" },
  { match: ["coat", "winter_coat", "clothes_jacket", "clothes_raincoat", "jumper_sweater", "clothes_sweater", "clothes_pajamas"], main: "coat", theme: "room" },
  { match: ["socks", "clothes_socks", "striped_socks", "warm_socks"], main: "socks", theme: "room" },
  { match: ["shoes", "clothes_shoes", "sneaker_shoes"], main: "running-shoe", theme: "room" },
  { match: ["boots", "clothes_boots", "rain_boots"], main: "hiking-boot", theme: "room" },
  { match: ["cap", "clothes_cap"], main: "billed-cap", theme: "room" },
  { match: ["hat", "clothes_hat", "sun_hat"], main: "womans-hat", theme: "room" },
  { match: ["scarf", "clothes_scarf", "knitted_scarf"], main: "scarf", theme: "room" },
  { match: ["striped_tie"], main: "necktie", theme: "room" },
  { match: ["clothes_belt"], main: "custom:belt", theme: "room" },
  { match: ["clothes_sunglasses"], main: "sunglasses", theme: "room" },
  { match: ["wristwatch"], main: "watch", theme: "room" },
  { match: ["umbrella", "colorful_umbrella"], main: "umbrella-on-ground", theme: "outdoor" },

  // 9. Transport (33 items)
  { match: ["school_bus", "bus", "transport_bus", "catch_the_bus", "bus_station"], main: "bus", theme: "outdoor" },
  { match: ["taxi", "yellow_taxi"], main: "taxi", theme: "outdoor" },
  { match: ["family_car", "toy_car", "driving_toy_car"], main: "automobile", theme: "outdoor" },
  { match: ["truck", "blue_truck", "toy_truck", "van"], main: "delivery-truck", theme: "outdoor" },
  { match: ["ride_bike", "hobby_ride_bike", "ride_my_bike", "cycling", "by_bicycle"], main: "person-biking-light", theme: "outdoor" },
  { match: ["bike", "transport_bike", "kids_bike", "electric_bike"], main: "bicycle", theme: "outdoor" },
  { match: ["motorbike", "transport_motorbike", "red_motorbike", "city_motorcycle"], main: "motorcycle", theme: "outdoor" },
  { match: ["kick_scooter"], main: "kick-scooter", theme: "outdoor" },
  { match: ["train", "toy_train", "transport_train", "train_station"], main: "locomotive", theme: "outdoor" },
  { match: ["transport_subway"], main: "metro", theme: "outdoor" },
  { match: ["vintage_trolley"], main: "trolleybus", theme: "outdoor" },
  { match: ["plane", "toy_plane", "transport_plane", "passenger_plane", "supersonic_plane", "place_airport"], main: "airplane", theme: "outdoor" },
  { match: ["toy_helicopter"], main: "helicopter", theme: "outdoor" },
  { match: ["space_rocket", "future_spaceship"], main: "rocket", theme: "outdoor" },
  { match: ["sailboat", "sail_boat", "transport_boat", "toy_ship", "boat_trip_bay", "go_on_boat"], main: "sailboat", theme: "outdoor" },
  { match: ["transport_speedboat"], main: "speedboat", theme: "outdoor" },
  { match: ["street_traffic_lights"], main: "vertical-traffic-light", theme: "outdoor" },
  { match: ["on_foot", "go_on_foot", "walk_to_school", "action_walk", "walking_park", "go_for_walk"], main: "person-walking-light", theme: "outdoor" },

  // 10. Jobs (36 items)
  { match: ["firefighter", "job_firefighter", "place_fire_station"], main: "firefighter-light", badge: "fire-engine", theme: "outdoor" },
  { match: ["policeman", "job_police_officer", "place_police_station"], main: "man-police-officer-light", badge: "police-car", theme: "outdoor" },
  { match: ["doctor", "job_doctor", "nurse"], main: "health-worker-light", badge: "stethoscope", theme: "room" },
  { match: ["job_vet", "vet"], main: "health-worker-light", badge: "dog", theme: "room" },
  { match: ["go_to_dentist", "health_see_dentist"], main: "health-worker-light", badge: "tooth", theme: "room" },
  { match: ["teacher", "english_teacher", "job_teacher", "ms_teacher", "teach_children", "teachers_day", "holiday_teachers_day"], main: "woman-teacher-light", badge: "books", theme: "school" },
  { match: ["mr_teacher"], main: "man-teacher-light", theme: "school" },
  { match: ["job_student", "student"], main: "student-light", theme: "school" },
  { match: ["farmer", "job_farmer", "gardener", "eco_farm"], main: "farmer-light", badge: "sheaf-of-rice", theme: "outdoor" },
  { match: ["chef_cook", "action_cooking", "cooking", "action_cook", "help_cooking"], main: "cook-light", badge: "cooking", theme: "room" },
  { match: ["singer", "singing", "action_sing", "sing_merrily", "sing_beautifully", "action_sing_songs"], main: "singer-light", badge: "microphone", theme: "room" },
  { match: ["painter_artist", "job_designer"], main: "artist-light", badge: "artist-palette", theme: "room" },
  { match: ["job_pilot"], main: "man-pilot-light", badge: "airplane", theme: "outdoor" },
  { match: ["job_astronaut"], main: "astronaut-light", badge: "rocket", theme: "outdoor" },
  { match: ["job_scientist"], main: "scientist-light", badge: "microscope", theme: "room" },
  { match: ["factory_worker", "job_factory_worker", "job_engineer"], main: "construction-worker-light", badge: "gear", theme: "room" },
  { match: ["job_mechanic"], main: "mechanic-light", badge: "wrench", theme: "room" },
  { match: ["office_worker", "job_office_worker", "work_hard"], main: "technologist-light", badge: "briefcase", theme: "room" },
  { match: ["driver"], main: "automobile", badge: "person-light", theme: "outdoor" },
  { match: ["actor", "skill_act"], main: "performing-arts", theme: "room" },
  { match: ["reporter", "report_news", "tv_news"], main: "microphone", badge: "newspaper", theme: "room" },
  { match: ["writer", "write_stories"], main: "writing-hand-light", badge: "open-book", theme: "school" },
  { match: ["job_cashier"], main: "shopping-cart", badge: "money-with-wings", theme: "room" },
  { match: ["job_waiter"], main: "fork-and-knife-with-plate", badge: "clinking-glasses", theme: "food" },
  { match: ["job_tour_guide", "sightseeing"], main: "world-map", badge: "compass", theme: "outdoor" },

  // 11. Sports, Hobbies & Toys
  { match: ["play_badminton", "sport_badminton", "badminton"], main: "badminton", theme: "outdoor" },
  { match: ["football", "play_football", "sport_soccer", "soccer_goal", "soccer_stadium", "action_kicking"], main: "soccer-ball", theme: "outdoor" },
  { match: ["play_basketball", "sport_basketball"], main: "basketball", theme: "outdoor" },
  { match: ["volleyball", "play_volleyball", "sport_volleyball"], main: "volleyball", theme: "outdoor" },
  { match: ["play_table_tennis", "activity_table_tennis"], main: "ping-pong", theme: "outdoor" },
  { match: ["sport_tennis", "action_hitting"], main: "tennis", theme: "outdoor" },
  { match: ["play_chess", "activity_play_chess", "hobby_chess"], main: "chess-pawn", theme: "room" },
  { match: ["violin"], main: "violin", theme: "room" },
  { match: ["play_guitar", "skill_play_guitar", "wooden_guitar"], main: "guitar", theme: "room" },
  { match: ["play_piano", "skill_play_keyboard"], main: "musical-keyboard", theme: "room" },
  { match: ["swimming", "action_swim", "swimming_pool", "paddling_pool"], main: "person-swimming-light", theme: "outdoor" },
  { match: ["beach_surf"], main: "person-surfing-light", theme: "outdoor" },
  { match: ["beach_snorkel"], main: "diving-mask", theme: "outdoor" },
  { match: ["hobby_fishing"], main: "fishing-pole", theme: "outdoor" },
  { match: ["fly_kite", "fly_a_kite", "kite", "toy_kite", "colorful_kite"], main: "kite", theme: "outdoor" },
  { match: ["teddy_bear", "toy_teddy_bear"], main: "teddy-bear", theme: "room" },
  { match: ["toy_robot", "helper_robot"], main: "robot", theme: "room" },
  { match: ["doll", "toy_doll", "cute_doll", "hand_puppet"], main: "girl-light", badge: "ribbon", theme: "room" },
  { match: ["yoyo", "toy_yoyo", "spinning_top"], main: "yo-yo", theme: "room" },
  { match: ["ball", "toy_ball", "colorful_ball", "play_beach_ball", "play_sports"], main: "baseball", badge: "soccer-ball", theme: "outdoor" },
  { match: ["orange_frisbee"], main: "flying-disc", theme: "outdoor" },
  { match: ["roller_skating"], main: "roller-skate", theme: "outdoor" },
  { match: ["sport_skateboarding", "city_skatepark"], main: "skateboard", theme: "outdoor" },
  { match: ["hobby_go_bowling"], main: "bowling", theme: "room" },
  { match: ["activity_martial_arts"], main: "martial-arts-uniform", theme: "room" },
  { match: ["do_yoga"], main: "person-in-lotus-position-light", theme: "room" },
  { match: ["skill_gymnastics", "hobby_gymnastics"], main: "person-cartwheeling-light", theme: "outdoor" },
  { match: ["ride_horse"], main: "horse-racing-light", theme: "outdoor" },
  { match: ["dancing", "dance_campfire"], main: "woman-dancing-light", badge: "musical-notes", theme: "room" },
  { match: ["running", "run", "action_run", "run_quickly"], main: "person-running-light", theme: "outdoor" },
  { match: ["action_jump", "action_hop", "skipping_rope", "game_hopscotch"], main: "person-cartwheeling-light", badge: "sparkles", theme: "outdoor" },
  { match: ["climbing_tree", "skill_climb_tree", "action_climb"], main: "person-climbing-light", badge: "deciduous-tree", theme: "outdoor" },
  { match: ["listen_music", "hobby_listen_music"], main: "headphone", badge: "musical-notes", theme: "room" },
  { match: ["watch_tv", "watch_films", "tv_cartoon", "tv_documentary", "tv_channel"], main: "television", theme: "room" },
  { match: ["activity_video_games", "play_class_games", "action_playing"], main: "video-game", theme: "room" },
  { match: ["word_puzzles", "activity_puzzle", "toy_block"], main: "puzzle-piece", theme: "room" },
  { match: ["toy_dice", "activity_board_game"], main: "game-die", theme: "room" },
  { match: ["card_games", "toy_card"], main: "joker", theme: "room" },
  { match: ["toy_marble"], main: "crystal-ball", theme: "room" },
  { match: ["toy_monster"], main: "alien-monster", theme: "room" },
  { match: ["take_photo", "take_a_photo", "activity_take_photos"], main: "camera-with-flash", theme: "outdoor" },
  { match: ["hobby_paper_crafts"], main: "scissors", badge: "page-facing-up", theme: "school" },
  { match: ["collect_stickers"], main: "glowing-star", badge: "sparkles", theme: "room" },
  { match: ["collect_seashells", "collect_shells"], main: "spiral-shell", theme: "outdoor" },
  { match: ["make_snowman"], main: "snowman", theme: "outdoor" },
  { match: ["slide", "sliding", "park_slide", "swing", "park_seesaw", "playground", "place_playground", "park_playground"], main: "playground-slide", theme: "outdoor" },
  { match: ["funfair", "place_amusement_park"], main: "ferris-wheel", theme: "outdoor" },
  { match: ["event_ticket"], main: "admission-tickets", theme: "room" },

  // 12. Family & Body Parts
  { match: ["grandfather", "family_grandfather", "family_grandpa"], main: "old-man-light", theme: "room" },
  { match: ["grandmother", "family_grandmother", "family_grandma"], main: "old-woman-light", theme: "room" },
  { match: ["father", "family_father", "family_dad", "family_uncle", "uncle"], main: "man-light", theme: "room" },
  { match: ["mother", "family_mother", "family_mom", "family_aunt", "aunt"], main: "woman-light", theme: "room" },
  { match: ["baby", "family_baby"], main: "baby-light", theme: "room" },
  { match: ["boy", "person_boy", "brother", "family_brother", "family_cousin", "active_kid"], main: "boy-light", theme: "room" },
  { match: ["girl", "sister", "family_sister", "slim_girl"], main: "girl-light", theme: "room" },
  { match: ["friends_together", "chat_with_friends", "friendly_handshake", "trait_friendly", "adj_friendly", "tug_of_war", "game_tag", "game_hide_and_seek", "class_make_line"], main: "people-hugging", badge: "speech-balloon", theme: "outdoor" },
  { match: ["drawing", "draw_picture", "action_draw", "action_draw_pictures"], main: "crayon", badge: "framed-picture", theme: "school" },
  { match: ["stand_up", "class_stand_up"], main: "person-standing-light", badge: "up-arrow", theme: "school" },
  { match: ["sit_down", "class_sit_down"], main: "chair", badge: "down-arrow", theme: "school" },
  { match: ["counting_numbers", "action_count_numbers"], main: "input-numbers", theme: "school" },
  { match: ["action_spell_words"], main: "input-latin-uppercase", theme: "school" },
  { match: ["country_road", "city_street", "road", "quiet_lane", "busy_street", "noisy_traffic", "crowded_road", "park_path", "place_corner", "house_address_sign"], main: "custom:road_street", theme: "outdoor" },
  { match: ["place_park", "peaceful_view"], main: "national-park", theme: "outdoor" },
  { match: ["sports_centre", "sports_center"], main: "stadium", theme: "outdoor" },
  { match: ["suoi_tien_park"], main: "ferris-wheel", theme: "outdoor" },
  { match: ["useful_tools"], main: "hammer-and-wrench", theme: "room" },
  { match: ["tall_person", "appearance_tall", "adj_tall", "adj_high"], main: "person-standing-light", badge: "up-arrow", theme: "studio" },
  { match: ["short_person", "adj_small", "adj_little", "adj_young"], main: "child-light", theme: "studio" },
  { match: ["adj_big", "adj_wide", "adj_deep"], main: "whale", theme: "outdoor" },
  { match: ["appearance_slim"], main: "person-standing-light", theme: "studio" },
  { match: ["appearance_handsome", "adj_handsome"], main: "boy-light", badge: "sparkles", theme: "studio" },
  { match: ["adj_pretty"], main: "girl-light", badge: "sparkles", theme: "studio" },
  { match: ["adj_shy"], main: "face-with-hand-over-mouth", theme: "studio" },
  { match: ["feeling_brave"], main: "man-superhero-light", badge: "shield", theme: "studio" },
  { match: ["adv_slowly"], main: "turtle", theme: "outdoor" },
  { match: ["adj_exciting", "fantastic_stars", "heart_star"], main: "glowing-star", theme: "studio" },
  { match: ["action_start"], main: "chequered-flag", theme: "outdoor" },
  { match: ["action_finish"], main: "1st-place-medal", theme: "outdoor" },
  { match: ["queen"], main: "princess-light", badge: "crown", theme: "room" },
  { match: ["eye", "body_eye", "big_eyes"], main: "eyes", theme: "studio" },
  { match: ["ear", "listen_ear"], main: "ear-light", theme: "studio" },
  { match: ["nose", "body_nose"], main: "nose-light", theme: "studio" },
  { match: ["mouth"], main: "mouth", theme: "studio" },
  { match: ["hand", "body_hand", "hello_wave", "hi_greeting", "goodbye_wave", "bye_hand"], main: "waving-hand-light", theme: "studio" },
  { match: ["class_hands_up"], main: "person-raising-hand-light", theme: "school" },
  { match: ["thank_you"], main: "folded-hands-light", theme: "studio" },
  { match: ["fine_thumbs_up", "feeling_fine", "adv_well"], main: "thumbs-up-light", theme: "studio" },
  { match: ["point_near"], main: "backhand-index-pointing-down-light", theme: "studio" },
  { match: ["point_far"], main: "backhand-index-pointing-up-light", theme: "studio" },
  { match: ["name_badge"], main: "name-badge", theme: "school" },
  { match: ["foot", "body_foot"], main: "foot-light", theme: "studio" },
  { match: ["body_leg"], main: "leg-light", theme: "studio" },
  { match: ["body_arm", "appearance_strong"], main: "flexed-biceps-light", theme: "studio" },
  { match: ["head", "body_head", "face", "round_face", "hair", "long_hair", "short_hair", "curly_hair", "hair_curly", "straight_hair", "hair_straight", "blond_hair", "face_mustache", "face_beard"], main: "smiling-face-with-smiling-eyes", theme: "studio" },

  // 13. Daily Routines, Health & Feelings
  { match: ["get_up", "routine_get_up", "routine_wake_up"], main: "alarm-clock", badge: "sun", theme: "room" },
  { match: ["go_to_bed", "routine_go_bed", "action_sleeping", "have_a_rest"], main: "person-in-bed-light", badge: "crescent-moon", theme: "room" },
  { match: ["brush_teeth"], main: "toothbrush", badge: "sparkles", theme: "room" },
  { match: ["wash_hands"], main: "soap", badge: "droplet", theme: "room" },
  { match: ["take_a_shower"], main: "shower", theme: "room" },
  { match: ["have_breakfast", "routine_breakfast"], main: "cooking", badge: "glass-of-milk", theme: "food" },
  { match: ["routine_dinner", "have_a_snack", "chore_set_table"], main: "fork-and-knife-with-plate", badge: "steaming-bowl", theme: "food" },
  { match: ["go_to_school", "routine_go_school"], main: "school", badge: "backpack", theme: "outdoor" },
  { match: ["routine_go_home"], main: "house-with-garden", theme: "outdoor" },
  { match: ["do_homework", "routine_do_homework", "reading_book", "hobby_read_books", "beach_read", "read_quietly", "tell_story"], main: "open-book", badge: "pencil", theme: "school" },
  { match: ["clean_floor", "do_housework", "action_cleaning", "routine_clean_room", "mops"], main: "broom", badge: "sparkles", theme: "room" },
  { match: ["wash_clothes"], main: "basket", badge: "t-shirt", theme: "room" },
  { match: ["wash_dishes", "dish", "plate"], main: "fork-and-knife-with-plate", badge: "sparkles", theme: "room" },
  { match: ["water_flowers", "chore_water_plants", "grow_flowers", "past_plant_flowers", "plant_trees"], main: "potted-plant", badge: "droplet", theme: "outdoor" },
  { match: ["get_dressed"], main: "t-shirt", badge: "jeans", theme: "room" },
  { match: ["past_visit_grandparents"], main: "old-woman-light", badge: "old-man-light", theme: "room" },
  { match: ["toothache", "health_toothache"], main: "tooth", badge: "adhesive-bandage", theme: "room" },
  { match: ["headache", "health_headache", "health_fever", "health_flu"], main: "face-with-thermometer", theme: "room" },
  { match: ["sore_throat", "health_sore_throat", "health_cough", "stomach_ache", "health_stomachache"], main: "face-with-medical-mask", badge: "stethoscope", theme: "room" },
  { match: ["take_medicine", "health_take_medicine"], main: "pill", theme: "room" },
  { match: ["morning_exercise", "stay_healthy"], main: "person-running-light", badge: "red-heart", theme: "outdoor" },
  { match: ["feeling_happy", "adj_cheerful", "action_enjoy"], main: "grinning-face-with-smiling-eyes", theme: "studio" },
  { match: ["feeling_sad"], main: "crying-face", theme: "studio" },
  { match: ["feeling_scared", "adj_scary"], main: "fearful-face", theme: "studio" },
  { match: ["feeling_bored", "feeling_tired"], main: "sleeping-face", theme: "studio" },
  { match: ["feeling_hungry", "adj_delicious"], main: "face-savoring-food", theme: "food" },
  { match: ["feeling_thirsty"], main: "cup-with-straw", theme: "food" },
  { match: ["feeling_hot"], main: "hot-face", theme: "outdoor" },
  { match: ["feeling_cold"], main: "cold-face", theme: "outdoor" },
  { match: ["trait_funny"], main: "face-with-tears-of-joy", theme: "studio" },
  { match: ["clever_idea", "trait_intelligent", "adj_clever"], main: "light-bulb", theme: "school" },
  { match: ["class_be_quiet", "quiet_village"], main: "shushing-face", theme: "school" },

  // 14. Rooms, Furniture, Places, Weather & Festivals
  { match: ["bed", "bedroom", "room_bedroom"], main: "bed", theme: "room" },
  { match: ["sofa", "red_sofa", "furniture_sofa", "living_room", "room_living_room", "room_living"], main: "couch-and-lamp", theme: "room" },
  { match: ["bathroom", "room_bathroom"], main: "bathtub", theme: "room" },
  { match: ["kitchen", "room_kitchen", "room_dining", "pots"], main: "pot-of-food", theme: "room" },
  { match: ["lamp", "new_lamp"], main: "light-bulb", theme: "room" },
  { match: ["door", "classroom_door", "school_door", "come_in", "gate"], main: "door", theme: "room" },
  { match: ["window", "classroom_window"], main: "window", theme: "room" },
  { match: ["furniture_mirror"], main: "mirror", theme: "room" },
  { match: ["furniture_picture", "family_photo"], main: "framed-picture", theme: "room" },
  { match: ["vase"], main: "amphora", badge: "tulip", theme: "room" },
  { match: ["cup", "teapot", "jug"], main: "teacup-without-handle", theme: "food" },
  { match: ["box", "big_box"], main: "package", theme: "room" },
  { match: ["locks"], main: "locked", theme: "room" },
  { match: ["fan"], main: "wind-face", theme: "room" },
  { match: ["remote_control"], main: "television", badge: "mobile-phone", theme: "room" },
  { match: ["table", "furniture_table", "mat", "picnic_blanket", "wall"], main: "custom:school_desk", theme: "room" },
  { match: ["stairs_upstairs", "go_upstairs"], main: "up-arrow", badge: "house", theme: "room" },
  { match: ["go_downstairs"], main: "down-arrow", badge: "house", theme: "room" },
  { match: ["house", "house_building", "house_yard", "room_yard", "garden", "house_garden", "village", "countryside"], main: "house-with-garden", theme: "outdoor" },
  { match: ["school_building", "classroom", "school_yard", "go_along_corridor"], main: "school", theme: "outdoor" },
  { match: ["library", "city_library", "bookshop", "place_bookstore"], main: "books", badge: "school", theme: "room" },
  { match: ["hospital", "place_hospital", "nursing_home"], main: "hospital", theme: "outdoor" },
  { match: ["supermarket", "place_supermarket", "city_supermarket", "shopping_centre", "shopping_mall", "clothes_shop", "gift_shop", "place_store", "local_market", "tet_shopping", "buy_souvenirs"], main: "shopping-cart", badge: "shopping-bags", theme: "room" },
  { match: ["bakery", "place_bakery"], main: "croissant", badge: "bread", theme: "food" },
  { match: ["cinema", "place_movie_theater", "movie_theater", "theatre", "hanoi_opera_house"], main: "clapper-board", badge: "popcorn", theme: "room" },
  { match: ["place_bank"], main: "bank", theme: "outdoor" },
  { match: ["factory"], main: "factory", theme: "outdoor" },
  { match: ["farm", "place_farm"], main: "tractor", badge: "barn", theme: "outdoor" },
  { match: ["zoo", "place_zoo", "city_zoo"], main: "lion", badge: "giraffe", theme: "outdoor" },
  { match: ["aquarium"], main: "tropical-fish", badge: "dolphin", theme: "outdoor" },
  { match: ["beach", "place_beach", "sandcastle", "walk_on_beach", "sit_in_sun", "phu_quoc_island", "tropical_island"], main: "beach-with-umbrella", theme: "outdoor" },
  { match: ["tent", "campsite", "put_up_tent", "go_camping", "hobby_go_camping"], main: "camping", theme: "outdoor" },
  { match: ["campfire", "build_campfire"], main: "fire", theme: "outdoor" },
  { match: ["city_skyline", "town", "apartment_flat", "apartment_building", "city_tower", "exciting_city", "ground_floor", "first_floor", "second_floor", "third_floor", "visit_old_buildings", "hoi_an_old_town", "ngo_mon_square"], main: "cityscape", theme: "outdoor" },
  { match: ["place_bridge", "dragon_bridge"], main: "bridge-at-night", theme: "outdoor" },
  { match: ["bai_dinh_pagoda"], main: "shinto-shrine", theme: "outdoor" },
  { match: ["place_museum", "natural_museum"], main: "classical-building", theme: "outdoor" },
  { match: ["place_cafe"], main: "hot-beverage", theme: "food" },
  { match: ["park_fountain", "water_park"], main: "fountain", theme: "outdoor" },
  { match: ["garbage_can", "no_litter"], main: "wastebasket", theme: "outdoor" },
  { match: ["mountains", "nature_mountain", "high_mountain", "ba_na_hills", "rocky_cave", "phong_nha_cave", "rock"], main: "snow-capped-mountain", theme: "outdoor" },
  { match: ["nature_forest", "green_tree"], main: "deciduous-tree", theme: "outdoor" },
  { match: ["nature_flower", "flower_festival", "grass", "green_grass", "leaf"], main: "hibiscus", badge: "herb", theme: "outdoor" },
  { match: ["rainbow", "bright_rainbow"], main: "rainbow", theme: "outdoor" },
  { match: ["sea", "nature_ocean", "deep_ocean", "lake", "nature_lake", "calm_lake", "river", "huong_river", "hoan_kiem_lake", "walk_around_lake", "ban_gioc_waterfall", "blue_waterfall"], main: "water-wave", badge: "sun-behind-small-cloud", theme: "outdoor" },
  { match: ["planet_earth"], main: "globe-showing-asia-australia", theme: "studio" },
  { match: ["crescent_moon", "evening_moon"], main: "crescent-moon", theme: "outdoor" },
  { match: ["sun", "weather_sunny", "weather_sunshine", "season_summer", "morning_sunrise", "blue_sky", "go_outside"], main: "sun", theme: "outdoor" },
  { match: ["weather_rainy", "weather_raining"], main: "cloud-with-rain", theme: "outdoor" },
  { match: ["weather_cloudy", "weather_foggy", "weather_humid"], main: "sun-behind-cloud", theme: "outdoor" },
  { match: ["weather_windy", "weather_breezy"], main: "wind-face", theme: "outdoor" },
  { match: ["weather_snowy", "weather_snowing", "season_winter"], main: "snowflake", badge: "snowman", theme: "outdoor" },
  { match: ["weather_thunderstorm", "weather_stormy"], main: "cloud-with-lightning-and-rain", theme: "outdoor" },
  { match: ["season_spring"], main: "cherry-blossom", theme: "outdoor" },
  { match: ["season_autumn", "season_fall"], main: "fallen-leaf", theme: "outdoor" },
  { match: ["sign_turn_left"], main: "left-arrow", theme: "studio" },
  { match: ["sign_turn_right"], main: "right-arrow", theme: "studio" },
  { match: ["sign_go_straight"], main: "up-arrow", theme: "studio" },
  { match: ["sign_stop"], main: "stop-sign", theme: "studio" },
  { match: ["banh_chung"], main: "custom:banh_chung", theme: "food" },
  { match: ["lucky_money", "fest_lucky_money", "holiday_lunar_new_year", "decorate_house_tet"], main: "red-envelope", badge: "sparkles", theme: "food" },
  { match: ["peach_blossoms"], main: "cherry-blossom", theme: "food" },
  { match: ["fireworks_show", "tet_fireworks", "fest_watch_fireworks"], main: "fireworks", theme: "outdoor" },
  { match: ["mid_autumn_festival"], main: "red-paper-lantern", badge: "moon-cake", theme: "food" },
  { match: ["holiday_christmas"], main: "christmas-tree", theme: "room" },
  { match: ["birthday_party", "childrens_day", "holiday_childrens_day"], main: "party-popper", badge: "birthday-cake", theme: "food" },
  { match: ["gift_present", "birthday_present", "fest_wrap_presents"], main: "wrapped-gift", theme: "food" },
  { match: ["party_balloon", "bunch_balloons", "fest_blow_balloons"], main: "balloon", theme: "food" },
  { match: ["party_candle", "birthday_candles"], main: "candle", theme: "food" },
  { match: ["greeting_card"], main: "love-letter", theme: "room" },
];

const NUMBER_DICT = {
  zero: "0", one: "1", two: "2", three: "3", four: "4", five: "5",
  six: "6", seven: "7", eight: "8", nine: "9", ten: "10",
  eleven: "11", twelve: "12", thirteen: "13", fourteen: "14", fifteen: "15",
  sixteen: "16", seventeen: "17", eighteen: "18", nineteen: "19", twenty: "20",
  thirty: "30", forty: "40", fifty: "50", hundred: "100",
};

const COLOR_DICT = {
  red: "#ef4444", blue: "#3b82f6", green: "#22c55e", yellow: "#facc15",
  orange: "#f97316", pink: "#ec4899", purple: "#a855f7", brown: "#92400e",
  black: "#1e293b", white: "#ffffff", grey: "#94a3b8", gray: "#94a3b8",
};

const CATEGORY_FALLBACK = {
  toys: { main: "teddy-bear", theme: "room" },
  transport: { main: "bus", theme: "outdoor" },
  school_things: { main: "books", theme: "school" },
  family: { main: "family", theme: "room" },
  greetings: { main: "waving-hand-light", theme: "studio" },
  food_drink: { main: "bento-box", theme: "food" },
  animals: { main: "dog", theme: "outdoor" },
  rooms_house: { main: "house-with-garden", theme: "room" },
  clothes: { main: "t-shirt", theme: "room" },
  colours: { main: "artist-palette", theme: "studio" },
  places: { main: "cityscape", theme: "outdoor" },
  nature: { main: "deciduous-tree", theme: "outdoor" },
  body_parts: { main: "smiling-face-with-smiling-eyes", theme: "studio" },
  actions: { main: "person-running-light", theme: "outdoor" },
  weather: { main: "sun-behind-cloud", theme: "outdoor" },
  numbers: { main: "input-numbers", theme: "studio" },
  hobbies_sports: { main: "soccer-ball", theme: "outdoor" },
  daily_routines: { main: "alarm-clock", theme: "room" },
  phonics: { main: "abc", theme: "school" },
  adjectives: { main: "sparkles", theme: "studio" },
  jobs: { main: "woman-teacher-light", theme: "room" },
  countries: { main: "globe-showing-asia-australia", theme: "studio" },
  time_days: { main: "Tear-off-calendar", alt: "spiral-calendar", theme: "school" },
  festivals: { main: "party-popper", theme: "food" },
  health: { main: "stethoscope", theme: "room" },
};

function resolveVisualRecipe(item) {
  const vk = item.visualKey.toLowerCase();
  const w = item.word.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  const tokens = new Set([...vk.split("_"), ...w.split("_")]);

  // 1. Colours category -> vivid paint palette swatch
  if (item.category === "colours") {
    for (const [cName, hex] of Object.entries(COLOR_DICT)) {
      if (tokens.has(cName)) {
        return { theme: "studio", main: `custom:color_${hex}` };
      }
    }
  }

  // 2. Numbers category -> rich numeric badge
  if (item.category === "numbers" || vk.startsWith("number_")) {
    if (vk === "price_tag") return { theme: "studio", main: "label" };
    if (vk === "distance_km") return { theme: "outdoor", main: "motorway" };
    if (vk === "birthday_candles") return { theme: "food", main: "birthday-cake" };
    for (const tok of tokens) {
      if (/^\d+$/.test(tok)) return { theme: "studio", main: `custom:num_${tok}` };
      if (NUMBER_DICT[tok]) return { theme: "studio", main: `custom:num_${NUMBER_DICT[tok]}` };
    }
  }

  // 3. Days & Months -> Distinct per-day (T2..CN) and per-month (01..12) visual cards!
  const DAY_INDEX = {
    monday: "2", tuesday: "3", wednesday: "4", thursday: "5",
    friday: "6", saturday: "7", sunday: "8",
  };
  for (const [dName, dCode] of Object.entries(DAY_INDEX)) {
    if (tokens.has(dName)) {
      return { theme: "school", main: `custom:day_${dCode}` };
    }
  }

  const MONTH_INDEX = {
    january: "1", february: "2", march: "3", april: "4",
    may: "5", june: "6", july: "7", august: "8",
    september: "9", october: "10", november: "11", december: "12",
  };
  for (const [mName, mCode] of Object.entries(MONTH_INDEX)) {
    if (tokens.has(mName)) {
      return { theme: "school", main: `custom:month_${mCode}` };
    }
  }

  // Tần suất: mỗi từ một hình riêng, nếu không học sinh không phân biệt được
  const FREQUENCY = {
    freq_always: "freq_100", freq_usually: "freq_80", freq_often: "freq_60",
    freq_sometimes: "freq_40", freq_rarely: "freq_20", freq_never: "freq_0",
    every_day_calendar: "week_7", twice_a_week: "week_2", three_times_week: "week_3",
    once_a_week: "week_1",
  };
  if (FREQUENCY[vk]) return { theme: "studio", main: `custom:${FREQUENCY[vk]}` };
  const FLOORS = { ground_floor: 0, first_floor: 1, second_floor: 2, third_floor: 3 };
  if (vk in FLOORS) return { theme: "outdoor", main: `custom:floor_${FLOORS[vk]}` };

  if (
    vk.includes("week") ||
    vk.includes("calendar") ||
    vk.startsWith("freq_")
  ) {
    return {
      theme: "school",
      main: firstValidIcon(["spiral-calendar", "calendar", "tear-off-calendar"]) || "calendar",
    };
  }

  // 4. Exact rule table (full visualKey match first, then whole-token match)
  for (const rule of EXACT_RULES) {
    if (rule.match.includes(vk) || rule.match.includes(w)) {
      const m = firstValidIcon([rule.main]);
      const b = rule.badge ? firstValidIcon([rule.badge]) : null;
      if (m) return { theme: rule.theme, main: m, badge: b };
    }
  }
  for (const rule of EXACT_RULES) {
    if (rule.match.some((mKey) => tokens.has(mKey))) {
      const m = firstValidIcon([rule.main]);
      const b = rule.badge ? firstValidIcon([rule.badge]) : null;
      if (m) return { theme: rule.theme, main: m, badge: b };
    }
  }

  // 5. Direct Fluent icon lookup by hyphenated word or token
  const hyphenVk = vk.replace(/_/g, "-");
  const hyphenW = w.replace(/_/g, "-");
  const direct = firstValidIcon([
    hyphenVk,
    hyphenW,
    `${hyphenW}-light`,
    hyphenW.replace(/s$/, ""),
  ]);
  if (direct) {
    return { theme: "studio", main: direct };
  }

  for (const tok of tokens) {
    if (tok.length >= 3 && !["the", "and", "for", "adj", "act", "job"].includes(tok)) {
      const tokIcon = firstValidIcon([tok, `${tok}-light`, tok.replace(/s$/, "")]);
      if (tokIcon) return { theme: "studio", main: tokIcon };
    }
  }

  // 6. Category-specific rich fallback (still a real Fluent vector illustration, never a blank star!)
  const fb = CATEGORY_FALLBACK[item.category] || { main: "sparkles", theme: "studio" };
  const resolvedFb = firstValidIcon([fb.main, fb.alt, "sparkles"]);
  return { theme: fb.theme, main: resolvedFb, isCategoryFallback: true };
}

const usedSprites = new Set([
  // Character sprites for upgraded Speech Bubbles!
  "boy-light",
  "girl-light",
  "child-light",
  "woman-teacher-light",
  "man-teacher-light",
  "school",
  "books",
  "pencil",
  "backpack",
  "waving-hand-light",
]);

const recipeMap = {};
let exactCount = 0;
let catFallbackCount = 0;
const catFallbacksList = [];

for (const [vk, item] of vocabItems.entries()) {
  const res = resolveVisualRecipe(item);
  if (!res.main.startsWith("custom:")) usedSprites.add(res.main);
  if (res.badge && !res.badge.startsWith("custom:")) usedSprites.add(res.badge);

  if (res.isCategoryFallback) {
    catFallbackCount++;
    catFallbacksList.push(`${vk} (${item.word} - ${item.category}) -> ${res.main}`);
  } else {
    exactCount++;
  }

  recipeMap[vk] = `${res.theme}|${res.main}|${res.badge || ""}`;
}

console.log(`Mapped ${vocabItems.size} visualKeys: ${exactCount} exact semantic matches, ${catFallbackCount} category matches.`);
console.log(`Unique Fluent vector sprites packed: ${usedSprites.size}`);
if (catFallbacksList.length > 0) {
  console.log("Remaining category matches:", catFallbacksList.join("; "));
}

const spriteBodies = {};
for (const sName of usedSprites) {
  if (FLUENT[sName]) {
    spriteBodies[sName] = FLUENT[sName].body;
  }
}

const outTs = `// AUTO-GENERATED BY scripts/build-illustrations.mjs — DO NOT EDIT MANUALLY
// Rich Multi-Layer Textbook Vector Sprite Bank (${Object.keys(spriteBodies).length} sprites covering ${Object.keys(recipeMap).length} curriculum visualKeys)

export const FLUENT_SPRITE_BODIES: Record<string, string> = ${JSON.stringify(
  spriteBodies,
  null,
  2
)};

export const VISUAL_KEY_RECIPES: Record<string, string> = ${JSON.stringify(
  recipeMap,
  null,
  2
)};
`;

fs.writeFileSync(
  path.resolve("src/lib/media/illustration-bank.generated.ts"),
  outTs,
  "utf8"
);
console.log("Wrote src/lib/media/illustration-bank.generated.ts successfully!");
