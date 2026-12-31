/* =========================================================
 * 课程数据
 * 结构：COURSES[] -> levels[] -> units[] -> { words[], dialogues[] }
 * 单词字段：en 英文 / zh 中文 / example 例句 / syllables 音节 / audio 可选本地MP3
 * 对话字段：{ title, lines: [{ speaker, en, zh }] }
 * Power Up Level 1 内容依据《Power Up 1 教师用书》整理
 * ========================================================= */
const COURSES = [
  {
    id: "wowEnglish",
    name: "Wow English",
    icon: "🎈",
    color: "#ff6b6b",
    desc: "趣味少儿英语，生动活泼的对话教学",
    levels: [
      {
        id: "we-l1",
        name: "Level 1",
        units: [
          {
            id: "we-u1",
            title: "Unit 1 · My Day",
            words: [
              { en: "morning",   zh: "早晨", example: "Good morning!",          syllables: ["mor", "ning"] },
              { en: "afternoon", zh: "下午", example: "Good afternoon!",        syllables: ["af", "ter", "noon"] },
              { en: "evening",   zh: "傍晚", example: "Good evening!",          syllables: ["eve", "ning"] },
              { en: "night",     zh: "夜晚", example: "Good night!",            syllables: ["night"] },
              { en: "breakfast", zh: "早餐", example: "I have breakfast at 7.", syllables: ["break", "fast"] }
            ],
            dialogues: [
              {
                title: "A day at home",
                lines: [
                  { speaker: "Mum",  en: "Good morning, Tom. It's seven o'clock.", zh: "早上好，汤姆。现在七点了。" },
                  { speaker: "Tom",  en: "Good morning, Mum. I have breakfast at seven.", zh: "早上好，妈妈。我七点吃早餐。" },
                  { speaker: "Mum",  en: "Good. Then go to school.", zh: "好的。然后去上学吧。" },
                  { speaker: "Tom",  en: "Good afternoon, Mum! I'm home.", zh: "下午好，妈妈！我回来了。" },
                  { speaker: "Mum",  en: "Good evening, Tom. Are you hungry?", zh: "晚上好，汤姆。你饿了吗？" },
                  { speaker: "Tom",  en: "Yes! Good night, Mum.", zh: "是的！晚安，妈妈。" }
                ]
              }
            ]
          },
          {
            id: "we-u2",
            title: "Unit 2 · My Family",
            words: [
              { en: "father",  zh: "爸爸",       example: "This is my father.",  syllables: ["fa", "ther"] },
              { en: "mother",  zh: "妈妈",       example: "This is my mother.",  syllables: ["mo", "ther"] },
              { en: "brother", zh: "哥哥/弟弟", example: "He is my brother.",   syllables: ["bro", "ther"] },
              { en: "sister",  zh: "姐姐/妹妹", example: "She is my sister.",   syllables: ["sis", "ter"] },
              { en: "grandpa", zh: "爷爷/外公", example: "My grandpa is kind.", syllables: ["grand", "pa"] },
              { en: "grandma", zh: "奶奶/外婆", example: "My grandma is nice.", syllables: ["grand", "ma"] }
            ],
            dialogues: [
              {
                title: "My family photo",
                lines: [
                  { speaker: "Ann",  en: "Look at this photo. This is my family.", zh: "看这张照片。这是我的家人。" },
                  { speaker: "Ben",  en: "Who's he?", zh: "他是谁？" },
                  { speaker: "Ann",  en: "He's my father. And she's my mother.", zh: "他是我爸爸。她是我妈妈。" },
                  { speaker: "Ben",  en: "Is he your brother?", zh: "他是你哥哥吗？" },
                  { speaker: "Ann",  en: "Yes, he is. And this is my little sister.", zh: "是的。这是我的小妹妹。" },
                  { speaker: "Ben",  en: "What a nice family!", zh: "多好的一家人啊！" }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "powerUp",
    name: "Power Up",
    icon: "🚀",
    color: "#4dabf7",
    desc: "剑桥权威教材 · 分级体系（Level 0 / 1 / 2）",
    levels: [
      {
        id: "pu-l0",
        name: "Level 0",
        pending: true,
        note: "预备级（暂无教材原文，以下为基础启蒙内容）",
        units: [
          {
            id: "pu0-u1",
            title: "Starter · Numbers & Colours",
            words: [
              { en: "one",   zh: "一", example: "I'm one.",   syllables: ["one"] },
              { en: "two",   zh: "二", example: "Two cats.",  syllables: ["two"] },
              { en: "three", zh: "三", example: "Three balls.", syllables: ["three"] },
              { en: "red",   zh: "红色", example: "It's red.",   syllables: ["red"] },
              { en: "blue",  zh: "蓝色", example: "It's blue.",  syllables: ["blue"] },
              { en: "green", zh: "绿色", example: "It's green.", syllables: ["green"] }
            ],
            dialogues: [
              {
                title: "Hello!",
                lines: [
                  { speaker: "Tom", en: "Hello! I'm Tom. What's your name?", zh: "你好！我是汤姆。你叫什么名字？" },
                  { speaker: "Eva", en: "Hi! I'm Eva. How old are you?", zh: "嗨！我是伊娃。你多大了？" },
                  { speaker: "Tom", en: "I'm six. And you?", zh: "我六岁。你呢？" },
                  { speaker: "Eva", en: "I'm six, too!", zh: "我也六岁！" }
                ]
              }
            ]
          }
        ]
      },
      {
        id: "pu-l1",
        name: "Level 1",
        source: "依据《Power Up 1 教师用书》整理",
        units: [
          {
            id: "pu1-hello",
            title: "Hello · Greetings and introductions",
            words: [
              { en: "one",   zh: "一", example: "I'm one.",            syllables: ["one"] },
              { en: "two",   zh: "二", example: "I'm two.",            syllables: ["two"] },
              { en: "three", zh: "三", example: "I'm three.",          syllables: ["three"] },
              { en: "four",  zh: "四", example: "I'm four.",           syllables: ["four"] },
              { en: "five",  zh: "五", example: "I'm five.",           syllables: ["five"] },
              { en: "six",   zh: "六", example: "I'm six.",            syllables: ["six"] },
              { en: "seven", zh: "七", example: "I'm seven.",          syllables: ["sev", "en"] },
              { en: "eight", zh: "八", example: "I'm eight.",          syllables: ["eight"] },
              { en: "nine",  zh: "九", example: "I'm nine.",           syllables: ["nine"] },
              { en: "ten",   zh: "十", example: "I'm ten.",            syllables: ["ten"] },
              { en: "red",    zh: "红色", example: "It's red.",          syllables: ["red"] },
              { en: "yellow", zh: "黄色", example: "It's yellow.",       syllables: ["yel", "low"] },
              { en: "orange", zh: "橙色", example: "It's orange.",       syllables: ["or", "ange"] },
              { en: "pink",   zh: "粉色", example: "It's pink.",         syllables: ["pink"] },
              { en: "black",  zh: "黑色", example: "It's black.",        syllables: ["black"] },
              { en: "brown",  zh: "棕色", example: "It's brown.",        syllables: ["brown"] },
              { en: "blue",   zh: "蓝色", example: "It's blue.",         syllables: ["blue"] },
              { en: "green",  zh: "绿色", example: "It's green.",        syllables: ["green"] },
              { en: "purple", zh: "紫色", example: "It's purple.",       syllables: ["pur", "ple"] },
              { en: "grey",   zh: "灰色", example: "It's grey.",         syllables: ["grey"] },
              { en: "white",  zh: "白色", example: "It's white.",        syllables: ["white"] }
            ],
            dialogues: [
              {
                title: "The Friendly Farm · Greetings",
                lines: [
                  { speaker: "Grandpa",   en: "Look, Henrietta. Look, Rocky. This is your barn.", zh: "看，亨丽埃塔。看，洛基。这是你们的谷仓。" },
                  { speaker: "Cameron",   en: "Hello, I'm Cameron. What's your name?", zh: "你好，我是卡梅隆。你叫什么名字？" },
                  { speaker: "Henrietta", en: "Hello, I'm Henrietta and this is Rocky.", zh: "你好，我是亨丽埃塔，这是洛基。" },
                  { speaker: "Rocky",     en: "Hi, Cameron.", zh: "嗨，卡梅隆。" },
                  { speaker: "Henrietta", en: "I'm two. How old are you, Cameron?", zh: "我两岁。你多大了，卡梅隆？" },
                  { speaker: "Cameron",   en: "I'm three.", zh: "我三岁。" },
                  { speaker: "Cameron",   en: "This is Harry.", zh: "这是哈里。" },
                  { speaker: "Henrietta", en: "Hello, Harry. How old are you?", zh: "你好，哈里。你多大了？" },
                  { speaker: "Harry",     en: "I'm eight.", zh: "我八岁。" },
                  { speaker: "Cameron",   en: "Hello. What's your name?", zh: "你好。你叫什么名字？" },
                  { speaker: "Gracie",    en: "I'm Gracie.", zh: "我是格雷西。" },
                  { speaker: "Shelly",    en: "Hello, I'm Shelly. What's your name?", zh: "你好，我是雪莉。你叫什么名字？" },
                  { speaker: "Rocky",     en: "I'm Rocky. I'm two. How old are you?", zh: "我是洛基。我两岁。你多大了？" },
                  { speaker: "Cameron",   en: "I'm ... I don't know.", zh: "我……我不知道。" }
                ]
              }
            ]
          },
          {
            id: "pu1-u1",
            title: "Unit 1 · Our new school",
            words: [
              { en: "bag",          zh: "书包",   example: "I've got my bag.",   syllables: ["bag"] },
              { en: "book",         zh: "书",     example: "Open your book.",    syllables: ["book"] },
              { en: "chair",        zh: "椅子",   example: "My chair's red.",    syllables: ["chair"] },
              { en: "classroom",    zh: "教室",   example: "This is my classroom.", syllables: ["class", "room"] },
              { en: "crayon",       zh: "蜡笔",   example: "It's my crayon.",    syllables: ["cray", "on"] },
              { en: "desk",         zh: "课桌",   example: "This is your desk.", syllables: ["desk"] },
              { en: "pen",          zh: "钢笔",   example: "It's my pen.",       syllables: ["pen"] },
              { en: "pencil",       zh: "铅笔",   example: "It's my pencil.",    syllables: ["pen", "cil"] },
              { en: "pencil case",  zh: "铅笔盒", example: "My pencil case is grey.", syllables: ["pen", "cil", "case"] },
              { en: "rubber",       zh: "橡皮",   example: "This is my rubber.", syllables: ["rub", "ber"] },
              { en: "teacher",      zh: "老师",   example: "She's my teacher.",  syllables: ["teach", "er"] },
              { en: "in",           zh: "在…里",  example: "It's in the bag.",   syllables: ["in"] },
              { en: "on",           zh: "在…上",  example: "It's on the desk.",  syllables: ["on"] },
              { en: "under",        zh: "在…下",  example: "It's under the desk.", syllables: ["un", "der"] },
              { en: "next to",      zh: "在…旁边", example: "It's next to the desk.", syllables: ["next", "to"] }
            ],
            dialogues: [
              {
                title: "Our classroom",
                lines: [
                  { speaker: "Teacher", en: "Hello, Jim. Hello, Jenny. This is your classroom.", zh: "你好，吉姆。你好，珍妮。这是你们的教室。" },
                  { speaker: "Teacher", en: "I'm Miss Kelly. I'm your teacher.", zh: "我是凯利老师。我是你们的老师。" },
                  { speaker: "Jenny",   en: "Hi, Miss Kelly. Look! I've got my bag. It's green!", zh: "嗨，凯利老师。看！我拿到了我的书包。是绿色的！" },
                  { speaker: "Teacher", en: "This is your desk, Jenny. It's yellow.", zh: "这是你的课桌，珍妮。是黄色的。" },
                  { speaker: "Jim",     en: "Ooh. Thank you.", zh: "哦，谢谢。" },
                  { speaker: "Jenny",   en: "My chair's red. And my book's purple.", zh: "我的椅子是红色的。我的书是紫色的。" },
                  { speaker: "Teacher", en: "Tom and Eva, this is Jenny and this is Jim.", zh: "汤姆和伊娃，这是珍妮，这是吉姆。" },
                  { speaker: "Tom",     en: "Hello, Jenny. Look at my pencil, Jim. It's brown.", zh: "你好，珍妮。看我的铅笔，吉姆。是棕色的。" },
                  { speaker: "Jim",     en: "And this is my rubber. It's white.", zh: "这是我的橡皮。是白色的。" },
                  { speaker: "Eva",     en: "Cool! And look at my crayon. It's pink.", zh: "酷！看我的蜡笔。是粉色的。" },
                  { speaker: "Teacher", en: "Yes, and my pencil case is grey! OK, children. Be quiet and sit down, please.", zh: "是的，我的铅笔盒是灰色的！好了，孩子们。请安静，坐下。" }
                ]
              },
              {
                title: "The Friendly Farm · Where is it?",
                lines: [
                  { speaker: "Gracie", en: "Look at the bag! Yes, I'm the teacher!", zh: "看这个书包！是的，我是老师！" },
                  { speaker: "Gracie", en: "Now, this is my classroom. Rocky, where's the pencil?", zh: "现在，这是我的教室。洛基，铅笔在哪里？" },
                  { speaker: "Harry",  en: "It's under the desk, teacher.", zh: "在课桌下面，老师。" },
                  { speaker: "Gracie", en: "Now you, Shelly. Where's the crayon?", zh: "现在你，雪莉。蜡笔在哪里？" },
                  { speaker: "Shelly", en: "It's on the desk.", zh: "在课桌上。" },
                  { speaker: "Gracie", en: "Now you, Harry. Where's the bag?", zh: "现在你，哈里。书包在哪里？" },
                  { speaker: "Harry",  en: "It isn't on the desk.", zh: "不在课桌上。" },
                  { speaker: "Gracie", en: "No, it isn't, Harry. It's next to the desk!", zh: "不，不在，哈里。它在课桌旁边！" },
                  { speaker: "Henrietta", en: "Where's the book? It isn't in the bag.", zh: "书在哪里？不在书包里。" },
                  { speaker: "Shelly", en: "Oops!", zh: "哎呀！" }
                ]
              }
            ]
          },
          {
            id: "pu1-u2",
            title: "Unit 2 · All about us",
            words: [
              { en: "family",      zh: "家庭",   example: "This is my family.", syllables: ["fam", "i", "ly"] },
              { en: "grandfather", zh: "祖父",   example: "He's my grandfather.", syllables: ["grand", "fa", "ther"] },
              { en: "grandpa",     zh: "爷爷",   example: "This is Grandpa.", syllables: ["grand", "pa"] },
              { en: "father",      zh: "爸爸",   example: "He's my father.", syllables: ["fa", "ther"] },
              { en: "dad",         zh: "爸爸",   example: "This is Dad.", syllables: ["dad"] },
              { en: "mother",      zh: "妈妈",   example: "She's my mother.", syllables: ["mo", "ther"] },
              { en: "mum",         zh: "妈妈",   example: "This is Mum.", syllables: ["mum"] },
              { en: "grandma",     zh: "奶奶",   example: "This is Grandma.", syllables: ["grand", "ma"] },
              { en: "grandmother", zh: "祖母",   example: "She's my grandmother.", syllables: ["grand", "mo", "ther"] },
              { en: "sister",      zh: "姐妹",   example: "She's my sister.", syllables: ["sis", "ter"] },
              { en: "brother",     zh: "兄弟",   example: "He's my brother.", syllables: ["bro", "ther"] },
              { en: "head",        zh: "头",     example: "Touch your head.", syllables: ["head"] },
              { en: "hair",        zh: "头发",   example: "Touch your hair.", syllables: ["hair"] },
              { en: "face",        zh: "脸",     example: "Touch your face.", syllables: ["face"] },
              { en: "eye",         zh: "眼睛",   example: "Close your eyes.", syllables: ["eye"] },
              { en: "ear",         zh: "耳朵",   example: "Touch your ears.", syllables: ["ear"] },
              { en: "nose",        zh: "鼻子",   example: "Touch your nose.", syllables: ["nose"] },
              { en: "mouth",       zh: "嘴",     example: "Open your mouth.", syllables: ["mouth"] },
              { en: "arm",         zh: "手臂",   example: "Put your arms up.", syllables: ["arm"] },
              { en: "hand",        zh: "手",     example: "Clap your hands.", syllables: ["hand"] },
              { en: "leg",         zh: "腿",     example: "Move your legs.", syllables: ["leg"] },
              { en: "foot",        zh: "脚",     example: "Move your feet.", syllables: ["foot"] },
              { en: "feet",        zh: "脚(复数)", example: "Move your feet.", syllables: ["feet"] },
              { en: "body",        zh: "身体",   example: "Move your body.", syllables: ["bod", "y"] },
              { en: "tail",        zh: "尾巴",   example: "Move your tail.", syllables: ["tail"] }
            ],
            dialogues: [
              {
                title: "Who's he?",
                lines: [
                  { speaker: "Jenny", en: "Who's he?", zh: "他是谁？" },
                  { speaker: "Jim",   en: "He's my father. He's a boy. No, he's a man!", zh: "他是我爸爸。他是个男孩。不，他是个男人！" },
                  { speaker: "Jenny", en: "Who's she?", zh: "她是谁？" },
                  { speaker: "Jim",   en: "She's my mother. She's a woman.", zh: "她是我妈妈。她是个女人。" },
                  { speaker: "Jenny", en: "And who's he?", zh: "那他是谁？" },
                  { speaker: "Jim",   en: "He's my brother. He's four.", zh: "他是我弟弟。他四岁。" }
                ]
              },
              {
                title: "Song · Move your body",
                lines: [
                  { speaker: "Song", en: "Move your body, Jenny. Move your tail, Cameron.", zh: "动动你的身体，珍妮。动动你的尾巴，卡梅隆。" },
                  { speaker: "Song", en: "Move, move your body. Move your legs and your feet.", zh: "动动，动动你的身体。动动你的腿和脚。" },
                  { speaker: "Song", en: "Move, move your body and now put your arms up.", zh: "动动，动动你的身体，现在把手臂举起来。" },
                  { speaker: "Song", en: "Stop! Now move your head. Touch your hair and your face.", zh: "停！现在动动你的头。摸摸你的头发和脸。" },
                  { speaker: "Song", en: "Touch your ears and your nose.", zh: "摸摸你的耳朵和鼻子。" },
                  { speaker: "Song", en: "Stop! Now close your eyes. Open your mouth and clap your hands.", zh: "停！现在闭上眼睛。张开嘴巴，拍拍手。" }
                ]
              }
            ]
          },
          {
            id: "pu1-u3",
            title: "Unit 3 · Fun on the farm",
            words: [
              { en: "cow",     zh: "奶牛", example: "Look at the cow.", syllables: ["cow"] },
              { en: "donkey",  zh: "驴",   example: "It's a donkey.", syllables: ["don", "key"] },
              { en: "horse",   zh: "马",   example: "This is a horse.", syllables: ["horse"] },
              { en: "spider",  zh: "蜘蛛", example: "Look at the spider.", syllables: ["spi", "der"] },
              { en: "sheep",   zh: "绵羊", example: "It's a sheep.", syllables: ["sheep"] },
              { en: "goat",    zh: "山羊", example: "This is a goat.", syllables: ["goat"] },
              { en: "cat",     zh: "猫",   example: "The cat is small.", syllables: ["cat"] },
              { en: "chicken", zh: "鸡",   example: "Look at the chicken.", syllables: ["chick", "en"] },
              { en: "dog",     zh: "狗",   example: "The dog is big.", syllables: ["dog"] },
              { en: "duck",    zh: "鸭子", example: "It's a duck.", syllables: ["duck"] }
            ],
            dialogues: [
              {
                title: "On the farm",
                lines: [
                  { speaker: "Tom",  en: "Look! This is a farm.", zh: "看！这是一个农场。" },
                  { speaker: "Eva",  en: "I can see a cow and a horse.", zh: "我能看见一头奶牛和一匹马。" },
                  { speaker: "Tom",  en: "What's that? Is it a sheep?", zh: "那是什么？是一只绵羊吗？" },
                  { speaker: "Eva",  en: "No, it's a goat. And look at the duck!", zh: "不，是一只山羊。看那只鸭子！" },
                  { speaker: "Tom",  en: "I like the cat. It's small and cute.", zh: "我喜欢那只猫。它又小又可爱。" },
                  { speaker: "Eva",  en: "Me too! The farm is fun.", zh: "我也是！农场真有趣。" }
                ]
              }
            ]
          },
          {
            id: "pu1-u4",
            title: "Unit 4 · Food with friends",
            words: [
              { en: "picnic",    zh: "野餐",   example: "Let's have a picnic.", syllables: ["pic", "nic"] },
              { en: "apple",     zh: "苹果",   example: "I like apples.", syllables: ["ap", "ple"] },
              { en: "bread",     zh: "面包",   example: "I have bread.", syllables: ["bread"] },
              { en: "juice",     zh: "果汁",   example: "I like orange juice.", syllables: ["juice"] },
              { en: "chocolate", zh: "巧克力", example: "I like chocolate.", syllables: ["choc", "late"] },
              { en: "cake",      zh: "蛋糕",   example: "I like cake.", syllables: ["cake"] },
              { en: "banana",    zh: "香蕉",   example: "Do you like bananas?", syllables: ["ba", "na", "na"] },
              { en: "mango",     zh: "芒果",   example: "I like mangoes.", syllables: ["man", "go"] }
            ],
            dialogues: [
              {
                title: "The Friendly Farm · Like and don't like",
                lines: [
                  { speaker: "Harry",   en: "Gracie!", zh: "格雷西！" },
                  { speaker: "Gracie",  en: "I'm sorry, but I like chocolate.", zh: "对不起，但我喜欢巧克力。" },
                  { speaker: "Gracie",  en: "Do you like chocolate, Cameron?", zh: "你喜欢巧克力吗，卡梅隆？" },
                  { speaker: "Cameron", en: "Yes, I do.", zh: "是的，我喜欢。" },
                  { speaker: "Gracie",  en: "I like chocolate and I like cake, bananas, bread, books and socks!", zh: "我喜欢巧克力，还喜欢蛋糕、香蕉、面包、书和袜子！" },
                  { speaker: "Harry",   en: "I don't like books.", zh: "我不喜欢书。" },
                  { speaker: "Shelly",  en: "I like books.", zh: "我喜欢书。" },
                  { speaker: "Henrietta", en: "But, Rocky, you read books. You don't eat books!", zh: "但是，洛基，你读书。你不吃书！" },
                  { speaker: "Harry",   en: "I don't like books or chocolate. I like mangoes.", zh: "我不喜欢书和巧克力。我喜欢芒果。" },
                  { speaker: "Cameron", en: "What do you like, Shelly?", zh: "你喜欢什么，雪莉？" },
                  { speaker: "Shelly",  en: "I like water. I can see my face in water.", zh: "我喜欢水。我能在水里看到我的脸。" }
                ]
              }
            ]
          },
          {
            id: "pu1-u5",
            title: "Unit 5 · Happy birthday",
            words: [
              { en: "ball",       zh: "球",     example: "I've got a ball.", syllables: ["ball"] },
              { en: "bike",       zh: "自行车", example: "I've got a bike.", syllables: ["bike"] },
              { en: "car",        zh: "小汽车", example: "It's a red car.", syllables: ["car"] },
              { en: "doll",       zh: "娃娃",   example: "She's got a doll.", syllables: ["doll"] },
              { en: "kite",       zh: "风筝",   example: "I've got a kite.", syllables: ["kite"] },
              { en: "plane",      zh: "飞机",   example: "It's a plane.", syllables: ["plane"] },
              { en: "robot",      zh: "机器人", example: "I've got a robot.", syllables: ["ro", "bot"] },
              { en: "house",      zh: "房子",   example: "It's a big house.", syllables: ["house"] },
              { en: "balloon",    zh: "气球",   example: "Look at the balloon.", syllables: ["bal", "loon"] },
              { en: "board game", zh: "桌游",   example: "I've got a board game.", syllables: ["board", "game"] },
              { en: "box",        zh: "盒子",   example: "It's in the box.", syllables: ["box"] },
              { en: "computer",   zh: "电脑",   example: "It's a computer.", syllables: ["com", "pu", "ter"] },
              { en: "helicopter", zh: "直升机", example: "It's a helicopter.", syllables: ["hel", "i", "cop", "ter"] },
              { en: "keyboard",   zh: "键盘",   example: "This is a keyboard.", syllables: ["key", "board"] },
              { en: "mouse",      zh: "鼠标",   example: "This is a mouse.", syllables: ["mouse"] },
              { en: "radio",      zh: "收音机", example: "It's a radio.", syllables: ["ra", "di", "o"] },
              { en: "ship",       zh: "轮船",   example: "It's a big ship.", syllables: ["ship"] },
              { en: "teddy",      zh: "泰迪熊", example: "I've got a teddy.", syllables: ["ted", "dy"] },
              { en: "new",        zh: "新的",   example: "It's new.", syllables: ["new"] },
              { en: "old",        zh: "旧的",   example: "It's old.", syllables: ["old"] }
            ],
            dialogues: [
              {
                title: "Happy birthday, Jim!",
                lines: [
                  { speaker: "Jenny", en: "Happy birthday, Jim!", zh: "生日快乐，吉姆！" },
                  { speaker: "Jim",   en: "Thank you! Look at my presents.", zh: "谢谢！看我的礼物。" },
                  { speaker: "Jenny", en: "What's this?", zh: "这是什么？" },
                  { speaker: "Jim",   en: "It's a robot. And this is a board game.", zh: "这是一个机器人。这是一款桌游。" },
                  { speaker: "Jenny", en: "Wow! Have you got a teddy?", zh: "哇！你有一只泰迪熊吗？" },
                  { speaker: "Jim",   en: "Yes, I have. It's new. Have you got a bike?", zh: "是的，我有。它是新的。你有自行车吗？" },
                  { speaker: "Jenny", en: "No, I haven't. But I've got a kite and a doll.", zh: "不，我没有。但我有一只风筝和一个娃娃。" }
                ]
              }
            ]
          },
          {
            id: "pu1-u6",
            title: "Unit 6 · A day out",
            words: [
              { en: "tree",      zh: "树",     example: "Look at the tree.", syllables: ["tree"] },
              { en: "train",     zh: "火车",   example: "I can see a train.", syllables: ["train"] },
              { en: "bus stop",  zh: "公交站", example: "It's a bus stop.", syllables: ["bus", "stop"] },
              { en: "garden",    zh: "花园",   example: "This is a garden.", syllables: ["gar", "den"] },
              { en: "bus",       zh: "公交车", example: "It's a big bus.", syllables: ["bus"] },
              { en: "shop",      zh: "商店",   example: "It's a toy shop.", syllables: ["shop"] },
              { en: "motorbike", zh: "摩托车", example: "It's a motorbike.", syllables: ["mo", "tor", "bike"] },
              { en: "lorry",     zh: "卡车",   example: "It's a lorry.", syllables: ["lor", "ry"] },
              { en: "car",       zh: "小汽车", example: "It's a red car.", syllables: ["car"] },
              { en: "park",      zh: "公园",   example: "Let's go to the park.", syllables: ["park"] },
              { en: "flower",    zh: "花",     example: "Look at the flower.", syllables: ["flow", "er"] }
            ],
            dialogues: [
              {
                title: "At Bellevue Park",
                lines: [
                  { speaker: "Narrator", en: "Today Jim and Jenny are at Bellevue Park.", zh: "今天吉姆和珍妮在贝尔维尤公园。" },
                  { speaker: "Jenny",    en: "Look! There's a bus stop and a shop.", zh: "看！有一个公交站和一家商店。" },
                  { speaker: "Jim",      en: "I can see a garden, a park and a big tree.", zh: "我能看见一个花园、一个公园和一棵大树。" },
                  { speaker: "Jenny",    en: "What's that? Is it a train?", zh: "那是什么？是火车吗？" },
                  { speaker: "Jim",      en: "Yes, it is. And look at the motorbike!", zh: "是的。看那辆摩托车！" },
                  { speaker: "Jenny",    en: "Where's the lorry? It's next to the bus.", zh: "卡车在哪里？在公交车旁边。" },
                  { speaker: "Jim",      en: "I like this park. There are lots of flowers.", zh: "我喜欢这个公园。这里有很多花。" }
                ]
              }
            ]
          },
          {
            id: "pu1-u7",
            title: "Unit 7 · Let's play!",
            words: [
              { en: "hobby",    zh: "爱好",   example: "Reading is my hobby.", syllables: ["hob", "by"] },
              { en: "reading",  zh: "阅读",   example: "I like reading books.", syllables: ["read", "ing"] },
              { en: "cooking",  zh: "做饭",   example: "She likes cooking.", syllables: ["cook", "ing"] },
              { en: "football", zh: "足球",   example: "He's playing football.", syllables: ["foot", "ball"] },
              { en: "guitar",   zh: "吉他",   example: "I'm playing the guitar.", syllables: ["gui", "tar"] },
              { en: "painting", zh: "画画",   example: "She's painting.", syllables: ["paint", "ing"] },
              { en: "swimming", zh: "游泳",   example: "They're swimming.", syllables: ["swim", "ming"] },
              { en: "singing",  zh: "唱歌",   example: "They're singing.", syllables: ["sing", "ing"] },
              { en: "dancing",  zh: "跳舞",   example: "He can dance.", syllables: ["danc", "ing"] },
              { en: "riding",   zh: "骑",     example: "He's riding a horse.", syllables: ["rid", "ing"] }
            ],
            dialogues: [
              {
                title: "The Friendly Farm · What are you doing?",
                lines: [
                  { speaker: "Henrietta", en: "What are you doing, Cameron?", zh: "你在做什么，卡梅隆？" },
                  { speaker: "Cameron",   en: "I'm watching Tom. He's riding Harry.", zh: "我在看汤姆。他在骑哈里。" },
                  { speaker: "Gracie",    en: "Look at my brother and sister. They're swimming.", zh: "看我的哥哥和姐姐。他们在游泳。" },
                  { speaker: "Henrietta", en: "Yes, they are, and they're singing.", zh: "是的，而且他们在唱歌。" },
                  { speaker: "Henrietta", en: "Hello, Gracie. What are you doing?", zh: "你好，格雷西。你在做什么？" },
                  { speaker: "Gracie",    en: "I'm eating.", zh: "我在吃东西。" },
                  { speaker: "Henrietta", en: "What's she eating? She's eating a sock!", zh: "她在吃什么？她在吃袜子！" },
                  { speaker: "Henrietta", en: "Look at Shelly! Is she cleaning her feet?", zh: "看雪莉！她在洗脚吗？" },
                  { speaker: "Rocky",     en: "No, she isn't. She's painting her feet.", zh: "不，不是。她在给她的脚上色。" },
                  { speaker: "Henrietta", en: "Are you playing tennis, Rocky?", zh: "你在打网球吗，洛基？" },
                  { speaker: "Rocky",     en: "No, I'm not. I'm playing the guitar.", zh: "不，我没有。我在弹吉他。" },
                  { speaker: "Cameron",   en: "Mum! Look at me! I'm riding a horse.", zh: "妈妈！看我！我在骑马。" }
                ]
              }
            ]
          },
          {
            id: "pu1-u8",
            title: "Unit 8 · At home",
            words: [
              { en: "house",      zh: "房子",   example: "This is my house.", syllables: ["house"] },
              { en: "flat",       zh: "公寓",   example: "I live in a flat.", syllables: ["flat"] },
              { en: "garden",     zh: "花园",   example: "There is a garden.", syllables: ["gar", "den"] },
              { en: "table",      zh: "桌子",   example: "It's on the table.", syllables: ["ta", "ble"] },
              { en: "chair",      zh: "椅子",   example: "There are four chairs.", syllables: ["chair"] },
              { en: "television", zh: "电视",   example: "There is a television.", syllables: ["tel", "e", "vi", "sion"] },
              { en: "mirror",     zh: "镜子",   example: "Look in the mirror.", syllables: ["mir", "ror"] },
              { en: "swim",       zh: "游泳",   example: "Can you swim?", syllables: ["swim"] },
              { en: "sing",       zh: "唱歌",   example: "I can sing.", syllables: ["sing"] },
              { en: "dance",      zh: "跳舞",   example: "I can dance.", syllables: ["dance"] }
            ],
            dialogues: [
              {
                title: "The Friendly Farm · I can ...",
                lines: [
                  { speaker: "Rocky",     en: "Look at me, Shelly! I can ride a horse. Can you ride a horse?", zh: "看我，雪莉！我会骑马。你会骑马吗？" },
                  { speaker: "Rocky",     en: "No, I can't, but I can look at my face in the mirror and I can sing.", zh: "不，我不会，但我能在镜子里看到我的脸，我还会唱歌。" },
                  { speaker: "Cameron",   en: "My brother and sister can swim. Can you swim, Cameron?", zh: "我的哥哥和姐姐会游泳。你会游泳吗，卡梅隆？" },
                  { speaker: "Cameron",   en: "Swim? No, I can't swim.", zh: "游泳？不，我不会游泳。" },
                  { speaker: "Henrietta", en: "Can you swim, Harry?", zh: "你会游泳吗，哈里？" },
                  { speaker: "Harry",     en: "No, I can't swim, but I can dance. Can you swim, Rocky?", zh: "不，我不会游泳，但我会跳舞。你会游泳吗，洛基？" },
                  { speaker: "Rocky",     en: "I don't know.", zh: "我不知道。" },
                  { speaker: "Harry",     en: "What can you do, Rocky?", zh: "你会做什么，洛基？" },
                  { speaker: "Rocky",     en: "Well, I can ride a horse and I can dance.", zh: "嗯，我会骑马，还会跳舞。" },
                  { speaker: "Rocky",     en: "I can't dance, but I can eat socks. Can you eat socks, Harry?", zh: "我不会跳舞，但我会吃袜子。你会吃袜子吗，哈里？" },
                  { speaker: "Gracie",    en: "No, I can't, and I can't eat books.", zh: "不，我不会，我也不会吃书。" }
                ]
              }
            ]
          },
          {
            id: "pu1-u9",
            title: "Unit 9 · Happy holidays",
            words: [
              { en: "hat",     zh: "帽子",   example: "It's Grandpa's new hat.", syllables: ["hat"] },
              { en: "clothes", zh: "衣服",   example: "Pick up these clothes.", syllables: ["clothes"] },
              { en: "orange",  zh: "橙子",   example: "I've got four oranges.", syllables: ["or", "ange"] },
              { en: "bag",     zh: "书包",   example: "Put them in the bag.", syllables: ["bag"] },
              { en: "table",   zh: "桌子",   example: "Put the hat on the table.", syllables: ["ta", "ble"] },
              { en: "pencil",  zh: "铅笔",   example: "Take those pencils.", syllables: ["pen", "cil"] },
              { en: "clean",   zh: "打扫",   example: "Clean the table.", syllables: ["clean"] },
              { en: "dirty",   zh: "脏的",   example: "The table is dirty.", syllables: ["dirt", "y"] }
            ],
            dialogues: [
              {
                title: "The Friendly Farm · Instructions",
                lines: [
                  { speaker: "Gracie",    en: "I've got four oranges here. Nice!", zh: "我这里有四个橙子。太好了！" },
                  { speaker: "Henrietta", en: "Shelly! That's Grandpa's new hat!", zh: "雪莉！那是爷爷的新帽子！" },
                  { speaker: "Gracie",    en: "Do you like the green hat or the red one?", zh: "你喜欢绿色的帽子还是红色的那顶？" },
                  { speaker: "Henrietta", en: "Gracie! Eat your oranges ... now!", zh: "格雷西！现在把你的橙子吃掉！" },
                  { speaker: "Gracie",    en: "OK.", zh: "好的。" },
                  { speaker: "Henrietta", en: "Shelly! Come here and pick up these clothes, please!", zh: "雪莉！过来把这些衣服捡起来，谢谢！" },
                  { speaker: "Henrietta", en: "Now clean the table, Gracie. It's dirty. And clean your face, please!", zh: "现在擦桌子，格雷西。它很脏。还有，请洗洗你的脸！" },
                  { speaker: "Henrietta", en: "Harry! Put that hat on the table, now!", zh: "哈里！马上把那顶帽子放到桌子上！" },
                  { speaker: "Harry",     en: "OK, Mum.", zh: "好的，妈妈。" },
                  { speaker: "Jim",       en: "Look at the barn. It's nice and clean.", zh: "看这个谷仓。又好又干净。" },
                  { speaker: "Jenny",     en: "Look! Grandpa's hat's there on the table, in the barn!", zh: "看！爷爷的帽子就在谷仓的桌子上！" }
                ]
              }
            ]
          }
        ]
      },
      {
        id: "pu-l2",
        name: "Level 2",
        pending: true,
        note: "第二级（暂无教材原文，以下为进阶示例内容）",
        units: [
          {
            id: "pu2-u1",
            title: "Sample · Free time",
            words: [
              { en: "always",   zh: "总是", example: "I always read after school.", syllables: ["al", "ways"] },
              { en: "never",    zh: "从不", example: "He never eats sweets.", syllables: ["nev", "er"] },
              { en: "usually",  zh: "通常", example: "I usually walk to school.", syllables: ["u", "su", "al", "ly"] },
              { en: "sometimes", zh: "有时", example: "Sometimes I play chess.", syllables: ["some", "times"] }
            ],
            dialogues: [
              {
                title: "After school",
                lines: [
                  { speaker: "Ben",  en: "What do you usually do after school?", zh: "你放学后通常做什么？" },
                  { speaker: "Anna", en: "I usually read and sometimes I play chess.", zh: "我通常看书，有时下棋。" },
                  { speaker: "Ben",  en: "Do you ever play football?", zh: "你踢足球吗？" },
                  { speaker: "Anna", en: "No, never. But I always help my mum.", zh: "不，从不。但我总是帮妈妈。" }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "oxfordPhonics",
    name: "Oxford Phonics",
    icon: "🔤",
    color: "#51cf66",
    desc: "牛津自然拼读，建立字母与发音的联系",
    levels: [
      {
        id: "op-l1",
        name: "Level 1",
        units: [
          {
            id: "op-u1",
            title: "Unit 1 · Letters A-B-C",
            words: [
              { en: "ant",   zh: "蚂蚁", example: "An ant is small.", syllables: ["ant"] },
              { en: "ball",  zh: "球",   example: "I have a ball.", syllables: ["ball"] },
              { en: "cat",   zh: "猫",   example: "The cat is cute.", syllables: ["cat"] },
              { en: "apple", zh: "苹果", example: "I like apples.", syllables: ["ap", "ple"] },
              { en: "bag",   zh: "书包", example: "My bag is heavy.", syllables: ["bag"] },
              { en: "car",   zh: "汽车", example: "The car is fast.", syllables: ["car"] }
            ],
            dialogues: [
              {
                title: "Letter chant",
                lines: [
                  { speaker: "Chant", en: "A is for ant. An ant in a bag.", zh: "A 代表蚂蚁。书包里有只蚂蚁。" },
                  { speaker: "Chant", en: "B is for ball. A ball and a bag.", zh: "B 代表球。一个球和一个书包。" },
                  { speaker: "Chant", en: "C is for cat. The cat has a ball.", zh: "C 代表猫。这只猫有一个球。" }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];
