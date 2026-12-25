import { Hsk2ExerciseItem } from "./hsk2Types";

// Tổng hợp đầy đủ bài tập từ:
// - CHN123_Luy_n_Quiz_Vi_t_1__Bai_1-6__3a26b0db.pdf
// - Luyen_Quiz_Vi_t_2__Bai_7-12__f03530a8.pdf
// Bao gồm: Sắp xếp câu (83 câu), Đặt câu hỏi gạch chân (45 câu),
// Trả lời câu hỏi dùng từ cho sẵn (22 câu), Dịch Việt→Trung trong Quiz (18 câu).

export const HSK2_QUIZ_EXERCISES: Hsk2ExerciseItem[] = [
  // ==========================================
  // QUIZ VIẾT 1: LESSON 1
  // ==========================================
  // I. Sắp xếp từ thành câu hoàn chỉnh (6 câu)
  {
    id: "h2-q1-l1-r1",
    type: "rearrange",
    lesson: "Bài 1",
    source: "Quiz Viết 1 · Bài 1",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["最好", "九月", "北京", "去"],
    expectedAnswer: "九月去北京最好。",
    expectedPinyin: "Jiǔyuè qù Běijīng zuì hǎo.",
    explanation: "Cấu trúc đánh giá thời điểm thích hợp: Thời gian + Động từ + Địa điểm + 最好。"
  },
  {
    id: "h2-q1-l1-r2",
    type: "rearrange",
    lesson: "Bài 1",
    source: "Quiz Viết 1 · Bài 1",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["三点多", "我", "能回来", "明天"],
    expectedAnswer: "明天三点多我能回来。",
    altAnswers: ["我明天三点多能回来。"],
    expectedPinyin: "Míngtiān sān diǎn duō wǒ néng huílái.",
    explanation: "Trạng ngữ chỉ thời gian có thể đứng đầu câu hoặc sau chủ ngữ 我。"
  },
  {
    id: "h2-q1-l1-r3",
    type: "rearrange",
    lesson: "Bài 1",
    source: "Quiz Viết 1 · Bài 1",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["买了", "妈妈", "一件衣服", "昨天"],
    expectedAnswer: "昨天妈妈买了一件衣服。",
    altAnswers: ["妈妈昨天买了一件衣服。"],
    expectedPinyin: "Zuótiān māma mǎi le yí jiàn yīfu.",
    explanation: "Trạng từ thời gian (昨天) + Chủ ngữ (妈妈) + Động từ (买了) + Tân ngữ (一件衣服)。"
  },
  {
    id: "h2-q1-l1-r4",
    type: "rearrange",
    lesson: "Bài 1",
    source: "Quiz Viết 1 · Bài 1",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["运动", "王小姐", "最喜欢"],
    expectedAnswer: "王小姐最喜欢运动。",
    expectedPinyin: "Wáng xiǎojiě zuì xǐhuan yùndòng.",
    explanation: "Phó từ chỉ mức độ cao nhất 最 đứng trước động từ tâm lý 喜欢。"
  },
  {
    id: "h2-q1-l1-r5",
    type: "rearrange",
    lesson: "Bài 1",
    source: "Quiz Viết 1 · Bài 1",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["觉得", "我", "这个杯子", "漂亮", "很"],
    expectedAnswer: "我觉得这个杯子很漂亮。",
    expectedPinyin: "Wǒ juéde zhège bēizi hěn piàoliang.",
    explanation: "Cấu trúc nêu ý kiến: 我觉得 + Chủ ngữ + 很 + Tính từ。"
  },
  {
    id: "h2-q1-l1-r6",
    type: "rearrange",
    lesson: "Bài 1",
    source: "Quiz Viết 1 · Bài 1",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["吧", "下午", "我们", "运动", "去"],
    expectedAnswer: "下午我们去运动吧。",
    altAnswers: ["我们下午去运动吧。"],
    expectedPinyin: "Xiàwǔ wǒmen qù yùndòng ba.",
    explanation: "Trợ từ ngữ khí 吧 đặt cuối câu biểu thị lời đề nghị, rủ rê."
  },

  // II. Đặt câu hỏi với phần gạch chân (9 câu)
  {
    id: "h2-q1-l1-u1",
    type: "underline_question",
    lesson: "Bài 1",
    source: "Quiz Viết 1 · Bài 1",
    prompt: "我喜欢踢足球。",
    underlinePart: "踢足球",
    pinyin: "Wǒ xǐhuan tī zúqiú.",
    expectedAnswer: "你喜欢做什么？",
    altAnswers: ["你喜欢什么运动？"],
    expectedPinyin: "Nǐ xǐhuan zuò shénme?",
    explanation: "Phần gạch chân là hoạt động 踢足球 → thay bằng 做什么 hoặc 什么运动。"
  },
  {
    id: "h2-q1-l1-u2",
    type: "underline_question",
    lesson: "Bài 1",
    source: "Quiz Viết 1 · Bài 1",
    prompt: "九月的北京天气不冷不热。",
    underlinePart: "不冷不热",
    pinyin: "Jiǔyuè de Běijīng tiānqì bù lěng bú rè.",
    expectedAnswer: "九月的北京天气怎么样？",
    expectedPinyin: "Jiǔyuè de Běijīng tiānqì zěnmeyàng?",
    explanation: "Hỏi tính chất / tình trạng thời tiết dùng 怎么样。"
  },
  {
    id: "h2-q1-l1-u3",
    type: "underline_question",
    lesson: "Bài 1",
    source: "Quiz Viết 1 · Bài 1",
    prompt: "大卫要去北京旅游。",
    underlinePart: "大卫",
    pinyin: "Dàwèi yào qù Běijīng lǚyóu.",
    expectedAnswer: "谁要去北京旅游？",
    expectedPinyin: "Shéi yào qù Běijīng lǚyóu?",
    explanation: "Gạch chân chủ ngữ chỉ người (大卫) → thay bằng 谁。"
  },
  {
    id: "h2-q1-l1-u4",
    type: "underline_question",
    lesson: "Bài 1",
    source: "Quiz Viết 1 · Bài 1",
    prompt: "我想喝点儿茶。",
    underlinePart: "茶",
    pinyin: "Wǒ xiǎng hē diǎnr chá.",
    expectedAnswer: "你想喝点儿什么？",
    altAnswers: ["你想喝什么？"],
    expectedPinyin: "Nǐ xiǎng hē diǎnr shénme?",
    explanation: "Gạch chân đồ uống (茶) → thay bằng 什么。"
  },
  {
    id: "h2-q1-l1-u5",
    type: "underline_question",
    lesson: "Bài 1",
    source: "Quiz Viết 1 · Bài 1",
    prompt: "我十七点能回来。",
    underlinePart: "十七点",
    pinyin: "Wǒ shíqī diǎn néng huílái.",
    expectedAnswer: "你几点能回来？",
    expectedPinyin: "Nǐ jǐ diǎn néng huílái?",
    explanation: "Hỏi giờ giấc cụ thể (十七点) → dùng 几点。"
  },
  {
    id: "h2-q1-l1-u6",
    type: "underline_question",
    lesson: "Bài 1",
    source: "Quiz Viết 1 · Bài 1",
    prompt: "我要去商店买几个新椅子。",
    underlinePart: "商店",
    pinyin: "Wǒ yào qù shāngdiàn mǎi jǐ gè xīn yǐzi.",
    expectedAnswer: "你要去哪儿买几个新椅子？",
    expectedPinyin: "Nǐ yào qù nǎr mǎi jǐ gè xīn yǐzi?",
    explanation: "Gạch chân địa điểm (商店) → thay bằng 哪儿。"
  },
  {
    id: "h2-q1-l1-u7",
    type: "underline_question",
    lesson: "Bài 1",
    source: "Quiz Viết 1 · Bài 1",
    prompt: "十月去北京旅游最好。",
    underlinePart: "十月",
    pinyin: "Shíyuè qù Běijīng lǚyóu zuì hǎo.",
    expectedAnswer: "什么时候去北京旅游最好？",
    altAnswers: ["几月去北京旅游最好？"],
    expectedPinyin: "Shénme shíhou qù Běijīng lǚyóu zuì hǎo?",
    explanation: "Hỏi thời điểm / tháng tốt nhất → dùng 什么时候 hoặc 几月。"
  },
  {
    id: "h2-q1-l1-u8",
    type: "underline_question",
    lesson: "Bài 1",
    source: "Quiz Viết 1 · Bài 1",
    prompt: "星期六我们一起去买衣服。",
    underlinePart: "买衣服",
    pinyin: "Xīngqīliù wǒmen yìqǐ qù mǎi yīfu.",
    expectedAnswer: "星期六你们一起去做什么？",
    expectedPinyin: "Xīngqīliù nǐmen yìqǐ qù zuò shénme?",
    explanation: "Đổi 我们 → 你们, thay cụm động từ 买衣服 → 做什么。"
  },
  {
    id: "h2-q1-l1-u9",
    type: "underline_question",
    lesson: "Bài 1",
    source: "Quiz Viết 1 · Bài 1",
    prompt: "王老师最喜欢吃苹果。",
    underlinePart: "苹果",
    pinyin: "Wáng lǎoshī zuì xǐhuan chī píngguǒ.",
    expectedAnswer: "王老师最喜欢吃什么？",
    altAnswers: ["王老师最喜欢吃什么水果？"],
    expectedPinyin: "Wáng lǎoshī zuì xǐhuan chī shénme?",
    explanation: "Gạch chân tên món/trái cây (苹果) → thay bằng 什么 / 什么水果。"
  },

  // ==========================================
  // QUIZ VIẾT 1: LESSON 2
  // ==========================================
  // I. Sắp xếp từ (10 câu)
  {
    id: "h2-q1-l2-r1",
    type: "rearrange",
    lesson: "Bài 2",
    source: "Quiz Viết 1 · Bài 2",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["它的眼睛", "觉得", "最漂亮", "我"],
    expectedAnswer: "我觉得它的眼睛最漂亮。",
    expectedPinyin: "Wǒ juéde tā de yǎnjing zuì piàoliang.",
    explanation: "我觉得 + cụm danh từ (它的眼睛) + 最漂亮。"
  },
  {
    id: "h2-q1-l2-r2",
    type: "rearrange",
    lesson: "Bài 2",
    source: "Quiz Viết 1 · Bài 2",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["没来我家", "昨天", "为什么", "吃饭", "你"],
    expectedAnswer: "你昨天为什么没来我家吃饭？",
    altAnswers: ["昨天你为什么没来我家吃饭？"],
    expectedPinyin: "Nǐ zuótiān wèi shénme méi lái wǒ jiā chīfàn?",
    explanation: "Cấu trúc hỏi lý do: S + (thời gian) + 为什么 + 没 + V + O?"
  },
  {
    id: "h2-q1-l2-r3",
    type: "rearrange",
    lesson: "Bài 2",
    source: "Quiz Viết 1 · Bài 2",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["医生说", "不能", "出院", "现在"],
    expectedAnswer: "医生说现在不能出院。",
    expectedPinyin: "Yīshēng shuō xiànzài bù néng chūyuàn.",
    explanation: "Câu gián tiếp: 医生说 + mệnh đề (现在不能出院)。"
  },
  {
    id: "h2-q1-l2-r4",
    type: "rearrange",
    lesson: "Bài 2",
    source: "Quiz Viết 1 · Bài 2",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["每天早上", "运动", "我爸爸", "都要"],
    expectedAnswer: "我爸爸每天早上都要运动。",
    altAnswers: ["每天早上我爸爸都要运动。"],
    expectedPinyin: "Wǒ bàba měitiān zǎoshang dōu yào yùndòng.",
    explanation: "Cấu trúc 每...都...: chỉ hành động lặp lại đều đặn hàng ngày."
  },
  {
    id: "h2-q1-l2-r5",
    type: "rearrange",
    lesson: "Bài 2",
    source: "Quiz Viết 1 · Bài 2",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["也不", "星期六", "张老师", "休息"],
    expectedAnswer: "张老师星期六也不休息。",
    altAnswers: ["星期六张老师也不休息。"],
    expectedPinyin: "Zhāng lǎoshī xīngqīliù yě bù xiūxi.",
    explanation: "Phó từ 也 đứng trước 不 (也不) nhấn mạnh: thứ Bảy cũng không nghỉ."
  },
  {
    id: "h2-q1-l2-r6",
    type: "rearrange",
    lesson: "Bài 2",
    source: "Quiz Viết 1 · Bài 2",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["我的", "他", "大学同学", "是"],
    expectedAnswer: "他是我的大学同学。",
    expectedPinyin: "Tā shì wǒ de dàxué tóngxué.",
    explanation: "Cấu trúc câu chữ 是: A + 是 + B。"
  },
  {
    id: "h2-q1-l2-r7",
    type: "rearrange",
    lesson: "Bài 2",
    source: "Quiz Viết 1 · Bài 2",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["王方", "出院", "能", "什么时候"],
    expectedAnswer: "王方什么时候能出院？",
    expectedPinyin: "Wáng Fāng shénme shíhou néng chūyuàn?",
    explanation: "Chủ ngữ + 什么时候 + động từ năng nguyện (能) + động từ (出院)?"
  },
  {
    id: "h2-q1-l2-r8",
    type: "rearrange",
    lesson: "Bài 2",
    source: "Quiz Viết 1 · Bài 2",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["生病", "李老师的儿子", "很少"],
    expectedAnswer: "李老师的儿子很少生病。",
    expectedPinyin: "Lǐ lǎoshī de érzi hěn shǎo shēngbìng.",
    explanation: "Phó từ chỉ tần suất 很少 đứng trước động từ 生病。"
  },
  {
    id: "h2-q1-l2-r9",
    type: "rearrange",
    lesson: "Bài 2",
    source: "Quiz Viết 1 · Bài 2",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["我", "也不", "北京的天气", "知道"],
    expectedAnswer: "我也不知道北京的天气。",
    expectedPinyin: "Wǒ yě bù zhīdào Běijīng de tiānqì.",
    explanation: "Cấu trúc phủ định: 我也不知道 + Tân ngữ (北京的天气)。"
  },
  {
    id: "h2-q1-l2-r10",
    type: "rearrange",
    lesson: "Bài 2",
    source: "Quiz Viết 1 · Bài 2",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["买东西", "出去", "他", "下午四点", "了"],
    expectedAnswer: "他下午四点出去买东西了。",
    altAnswers: ["下午四点他出去买东西了。"],
    expectedPinyin: "Tā xiàwǔ sì diǎn chūqù mǎi dōngxi le.",
    explanation: "Câu liên động biểu thị mục đích: 出去 + 买东西 + 了。"
  },

  // II. Đặt câu hỏi với phần gạch chân (7 câu)
  {
    id: "h2-q1-l2-u1",
    type: "underline_question",
    lesson: "Bài 2",
    source: "Quiz Viết 1 · Bài 2",
    prompt: "我的小猫两岁多了。",
    underlinePart: "两岁多",
    pinyin: "Wǒ de xiǎo māo liǎng suì duō le.",
    expectedAnswer: "你的小猫多大了？",
    altAnswers: ["你的小猫几岁了？"],
    expectedPinyin: "Nǐ de xiǎo māo duō dà le?",
    explanation: "Hỏi tuổi dùng 多大了 (hoặc 几岁了 cho con vật/trẻ nhỏ)."
  },
  {
    id: "h2-q1-l2-u2",
    type: "underline_question",
    lesson: "Bài 2",
    source: "Quiz Viết 1 · Bài 2",
    prompt: "我觉得这件衣服太大了。",
    underlinePart: "太大了",
    pinyin: "Wǒ juéde zhè jiàn yīfu tài dà le.",
    expectedAnswer: "你觉得这件衣服怎么样？",
    expectedPinyin: "Nǐ juéde zhè jiàn yīfu zěnmeyàng?",
    explanation: "Hỏi đánh giá, nhận xét dùng 怎么样。"
  },
  {
    id: "h2-q1-l2-u3",
    type: "underline_question",
    lesson: "Bài 2",
    source: "Quiz Viết 1 · Bài 2",
    prompt: "我们一起学做中国菜。",
    underlinePart: "中国菜",
    pinyin: "Wǒmen yìqǐ xué zuò Zhōngguó cài.",
    expectedAnswer: "你们一起学做什么菜？",
    altAnswers: ["你们一起学做什么？"],
    expectedPinyin: "Nǐmen yìqǐ xué zuò shénme cài?",
    explanation: "Gạch chân 中国菜 → thay bằng 什么菜 hoặc 什么。"
  },
  {
    id: "h2-q1-l2-u4",
    type: "underline_question",
    lesson: "Bài 2",
    source: "Quiz Viết 1 · Bài 2",
    prompt: "明天下午我们去看电影。",
    underlinePart: "明天下午",
    pinyin: "Míngtiān xiàwǔ wǒmen qù kàn diànyǐng.",
    expectedAnswer: "什么时候你们去看电影？",
    altAnswers: ["你们什么时候去看电影？"],
    expectedPinyin: "Shénme shíhou nǐmen qù kàn diànyǐng?",
    explanation: "Gạch chân thời gian (明天下午) → thay bằng 什么时候。"
  },
  {
    id: "h2-q1-l2-u5",
    type: "underline_question",
    lesson: "Bài 2",
    source: "Quiz Viết 1 · Bài 2",
    prompt: "医生说我明天不能出院。",
    underlinePart: "出院",
    pinyin: "Yīshēng shuō wǒ míngtiān bù néng chūyuàn.",
    expectedAnswer: "医生说你明天不能做什么？",
    expectedPinyin: "Yīshēng shuō nǐ míngtiān bù néng zuò shénme?",
    explanation: "Thay động từ 出院 bằng 做什么, đổi 我 thành 你。"
  },
  {
    id: "h2-q1-l2-u6",
    type: "underline_question",
    lesson: "Bài 2",
    source: "Quiz Viết 1 · Bài 2",
    prompt: "我每天晚上十一点睡觉。",
    underlinePart: "十一点",
    pinyin: "Wǒ měitiān wǎnshang shíyī diǎn shuìjiào.",
    expectedAnswer: "你每天晚上几点睡觉？",
    expectedPinyin: "Nǐ měitiān wǎnshang jǐ diǎn shuìjiào?",
    explanation: "Gạch chân giờ cụ thể (十一点) → dùng 几点。"
  },
  {
    id: "h2-q1-l2-u7",
    type: "underline_question",
    lesson: "Bài 2",
    source: "Quiz Viết 1 · Bài 2",
    prompt: "张老师的女儿今天不能出院。",
    underlinePart: "张老师的女儿",
    pinyin: "Zhāng lǎoshī de nǚ'ér jīntiān bù néng chūyuàn.",
    expectedAnswer: "谁今天不能出院？",
    expectedPinyin: "Shéi jīntiān bù néng chūyuàn?",
    explanation: "Gạch chân chủ ngữ chỉ người (张老师的女儿) → thay bằng 谁。"
  },

  // ==========================================
  // QUIZ VIẾT 1: LESSON 3
  // ==========================================
  // I. Sắp xếp từ (4 câu)
  {
    id: "h2-q1-l3-r1",
    type: "rearrange",
    lesson: "Bài 3",
    source: "Quiz Viết 1 · Bài 3",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["昨天的报纸", "吗", "这", "是"],
    expectedAnswer: "这是昨天的报纸吗？",
    expectedPinyin: "Zhè shì zuótiān de bàozhǐ ma?",
    explanation: "Câu hỏi nghi vấn với 是...吗？"
  },
  {
    id: "h2-q1-l3-r2",
    type: "rearrange",
    lesson: "Bài 3",
    source: "Quiz Viết 1 · Bài 3",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["王老师儿子", "是", "这块手表", "的"],
    expectedAnswer: "这块手表是王老师儿子的。",
    expectedPinyin: "Zhè kuài shǒubiǎo shì Wáng lǎoshī érzi de.",
    explanation: "Cấu trúc cụm từ chữ 的 chỉ sở hữu: Chủ vật + 是 + Người sở hữu + 的。"
  },
  {
    id: "h2-q1-l3-r3",
    type: "rearrange",
    lesson: "Bài 3",
    source: "Quiz Viết 1 · Bài 3",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["最", "颜色", "是", "喜欢的", "我儿子", "白色"],
    expectedAnswer: "我儿子最喜欢的颜色是白色。",
    expectedPinyin: "Wǒ érzi zuì xǐhuan de yánsè shì báisè.",
    explanation: "Định ngữ dài với 的: 我儿子最喜欢的颜色 (màu con trai tôi thích nhất) + 是 + 白色。"
  },
  {
    id: "h2-q1-l3-r4",
    type: "rearrange",
    lesson: "Bài 3",
    source: "Quiz Viết 1 · Bài 3",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["他的汉语书", "没", "看见", "我"],
    expectedAnswer: "我没看见他的汉语书。",
    expectedPinyin: "Wǒ méi kànjiàn tā de Hànyǔ shū.",
    explanation: "Phủ định hành động đã xảy ra dùng 没 + động từ (看见)。"
  },

  // II. Đặt câu hỏi với phần gạch chân (9 câu)
  {
    id: "h2-q1-l3-u1",
    type: "underline_question",
    lesson: "Bài 3",
    source: "Quiz Viết 1 · Bài 3",
    prompt: "谢朋的爸爸每天工作很忙。",
    underlinePart: "很忙",
    pinyin: "Xiè Péng de bàba měitiān gōngzuò hěn máng.",
    expectedAnswer: "谢朋的爸爸每天工作怎么样？",
    expectedPinyin: "Xiè Péng de bàba měitiān gōngzuò zěnmeyàng?",
    explanation: "Hỏi trạng thái công việc (很忙) → dùng 怎么样。"
  },
  {
    id: "h2-q1-l3-u2",
    type: "underline_question",
    lesson: "Bài 3",
    source: "Quiz Viết 1 · Bài 3",
    prompt: "妈妈每天早上七点前起床。",
    underlinePart: "每天早上七点前",
    pinyin: "Māma měitiān zǎoshang qī diǎn qián qǐchuáng.",
    expectedAnswer: "妈妈什么时候起床？",
    expectedPinyin: "Māma shénme shíhou qǐchuáng?",
    explanation: "Gạch chân cụm thời gian 每天早上七点前 → thay bằng 什么时候。"
  },
  {
    id: "h2-q1-l3-u3",
    type: "underline_question",
    lesson: "Bài 3",
    source: "Quiz Viết 1 · Bài 3",
    prompt: "每个星期天，我都去打篮球。",
    underlinePart: "打篮球",
    pinyin: "Měi gè xīngqītiān, wǒ dōu qù dǎ lánqiú.",
    expectedAnswer: "每个星期天，你都去做什么？",
    expectedPinyin: "Měi gè xīngqītiān, nǐ dōu qù zuò shénme?",
    explanation: "Thay hành động 打篮球 bằng 做什么。"
  },
  {
    id: "h2-q1-l3-u4",
    type: "underline_question",
    lesson: "Bài 3",
    source: "Quiz Viết 1 · Bài 3",
    prompt: "这个商店的羊肉很好吃。",
    underlinePart: "很好吃",
    pinyin: "Zhège shāngdiàn de yángròu hěn hǎochī.",
    expectedAnswer: "这个商店的羊肉怎么样？",
    expectedPinyin: "Zhège shāngdiàn de yángròu zěnmeyàng?",
    explanation: "Hỏi mùi vị/nhận xét về món ăn → dùng 怎么样。"
  },
  {
    id: "h2-q1-l3-u5",
    type: "underline_question",
    lesson: "Bài 3",
    source: "Quiz Viết 1 · Bài 3",
    prompt: "医生说我要住两天院。",
    underlinePart: "两天",
    pinyin: "Yīshēng shuō wǒ yào zhù liǎng tiān yuàn.",
    expectedAnswer: "医生说你要住几天院？",
    altAnswers: ["医生说你要住多长时间院？"],
    expectedPinyin: "Yīshēng shuō nǐ yào zhù jǐ tiān yuàn?",
    explanation: "Hỏi số ngày nằm viện (两天) → dùng 几天 hoặc 多长时间。"
  },
  {
    id: "h2-q1-l3-u6",
    type: "underline_question",
    lesson: "Bài 3",
    source: "Quiz Viết 1 · Bài 3",
    prompt: "我喜欢下午和朋友一起踢足球。",
    underlinePart: "朋友",
    pinyin: "Wǒ xǐhuan xiàwǔ hé péngyou yìqǐ tī zúqiú.",
    expectedAnswer: "你喜欢下午和谁一起踢足球？",
    expectedPinyin: "Nǐ xǐhuan xiàwǔ hé shéi yìqǐ tī zúqiú?",
    explanation: "Gạch chân người đi cùng (朋友) → thay bằng 谁。"
  },
  {
    id: "h2-q1-l3-u7",
    type: "underline_question",
    lesson: "Bài 3",
    source: "Quiz Viết 1 · Bài 3",
    prompt: "这个房间是李老师女儿的。",
    underlinePart: "李老师女儿",
    pinyin: "Zhège fángjiān shì Lǐ lǎoshī nǚ'ér de.",
    expectedAnswer: "这个房间是谁的？",
    expectedPinyin: "Zhège fángjiān shì shéi de?",
    explanation: "Hỏi chủ sở hữu → dùng 谁的。"
  },
  {
    id: "h2-q1-l3-u8",
    type: "underline_question",
    lesson: "Bài 3",
    source: "Quiz Viết 1 · Bài 3",
    prompt: "他现在去送报纸。",
    underlinePart: "现在",
    pinyin: "Tā xiànzài qù sòng bàozhǐ.",
    expectedAnswer: "他什么时候去送报纸？",
    expectedPinyin: "Tā shénme shíhou qù sòng bàozhǐ?",
    explanation: "Gạch chân thời gian 现在 → thay bằng 什么时候。"
  },
  {
    id: "h2-q1-l3-u9",
    type: "underline_question",
    lesson: "Bài 3",
    source: "Quiz Viết 1 · Bài 3",
    prompt: "李老师是坐飞机去中国旅游的。",
    underlinePart: "坐飞机",
    pinyin: "Lǐ lǎoshī shì zuò fēijī qù Zhōngguó lǚyóu de.",
    expectedAnswer: "李老师是怎么去中国旅游的？",
    expectedPinyin: "Lǐ lǎoshī shì zěnme qù Zhōngguó lǚyóu de?",
    explanation: "Cấu trúc 是...的 nhấn mạnh phương thức đi lại (坐飞机) → dùng 怎么。"
  },

  // ==========================================
  // QUIZ VIẾT 1: LESSON 4 + 5
  // ==========================================
  // I. Sắp xếp từ (13 câu)
  {
    id: "h2-q1-l45-r1",
    type: "rearrange",
    lesson: "Bài 4+5",
    source: "Quiz Viết 1 · Bài 4+5",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["写的", "是", "我", "这本书"],
    expectedAnswer: "这本书是我写的。",
    expectedPinyin: "Zhè běn shū shì wǒ xiě de.",
    explanation: "Cấu trúc 是...的 nhấn mạnh người thực hiện hành động (我)。"
  },
  {
    id: "h2-q1-l45-r2",
    type: "rearrange",
    lesson: "Bài 4+5",
    source: "Quiz Viết 1 · Bài 4+5",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["明天上午", "老师", "我", "问一下"],
    expectedAnswer: "明天上午我问一下老师。",
    altAnswers: ["我明天上午问一下老师。"],
    expectedPinyin: "Míngtiān shàngwǔ wǒ wèn yíxià lǎoshī.",
    explanation: "Động từ + 一下 diễn tả hành động diễn ra nhanh, ngắn."
  },
  {
    id: "h2-q1-l45-r3",
    type: "rearrange",
    lesson: "Bài 4+5",
    source: "Quiz Viết 1 · Bài 4+5",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["踢足球的", "是", "开始", "什么时候", "你"],
    expectedAnswer: "你是什么时候开始踢足球的？",
    expectedPinyin: "Nǐ shì shénme shíhou kāishǐ tī zúqiú de?",
    explanation: "Cấu trúc 是...的 hỏi thời gian bắt đầu hành động trong quá khứ."
  },
  {
    id: "h2-q1-l45-r4",
    type: "rearrange",
    lesson: "Bài 4+5",
    source: "Quiz Viết 1 · Bài 4+5",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["回来", "已经", "爸爸", "了"],
    expectedAnswer: "爸爸已经回来了。",
    expectedPinyin: "Bàba yǐjīng huílái le.",
    explanation: "Phó từ 已经 + V + 了 biểu thị sự việc đã hoàn thành."
  },
  {
    id: "h2-q1-l45-r5",
    type: "rearrange",
    lesson: "Bài 4+5",
    source: "Quiz Viết 1 · Bài 4+5",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["帮我", "晚饭", "李小姐", "是", "做的"],
    expectedAnswer: "晚饭是李小姐帮我做的。",
    expectedPinyin: "Wǎnfàn shì Lǐ xiǎojiě bāng wǒ zuò de.",
    explanation: "Cấu trúc nhấn mạnh 是...的: Tân ngữ được đưa lên đầu (晚饭)。"
  },
  {
    id: "h2-q1-l45-r6",
    type: "rearrange",
    lesson: "Bài 4+5",
    source: "Quiz Viết 1 · Bài 4+5",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["不能", "晚上", "张先生", "回家"],
    expectedAnswer: "张先生晚上不能回家。",
    altAnswers: ["晚上张先生不能回家。"],
    expectedPinyin: "Zhāng xiānsheng wǎnshang bù néng huí jiā.",
    explanation: "S + Thời gian + 不能 + V + O。"
  },
  {
    id: "h2-q1-l45-r7",
    type: "rearrange",
    lesson: "Bài 4+5",
    source: "Quiz Viết 1 · Bài 4+5",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["王方", "工作", "帮我", "这个", "是", "介绍的"],
    expectedAnswer: "这个工作是王方帮我介绍的。",
    expectedPinyin: "Zhège gōngzuò shì Wáng Fāng bāng wǒ jièshào de.",
    explanation: "Nhấn mạnh người giới thiệu công việc bằng cấu trúc 是...的。"
  },
  {
    id: "h2-q1-l45-r8",
    type: "rearrange",
    lesson: "Bài 4+5",
    source: "Quiz Viết 1 · Bài 4+5",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["在", "两年多", "工作", "这儿", "我", "了"],
    expectedAnswer: "我在这儿工作两年多了。",
    expectedPinyin: "Wǒ zài zhèr gōngzuò liǎng nián duō le.",
    explanation: "Bổ ngữ thời lượng (两年多) đặt sau động từ 工作。"
  },
  {
    id: "h2-q1-l45-r9",
    type: "rearrange",
    lesson: "Bài 4+5",
    source: "Quiz Viết 1 · Bài 4+5",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["给王老师", "吧", "你", "电话", "打"],
    expectedAnswer: "你给王老师打电话吧。",
    expectedPinyin: "Nǐ gěi Wáng lǎoshī dǎ diànhuà ba.",
    explanation: "Cấu trúc 给 + Người + 打电话 + 吧。"
  },
  {
    id: "h2-q1-l45-r10",
    type: "rearrange",
    lesson: "Bài 4+5",
    source: "Quiz Viết 1 · Bài 4+5",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["今天", "吧", "我们", "吃晚饭", "去外面"],
    expectedAnswer: "今天我们去外面吃晚饭吧。",
    altAnswers: ["我们今天去外面吃晚饭吧。"],
    expectedPinyin: "Jīntiān wǒmen qù wàimiàn chī wǎnfàn ba.",
    explanation: "Câu liên động + trợ từ rủ rê 吧 cuối câu."
  },
  {
    id: "h2-q1-l45-r11",
    type: "rearrange",
    lesson: "Bài 4+5",
    source: "Quiz Viết 1 · Bài 4+5",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["觉得", "我", "有点儿大", "这件衣服"],
    expectedAnswer: "我觉得这件衣服有点儿大。",
    expectedPinyin: "Wǒ juéde zhè jiàn yīfu yǒudiǎnr dà.",
    explanation: "有点儿 + Tính từ (大): biểu thị mức độ hơi không vừa ý."
  },
  {
    id: "h2-q1-l45-r12",
    type: "rearrange",
    lesson: "Bài 4+5",
    source: "Quiz Viết 1 · Bài 4+5",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["我", "听和说", "觉得", "还可以"],
    expectedAnswer: "我觉得听和说还可以。",
    altAnswers: ["听和说我觉得还可以。"],
    expectedPinyin: "Wǒ juéde tīng hé shuō hái kěyǐ.",
    explanation: "还可以 nghĩa là tạm được, cũng khá ổn."
  },
  {
    id: "h2-q1-l45-r13",
    type: "rearrange",
    lesson: "Bài 4+5",
    source: "Quiz Viết 1 · Bài 4+5",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["昨天的", "在想", "她", "考试"],
    expectedAnswer: "她在想昨天的考试。",
    expectedPinyin: "Tā zài xiǎng zuótiān de kǎoshì.",
    explanation: "Động từ 在想 (đang nghĩ về) + 昨天的考试。"
  },

  // II. Đặt câu hỏi gạch chân Lesson 4+5 (6 câu)
  {
    id: "h2-q1-l45-u1",
    type: "underline_question",
    lesson: "Bài 4+5",
    source: "Quiz Viết 1 · Bài 4+5",
    prompt: "我是二十岁的时候开始写书的。",
    underlinePart: "二十岁的时候",
    pinyin: "Wǒ shì èrshí suì de shíhou kāishǐ xiě shū de.",
    expectedAnswer: "你是什么时候开始写书的？",
    expectedPinyin: "Nǐ shì shénme shíhou kāishǐ xiě shū de?",
    explanation: "Hỏi thời điểm bắt đầu viết sách trong cấu trúc 是...的 → dùng 什么时候。"
  },
  {
    id: "h2-q1-l45-u2",
    type: "underline_question",
    lesson: "Bài 4+5",
    source: "Quiz Viết 1 · Bài 4+5",
    prompt: "我每星期六都开车去学汉语。",
    underlinePart: "每星期六",
    pinyin: "Wǒ měi xīngqīliù dōu kāichē qù xué Hànyǔ.",
    expectedAnswer: "你什么时候都开车去学汉语？",
    altAnswers: ["你每星期几开车去学汉语？"],
    expectedPinyin: "Nǐ shénme shíhou dōu kāichē qù xué Hànyǔ?",
    explanation: "Hỏi thứ trong tuần / thời gian lặp lại."
  },
  {
    id: "h2-q1-l45-u3",
    type: "underline_question",
    lesson: "Bài 4+5",
    source: "Quiz Viết 1 · Bài 4+5",
    prompt: "我觉得那件衣服还不错。",
    underlinePart: "还不错",
    pinyin: "Wǒ juéde nà jiàn yīfu hái búcuò.",
    expectedAnswer: "你觉得那件衣服怎么样？",
    expectedPinyin: "Nǐ juéde nà jiàn yīfu zěnmeyàng?",
    explanation: "Hỏi nhận xét đánh giá (还不错) → dùng 怎么样。"
  },
  {
    id: "h2-q1-l45-u4",
    type: "underline_question",
    lesson: "Bài 4+5",
    source: "Quiz Viết 1 · Bài 4+5",
    prompt: "我准备了我儿子爱吃的鱼。",
    underlinePart: "鱼",
    pinyin: "Wǒ zhǔnbèi le wǒ érzi ài chī de yú.",
    expectedAnswer: "你准备了什么？",
    altAnswers: ["你准备了你儿子爱吃的什么？"],
    expectedPinyin: "Nǐ zhǔnbèi le shénme?",
    explanation: "Hỏi món ăn đã chuẩn bị → thay 鱼 bằng 什么。"
  },
  {
    id: "h2-q1-l45-u5",
    type: "underline_question",
    lesson: "Bài 4+5",
    source: "Quiz Viết 1 · Bài 4+5",
    prompt: "他们明天要考试。",
    underlinePart: "明天",
    pinyin: "Tāmen míngtiān yào kǎoshì.",
    expectedAnswer: "他们什么时候要考试？",
    expectedPinyin: "Tāmen shénme shíhou yào kǎoshì?",
    explanation: "Hỏi ngày thi (明天) → dùng 什么时候。"
  },
  {
    id: "h2-q1-l45-u6",
    type: "underline_question",
    lesson: "Bài 4+5",
    source: "Quiz Viết 1 · Bài 4+5",
    prompt: "这件衣服有点儿大。",
    underlinePart: "有点儿大",
    pinyin: "Zhè jiàn yīfu yǒudiǎnr dà.",
    expectedAnswer: "这件衣服怎么样？",
    expectedPinyin: "Zhè jiàn yīfu zěnmeyàng?",
    explanation: "Hỏi tình trạng chiếc áo (有点儿大) → dùng 怎么样。"
  },

  // ==========================================
  // QUIZ VIẾT 1: BÀI 6
  // ==========================================
  {
    id: "h2-q1-l6-r1",
    type: "rearrange",
    lesson: "Bài 6",
    source: "Quiz Viết 1 · Bài 6",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["北京", "来", "什么时候", "今天", "你们"],
    expectedAnswer: "你们今天什么时候来北京？",
    altAnswers: ["今天你们什么时候来北京？"],
    expectedPinyin: "Nǐmen jīntiān shénme shíhou lái Běijīng?",
    explanation: "S + 今天 + 什么时候 + 来 + 北京？"
  },
  {
    id: "h2-q1-l6-r2",
    type: "rearrange",
    lesson: "Bài 6",
    source: "Quiz Viết 1 · Bài 6",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["不太", "羊肉", "昨天的", "好吃"],
    expectedAnswer: "昨天的羊肉不太好吃。",
    expectedPinyin: "Zuótiān de yángròu bú tài hǎochī.",
    explanation: "不太 + Tính từ (好吃): không ngon lắm."
  },
  {
    id: "h2-q1-l6-r3",
    type: "rearrange",
    lesson: "Bài 6",
    source: "Quiz Viết 1 · Bài 6",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["苹果", "这个星期", "都吃", "每天"],
    expectedAnswer: "这个星期每天都吃苹果。",
    altAnswers: ["每天这个星期都吃苹果。"],
    expectedPinyin: "Zhège xīngqī měitiān dōu chī píngguǒ.",
    explanation: "Thời gian lớn (这个星期) đứng trước thời gian nhỏ (每天) + 都吃苹果。"
  },
  {
    id: "h2-q1-l6-u1",
    type: "underline_question",
    lesson: "Bài 6",
    source: "Quiz Viết 1 · Bài 6",
    prompt: "我昨天上午看见王老师。",
    underlinePart: "昨天上午",
    pinyin: "Wǒ zuótiān shàngwǔ kànjiàn Wáng lǎoshī.",
    expectedAnswer: "你什么时候看见王老师？",
    expectedPinyin: "Nǐ shénme shíhou kànjiàn Wáng lǎoshī?",
    explanation: "Gạch chân thời gian (昨天上午) → dùng 什么时候。"
  },
  {
    id: "h2-q1-l6-u2",
    type: "underline_question",
    lesson: "Bài 6",
    source: "Quiz Viết 1 · Bài 6",
    prompt: "因为我这个星期天天都吃羊肉，所以不想吃了。",
    underlinePart: "因为我这个星期天天都吃羊肉",
    pinyin: "Yīnwèi wǒ zhège xīngqī tiāntiān dōu chī yángròu, suǒyǐ bù xiǎng chī le.",
    expectedAnswer: "你为什么不想吃了？",
    altAnswers: ["为什么你不想吃了？"],
    expectedPinyin: "Nǐ wèi shénme bù xiǎng chī le?",
    explanation: "Gạch chân mệnh đề nguyên nhân (因为...) → hỏi bằng 为什么。"
  },
  {
    id: "h2-q1-l6-u3",
    type: "underline_question",
    lesson: "Bài 6",
    source: "Quiz Viết 1 · Bài 6",
    prompt: "这个商店的衣服件件都非常漂亮。",
    underlinePart: "非常漂亮",
    pinyin: "Zhège shāngdiàn de yīfu jiànjiàn dōu fēicháng piàoliang.",
    expectedAnswer: "这个商店的衣服怎么样？",
    altAnswers: ["这个商店的衣服件件都怎么样？"],
    expectedPinyin: "Zhège shāngdiàn de yīfu zěnmeyàng?",
    explanation: "Hỏi nhận xét về quần áo (非常漂亮) → dùng 怎么样。"
  },

  // ==========================================
  // QUIZ VIẾT 1: CQ2 (ÔN TỔNG HỢP 1–6)
  // ==========================================
  {
    id: "h2-q1-cq2-r1",
    type: "rearrange",
    lesson: "CQ2",
    source: "Quiz Viết 1 · CQ2",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["昨天", "他们", "去跑步", "怎么没"],
    expectedAnswer: "昨天他们怎么没去跑步？",
    altAnswers: ["他们昨天怎么没去跑步？"],
    expectedPinyin: "Zuótiān tāmen zěnme méi qù pǎobù?",
    explanation: "怎么没 + V: hỏi nguyên nhân sao lại không làm gì."
  },
  {
    id: "h2-q1-cq2-r2",
    type: "rearrange",
    lesson: "CQ2",
    source: "Quiz Viết 1 · CQ2",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["游泳", "谢朋", "天天都", "这个月"],
    expectedAnswer: "这个月谢朋天天都游泳。",
    altAnswers: ["谢朋这个月天天都游泳。"],
    expectedPinyin: "Zhège yuè Xiè Péng tiāntiān dōu yóuyǒng.",
    explanation: "Thời gian (这个月) + S (谢朋) + 天天都 + 游泳。"
  },
  {
    id: "h2-q1-cq2-r3",
    type: "rearrange",
    lesson: "CQ2",
    source: "Quiz Viết 1 · CQ2",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["他姐姐", "北京", "想", "去看", "王方"],
    expectedAnswer: "他姐姐想去北京看王方。",
    expectedPinyin: "Tā jiějie xiǎng qù Běijīng kàn Wáng Fāng.",
    explanation: "Câu liên động đúng nghĩa: 他姐姐想去北京看王方。(Chị gái anh ấy muốn đi Bắc Kinh thăm Vương Phương)."
  },
  {
    id: "h2-q1-cq2-u1",
    type: "underline_question",
    lesson: "CQ2",
    source: "Quiz Viết 1 · CQ2",
    prompt: "因为下雨，所以我们没去打篮球。",
    underlinePart: "因为下雨",
    pinyin: "Yīnwèi xià yǔ, suǒyǐ wǒmen méi qù dǎ lánqiú.",
    expectedAnswer: "你们为什么没去打篮球？",
    altAnswers: ["为什么你们没去打篮球？"],
    expectedPinyin: "Nǐmen wèi shénme méi qù dǎ lánqiú?",
    explanation: "Gạch chân nguyên nhân (因为下雨) → hỏi bằng 为什么。"
  },
  {
    id: "h2-q1-cq2-u2",
    type: "underline_question",
    lesson: "CQ2",
    source: "Quiz Viết 1 · CQ2",
    prompt: "张先生去游泳了。",
    underlinePart: "游泳",
    pinyin: "Zhāng xiānsheng qù yóuyǒng le.",
    expectedAnswer: "张先生去做什么了？",
    expectedPinyin: "Zhāng xiānsheng qù zuò shénme le?",
    explanation: "Thay hành động 游泳 bằng 做什么。"
  },
  {
    id: "h2-q1-cq2-u3",
    type: "underline_question",
    lesson: "CQ2",
    source: "Quiz Viết 1 · CQ2",
    prompt: "她想坐出租车去饭馆。",
    underlinePart: "坐出租车",
    pinyin: "Tā xiǎng zuò chūzūchē qù fànguǎn.",
    expectedAnswer: "她想怎么去饭馆？",
    expectedPinyin: "Tā xiǎng zěnme qù fànguǎn?",
    explanation: "Hỏi phương tiện đi lại (坐出租车) → dùng 怎么。"
  },
  // Dịch CQ2 (6 câu)
  {
    id: "h2-q1-cq2-t1",
    type: "trans_vi_zh",
    lesson: "CQ2",
    source: "Quiz Viết 1 · CQ2",
    prompt: "Bởi vì trời mưa, chúng tôi đều không đi đánh bóng rổ.",
    expectedAnswer: "因为下雨，所以我们都没去打篮球。",
    expectedPinyin: "Yīnwèi xià yǔ, suǒyǐ wǒmen dōu méi qù dǎ lánqiú."
  },
  {
    id: "h2-q1-cq2-t2",
    type: "trans_vi_zh",
    lesson: "CQ2",
    source: "Quiz Viết 1 · CQ2",
    prompt: "Nghe nói ngày mai chị gái anh ấy đến thăm anh ấy.",
    expectedAnswer: "听说他姐姐明天来看他。",
    altAnswers: ["听说他姐姐明天去看他。"],
    expectedPinyin: "Tīngshuō tā jiějie míngtiān lái kàn tā."
  },
  {
    id: "h2-q1-cq2-t3",
    type: "trans_vi_zh",
    lesson: "CQ2",
    source: "Quiz Viết 1 · CQ2",
    prompt: "Hàng ngày đều ăn mì cá, hôm nay tôi muốn ăn cơm.",
    expectedAnswer: "每天都吃鱼面条，今天我想吃米饭。",
    altAnswers: ["天天都吃鱼面条，今天我想吃米饭。"],
    expectedPinyin: "Měitiān dōu chī yú miàntiáo, jīntiān wǒ xiǎng chī mǐfàn."
  },
  {
    id: "h2-q1-cq2-t4",
    type: "trans_vi_zh",
    lesson: "CQ2",
    source: "Quiz Viết 1 · CQ2",
    prompt: "Ngày nào tôi cũng đi bơi, bây giờ tôi 65 kg.",
    expectedAnswer: "我每天都去游泳，现在我六十五公斤。",
    altAnswers: ["我天天都去游泳，现在我65公斤。"],
    expectedPinyin: "Wǒ měitiān dōu qù yóuyǒng, xiànzài wǒ liùshíwǔ gōngjīn."
  },
  {
    id: "h2-q1-cq2-t5",
    type: "trans_vi_zh",
    lesson: "CQ2",
    source: "Quiz Viết 1 · CQ2",
    prompt: "Công việc của bố tôi rất bận, vì vậy rất ít có thời gian nghỉ ngơi.",
    expectedAnswer: "我爸爸的工作很忙，所以很少有时间休息。",
    expectedPinyin: "Wǒ bàba de gōngzuò hěn máng, suǒyǐ hěn shǎo yǒu shíjiān xiūxi."
  },
  {
    id: "h2-q1-cq2-t6",
    type: "trans_vi_zh",
    lesson: "CQ2",
    source: "Quiz Viết 1 · CQ2",
    prompt: "Anh ấy muốn đi Trung Quốc bằng máy bay.",
    expectedAnswer: "他想坐飞机去中国。",
    expectedPinyin: "Tā xiǎng zuò fēijī qù Zhōngguó."
  },

  // ==========================================
  // QUIZ VIẾT 2: BÀI 7
  // ==========================================
  {
    id: "h2-q2-l7-r1",
    type: "rearrange",
    lesson: "Bài 7",
    source: "Quiz Viết 2 · Bài 7",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["离", "现在", "还有", "我的生日", "一个星期", "呢"],
    expectedAnswer: "现在离我的生日还有一个星期呢。",
    altAnswers: ["离我的生日现在还有一个星期呢。"],
    expectedPinyin: "Xiànzài lí wǒ de shēngrì hái yǒu yí gè xīngqī ne.",
    explanation: "Cấu trúc A 离 B + 还有 + thời gian + 呢。"
  },
  {
    id: "h2-q2-l7-r2",
    type: "rearrange",
    lesson: "Bài 7",
    source: "Quiz Viết 2 · Bài 7",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["不太远", "离", "我家", "学校"],
    expectedAnswer: "我家离学校不太远。",
    altAnswers: ["学校离我家不太远。"],
    expectedPinyin: "Wǒ jiā lí xuéxiào bú tài yuǎn."
  },
  {
    id: "h2-q2-l7-r3",
    type: "rearrange",
    lesson: "Bài 7",
    source: "Quiz Viết 2 · Bài 7",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["这儿", "还有", "你", "能到", "多长时间"],
    expectedAnswer: "你还有多长时间能到这儿？",
    expectedPinyin: "Nǐ hái yǒu duō cháng shíjiān néng dào zhèr?"
  },
  {
    id: "h2-q2-l7-r4",
    type: "rearrange",
    lesson: "Bài 7",
    source: "Quiz Viết 2 · Bài 7",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["喜欢", "我最", "是", "的运动", "跑步"],
    expectedAnswer: "我最喜欢的运动是跑步。",
    expectedPinyin: "Wǒ zuì xǐhuan de yùndòng shì pǎobù."
  },
  {
    id: "h2-q2-l7-r5",
    type: "rearrange",
    lesson: "Bài 7",
    source: "Quiz Viết 2 · Bài 7",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["坐", "呢", "一个多小时", "公共汽车", "要"],
    expectedAnswer: "坐公共汽车要一个多小时呢。",
    expectedPinyin: "Zuò gōnggòng qìchē yào yí gè duō xiǎoshí ne."
  },
  {
    id: "h2-q2-l7-r6",
    type: "rearrange",
    lesson: "Bài 7",
    source: "Quiz Viết 2 · Bài 7",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["我", "在去", "现在", "的路上", "机场"],
    expectedAnswer: "我现在在去机场的路上。",
    expectedPinyin: "Wǒ xiànzài zài qù jīchǎng de lù shang."
  },
  {
    id: "h2-q2-l7-r7",
    type: "rearrange",
    lesson: "Bài 7",
    source: "Quiz Viết 2 · Bài 7",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["就到", "十五分钟", "还有", "我", "了"],
    expectedAnswer: "我还有十五分钟就到了。",
    expectedPinyin: "Wǒ hái yǒu shíwǔ fēnzhōng jiù dào le."
  },
  {
    id: "h2-q2-l7-r8",
    type: "rearrange",
    lesson: "Bài 7",
    source: "Quiz Viết 2 · Bài 7",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["有", "这儿", "一个中国饭馆", "离", "不远"],
    expectedAnswer: "离这儿不远有一个中国饭馆。",
    expectedPinyin: "Lí zhèr bù yuǎn yǒu yí gè Zhōngguó fànguǎn."
  },
  // QA Bài 7 (6 câu)
  {
    id: "h2-q2-l7-qa1",
    type: "qa",
    lesson: "Bài 7",
    source: "Quiz Viết 2 · Bài 7",
    prompt: "你家离公司多远？",
    pinyin: "Nǐ jiā lí gōngsī duō yuǎn?",
    hint: "Từ cho sẵn: 走路 (đi bộ)",
    expectedAnswer: "我家离公司很近，走路十分钟就到了。",
    expectedPinyin: "Wǒ jiā lí gōngsī hěn jìn, zǒulù shí fēnzhōng jiù dào le.",
    explanation: "Gợi ý dùng từ 走路 để diễn tả khoảng cách gần/thời gian đi bộ."
  },
  {
    id: "h2-q2-l7-qa2",
    type: "qa",
    lesson: "Bài 7",
    source: "Quiz Viết 2 · Bài 7",
    prompt: "大卫怎么还不休息？",
    pinyin: "Dàwèi zěnme hái bù xiūxi?",
    hint: "Từ cho sẵn: 考试 (thi / kiểm tra)",
    expectedAnswer: "因为明天要考试，所以他还在准备呢。",
    altAnswers: ["明天有考试，他在准备考试呢。"],
    expectedPinyin: "Yīnwèi míngtiān yào kǎoshì, suǒyǐ tā hái zài zhǔnbèi ne."
  },
  {
    id: "h2-q2-l7-qa3",
    type: "qa",
    lesson: "Bài 7",
    source: "Quiz Viết 2 · Bài 7",
    prompt: "你家到学校开车要多长时间？",
    pinyin: "Nǐ jiā dào xuéxiào kāichē yào duō cháng shíjiān?",
    hint: "Từ cho sẵn: 小时 (tiếng / giờ đồng hồ)",
    expectedAnswer: "我家到学校开车要一个小时。",
    expectedPinyin: "Wǒ jiā dào xuéxiào kāichē yào yí gè xiǎoshí."
  },
  {
    id: "h2-q2-l7-qa4",
    type: "qa",
    lesson: "Bài 7",
    source: "Quiz Viết 2 · Bài 7",
    prompt: "今年你想怎么过生日？",
    pinyin: "Jīnnián nǐ xiǎng zěnme guò shēngrì?",
    hint: "Từ cho sẵn: 饭馆 (nhà hàng / quán cơm)",
    expectedAnswer: "我想和朋友去饭馆吃饭过生日。",
    altAnswers: ["今年我想去中国饭馆过生日。"],
    expectedPinyin: "Wǒ xiǎng hé péngyou qù fànguǎn chīfàn guò shēngrì."
  },
  {
    id: "h2-q2-l7-qa5",
    type: "qa",
    lesson: "Bài 7",
    source: "Quiz Viết 2 · Bài 7",
    prompt: "你还有多长时间能到机场？",
    pinyin: "Nǐ hái yǒu duō cháng shíjiān néng dào jīchǎng?",
    hint: "Từ cho sẵn: 20分钟",
    expectedAnswer: "我还有20分钟就到机场了。",
    altAnswers: ["我还有二十分钟能到机场。"],
    expectedPinyin: "Wǒ hái yǒu èrshí fēnzhōng jiù dào jīchǎng le."
  },
  {
    id: "h2-q2-l7-qa6",
    type: "qa",
    lesson: "Bài 7",
    source: "Quiz Viết 2 · Bài 7",
    prompt: "为什么你不坐公共汽车去公司？",
    pinyin: "Wèi shénme nǐ bú zuò gōnggòng qìchē qù gōngsī?",
    hint: "Từ cho sẵn: 慢 (chậm)",
    expectedAnswer: "因为坐公共汽车太慢了。",
    expectedPinyin: "Yīnwèi zuò gōnggòng qìchē tài màn le."
  },

  // ==========================================
  // QUIZ VIẾT 2: BÀI 8
  // ==========================================
  {
    id: "h2-q2-l8-r1",
    type: "rearrange",
    lesson: "Bài 8",
    source: "Quiz Viết 2 · Bài 8",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["时间", "下午", "我", "看电影", "今天", "去", "没有"],
    expectedAnswer: "今天下午我没有时间去看电影。",
    altAnswers: ["我今天下午没有时间去看电影。"],
    expectedPinyin: "Jīntiān xiàwǔ wǒ méiyǒu shíjiān qù kàn diànyǐng."
  },
  {
    id: "h2-q2-l8-r2",
    type: "rearrange",
    lesson: "Bài 8",
    source: "Quiz Viết 2 · Bài 8",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["再", "让我", "你", "告诉", "想想"],
    expectedAnswer: "让我想想再告诉你。",
    expectedPinyin: "Ràng wǒ xiǎngxiang zài gàosu nǐ."
  },
  {
    id: "h2-q2-l8-r3",
    type: "rearrange",
    lesson: "Bài 8",
    source: "Quiz Viết 2 · Bài 8",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["他们", "运动运动", "想", "早上", "出去"],
    expectedAnswer: "他们早上想出去运动运动。",
    altAnswers: ["早上他们想出去运动运动。"],
    expectedPinyin: "Tāmen zǎoshang xiǎng chūqù yùndòng yùndòng."
  },
  {
    id: "h2-q2-l8-r4",
    type: "rearrange",
    lesson: "Bài 8",
    source: "Quiz Viết 2 · Bài 8",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["什么事情", "找王方", "有", "你", "吗"],
    expectedAnswer: "你找王方有什么事情吗？",
    expectedPinyin: "Nǐ zhǎo Wáng Fāng yǒu shénme shìqing ma?"
  },
  {
    id: "h2-q2-l8-r5",
    type: "rearrange",
    lesson: "Bài 8",
    source: "Quiz Viết 2 · Bài 8",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["房间的门", "打不开", "大卫", "了"],
    expectedAnswer: "大卫打不开房间的门了。",
    altAnswers: ["房间的门大卫打不开了。"],
    expectedPinyin: "Dàwèi dǎ bu kāi fángjiān de mén le."
  },
  {
    id: "h2-q2-l8-r6",
    type: "rearrange",
    lesson: "Bài 8",
    source: "Quiz Viết 2 · Bài 8",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["看看", "你", "这几件", "怎么样", "衣服"],
    expectedAnswer: "你看看这几件衣服怎么样？",
    expectedPinyin: "Nǐ kànkan zhè jǐ jiàn yīfu zěnmeyàng?"
  },
  {
    id: "h2-q2-l8-r7",
    type: "rearrange",
    lesson: "Bài 8",
    source: "Quiz Viết 2 · Bài 8",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["有点儿", "这个商店的", "衣服", "贵"],
    expectedAnswer: "这个商店的衣服有点儿贵。",
    expectedPinyin: "Zhège shāngdiàn de yīfu yǒudiǎnr guì."
  },
  {
    id: "h2-q2-l8-r8",
    type: "rearrange",
    lesson: "Bài 8",
    source: "Quiz Viết 2 · Bài 8",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["打个电话", "让我", "给谢朋", "王老师"],
    expectedAnswer: "王老师让我给谢朋打个电话。",
    expectedPinyin: "Wáng lǎoshī ràng wǒ gěi Xiè Péng dǎ gè diànhuà."
  },
  // QA Bài 8 (4 câu)
  {
    id: "h2-q2-l8-qa1",
    type: "qa",
    lesson: "Bài 8",
    source: "Quiz Viết 2 · Bài 8",
    prompt: "她为什么不喜欢那件白的？",
    pinyin: "Tā wèi shénme bù xǐhuan nà jiàn bái de?",
    hint: "Từ cho sẵn: 有点儿长 (hơi dài)",
    expectedAnswer: "因为那件白的有点儿长。",
    expectedPinyin: "Yīnwèi nà jiàn bái de yǒudiǎnr cháng."
  },
  {
    id: "h2-q2-l8-qa2",
    type: "qa",
    lesson: "Bài 8",
    source: "Quiz Viết 2 · Bài 8",
    prompt: "你今天上午给谁打电话？",
    pinyin: "Nǐ jīntiān shàngwǔ gěi shéi dǎ diànhuà?",
    hint: "Từ cho sẵn: 打不开 (không mở được)",
    expectedAnswer: "我给爸爸打电话，因为房间的门打不开了。",
    expectedPinyin: "Wǒ gěi bàba dǎ diànhuà, yīnwèi fángjiān de mén dǎ bu kāi le."
  },
  {
    id: "h2-q2-l8-qa3",
    type: "qa",
    lesson: "Bài 8",
    source: "Quiz Viết 2 · Bài 8",
    prompt: "你现在想做什么？",
    pinyin: "Nǐ xiànzài xiǎng zuò shénme?",
    hint: "Từ cho sẵn: 时间 (thời gian)",
    expectedAnswer: "我想去运动，可是现在没有时间。",
    expectedPinyin: "Wǒ xiǎng qù yùndòng, kěshì xiànzài méiyǒu shíjiān."
  },
  {
    id: "h2-q2-l8-qa4",
    type: "qa",
    lesson: "Bài 8",
    source: "Quiz Viết 2 · Bài 8",
    prompt: "你看看这件衣服怎么样？",
    pinyin: "Nǐ kànkan zhè jiàn yīfu zěnmeyàng?",
    hint: "Từ cho sẵn: 新来的 (mới về / mới đến)",
    expectedAnswer: "这件衣服很漂亮，是新来的吗？",
    altAnswers: ["很好看，这是新来的衣服。"],
    expectedPinyin: "Zhè jiàn yīfu hěn piàoliang, shì xīn lái de ma?"
  },
  // Đặt câu hỏi gạch chân Bài 8 (4 câu)
  {
    id: "h2-q2-l8-u1",
    type: "underline_question",
    lesson: "Bài 8",
    source: "Quiz Viết 2 · Bài 8",
    prompt: "我爸爸让我给妈妈打个电话。",
    underlinePart: "妈妈",
    pinyin: "Wǒ bàba ràng wǒ gěi māma dǎ gè diànhuà.",
    expectedAnswer: "你爸爸让你给谁打个电话？",
    expectedPinyin: "Nǐ bàba ràng nǐ gěi shéi dǎ gè diànhuà?"
  },
  {
    id: "h2-q2-l8-u2",
    type: "underline_question",
    lesson: "Bài 8",
    source: "Quiz Viết 2 · Bài 8",
    prompt: "李老师的女儿坐公共汽车去看电影。",
    underlinePart: "坐公共汽车",
    pinyin: "Lǐ lǎoshī de nǚ'ér zuò gōnggòng qìchē qù kàn diànyǐng.",
    expectedAnswer: "李老师的女儿怎么去看电影？",
    expectedPinyin: "Lǐ lǎoshī de nǚ'ér zěnme qù kàn diànyǐng?"
  },
  {
    id: "h2-q2-l8-u3",
    type: "underline_question",
    lesson: "Bài 8",
    source: "Quiz Viết 2 · Bài 8",
    prompt: "我们找时间一起去看电影。",
    underlinePart: "去看电影",
    pinyin: "Wǒmen zhǎo shíjiān yìqǐ qù kàn diànyǐng.",
    expectedAnswer: "你们找时间一起去做什么？",
    expectedPinyin: "Nǐmen zhǎo shíjiān yìqǐ qù zuò shénme?"
  },
  {
    id: "h2-q2-l8-u4",
    type: "underline_question",
    lesson: "Bài 8",
    source: "Quiz Viết 2 · Bài 8",
    prompt: "这些衣服件件都非常漂亮。",
    underlinePart: "非常漂亮",
    pinyin: "Zhèxiē yīfu jiànjiàn dōu fēicháng piàoliang.",
    expectedAnswer: "这些衣服件件都怎么样？",
    altAnswers: ["这些衣服怎么样？"],
    expectedPinyin: "Zhèxiē yīfu jiànjiàn dōu zěnmeyàng?"
  },

  // ==========================================
  // QUIZ VIẾT 2: BÀI 9–10
  // ==========================================
  {
    id: "h2-q2-l910-r1",
    type: "rearrange",
    lesson: "Bài 9–10",
    source: "Quiz Viết 2 · Bài 9–10",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["非常", "从我家", "远", "到学校"],
    expectedAnswer: "从我家到学校非常远。",
    expectedPinyin: "Cóng wǒ jiā dào xuéxiào fēicháng yuǎn."
  },
  {
    id: "h2-q2-l910-r2",
    type: "rearrange",
    lesson: "Bài 9–10",
    source: "Quiz Viết 2 · Bài 9–10",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["你", "了吗", "我的", "看见", "男朋友"],
    expectedAnswer: "你看见我的男朋友了吗？",
    expectedPinyin: "Nǐ kànjiàn wǒ de nánpéngyou le ma?"
  },
  {
    id: "h2-q2-l910-r3",
    type: "rearrange",
    lesson: "Bài 9–10",
    source: "Quiz Viết 2 · Bài 9–10",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["衣服", "有点儿", "粉色的", "这件", "长"],
    expectedAnswer: "这件粉色的衣服有点儿长。",
    expectedPinyin: "Zhè jiàn fěnsè de yīfu yǒudiǎnr cháng."
  },
  {
    id: "h2-q2-l910-r4",
    type: "rearrange",
    lesson: "Bài 9–10",
    source: "Quiz Viết 2 · Bài 9–10",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["一块", "我爸爸", "我想", "新手表", "送给"],
    expectedAnswer: "我想送给我爸爸一块新手表。",
    expectedPinyin: "Wǒ xiǎng sòng gěi wǒ bàba yí kuài xīn shǒubiǎo."
  },
  {
    id: "h2-q2-l910-r5",
    type: "rearrange",
    lesson: "Bài 9–10",
    source: "Quiz Viết 2 · Bài 9–10",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["可以问", "有", "什么问题", "老师", "你", "都"],
    expectedAnswer: "你有什么问题都可以问老师。",
    altAnswers: ["有什么问题你都可以问老师。"],
    expectedPinyin: "Nǐ yǒu shénme wèntí dōu kěyǐ wèn lǎoshī."
  },
  {
    id: "h2-q2-l910-r6",
    type: "rearrange",
    lesson: "Bài 9–10",
    source: "Quiz Viết 2 · Bài 9–10",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["我", "每个星期三", "都", "上汉语课"],
    expectedAnswer: "我每个星期三都上汉语课。",
    altAnswers: ["每个星期三我都上汉语课。"],
    expectedPinyin: "Wǒ měi gè xīngqīsān dōu shàng Hànyǔ kè."
  },
  {
    id: "h2-q2-l910-r7",
    type: "rearrange",
    lesson: "Bài 9–10",
    source: "Quiz Viết 2 · Bài 9–10",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["希望", "找到", "一个好工作", "我", "能"],
    expectedAnswer: "我希望我能找到一个好工作。",
    altAnswers: ["我希望能找到一个好工作。"],
    expectedPinyin: "Wǒ xīwàng wǒ néng zhǎodào yí gè hǎo gōngzuò."
  },
  {
    id: "h2-q2-l910-r8",
    type: "rearrange",
    lesson: "Bài 9–10",
    source: "Quiz Viết 2 · Bài 9–10",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["呢", "学习", "还在学校", "她儿子"],
    expectedAnswer: "她儿子还在学校学习呢。",
    expectedPinyin: "Tā érzi hái zài xuéxiào xuéxí ne."
  },
  // QA Bài 9–10 (6 câu)
  {
    id: "h2-q2-l910-qa1",
    type: "qa",
    lesson: "Bài 9–10",
    source: "Quiz Viết 2 · Bài 9–10",
    prompt: "你看看这件衣服怎么样？",
    pinyin: "Nǐ kànkan zhè jiàn yīfu zěnmeyàng?",
    hint: "Từ cho sẵn: 便宜 (rẻ)",
    expectedAnswer: "这件衣服很漂亮，也很便宜。",
    expectedPinyin: "Zhè jiàn yīfu hěn piàoliang, yě hěn piányi."
  },
  {
    id: "h2-q2-l910-qa2",
    type: "qa",
    lesson: "Bài 9–10",
    source: "Quiz Viết 2 · Bài 9–10",
    prompt: "大卫怎么还不休息？",
    pinyin: "Dàwèi zěnme hái bù xiūxi?",
    hint: "Từ cho sẵn: 考试",
    expectedAnswer: "因为明天要考试，所以他还在学习呢。",
    expectedPinyin: "Yīnwèi míngtiān yào kǎoshì, suǒyǐ tā hái zài xuéxí ne."
  },
  {
    id: "h2-q2-l910-qa3",
    type: "qa",
    lesson: "Bài 9–10",
    source: "Quiz Viết 2 · Bài 9–10",
    prompt: "这次考试你都听懂了吗？",
    pinyin: "Zhè cì kǎoshì nǐ dōu tīngdǒng le ma?",
    hint: "Từ cho sẵn: 没做完 (chưa làm xong)",
    expectedAnswer: "我听懂了，但是我没做完。",
    expectedPinyin: "Wǒ tīngdǒng le, dànshì wǒ méi zuò wán."
  },
  {
    id: "h2-q2-l910-qa4",
    type: "qa",
    lesson: "Bài 9–10",
    source: "Quiz Viết 2 · Bài 9–10",
    prompt: "你的考试为什么没做完？",
    pinyin: "Nǐ de kǎoshì wèi shénme méi zuò wán?",
    hint: "Từ cho sẵn: 题 (câu hỏi)",
    expectedAnswer: "因为题太多了，所以我没做完。",
    expectedPinyin: "Yīnwèi tí tài duō le, suǒyǐ wǒ méi zuò wán."
  },
  {
    id: "h2-q2-l910-qa5",
    type: "qa",
    lesson: "Bài 9–10",
    source: "Quiz Viết 2 · Bài 9–10",
    prompt: "你觉得这块手表怎么样？",
    pinyin: "Nǐ juéde zhè kuài shǒubiǎo zěnmeyàng?",
    hint: "Từ cho sẵn: 贵 (đắt)",
    expectedAnswer: "我觉得这块手表很好看，但是有点儿贵。",
    expectedPinyin: "Wǒ juéde zhè kuài shǒubiǎo hěn hǎokàn, dànshì yǒudiǎnr guì."
  },
  {
    id: "h2-q2-l910-qa6",
    type: "qa",
    lesson: "Bài 9–10",
    source: "Quiz Viết 2 · Bài 9–10",
    prompt: "她什么时候开始踢足球？",
    pinyin: "Tā shénme shíhou kāishǐ tī zúqiú?",
    hint: "Từ cho sẵn: 从 (từ khi...)",
    expectedAnswer: "她从十岁开始踢足球。",
    expectedPinyin: "Tā cóng shí suì kāishǐ tī zúqiú."
  },

  // ==========================================
  // QUIZ VIẾT 2: BÀI 11
  // ==========================================
  {
    id: "h2-q2-l11-r1",
    type: "rearrange",
    lesson: "Bài 11",
    source: "Quiz Viết 2 · Bài 11",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["小", "比爸爸", "我妈妈", "十岁"],
    expectedAnswer: "我妈妈比爸爸小十岁。",
    expectedPinyin: "Wǒ māma bǐ bàba xiǎo shí suì."
  },
  {
    id: "h2-q2-l11-r2",
    type: "rearrange",
    lesson: "Bài 11",
    source: "Quiz Viết 2 · Bài 11",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["后边唱歌", "汉语老师", "的那个人", "我的", "是"],
    expectedAnswer: "后边唱歌的那个人是我的汉语老师。",
    expectedPinyin: "Hòubian chànggē de nàge rén shì wǒ de Hànyǔ lǎoshī."
  },
  {
    id: "h2-q2-l11-r3",
    type: "rearrange",
    lesson: "Bài 11",
    source: "Quiz Viết 2 · Bài 11",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["我同学", "新朋友", "是", "这个", "介绍的"],
    expectedAnswer: "这个新朋友是我同学介绍的。",
    expectedPinyin: "Zhège xīn péngyou shì wǒ tóngxué jièshào de."
  },
  {
    id: "h2-q2-l11-r4",
    type: "rearrange",
    lesson: "Bài 11",
    source: "Quiz Viết 2 · Bài 11",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["的手机", "这是", "给我", "送", "女儿"],
    expectedAnswer: "这是女儿送给我的手机。",
    expectedPinyin: "Zhè shì nǚ'ér sòng gěi wǒ de shǒujī."
  },
  {
    id: "h2-q2-l11-r5",
    type: "rearrange",
    lesson: "Bài 11",
    source: "Quiz Viết 2 · Bài 11",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["我", "公共汽车", "快", "没有自行车", "觉得"],
    expectedAnswer: "我觉得公共汽车没有自行车快。",
    expectedPinyin: "Wǒ juéde gōnggòng qìchē méiyǒu zìxíngchē kuài."
  },
  {
    id: "h2-q2-l11-r6",
    type: "rearrange",
    lesson: "Bài 11",
    source: "Quiz Viết 2 · Bài 11",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["怎么", "李老师", "这两天", "没看见"],
    expectedAnswer: "这两天怎么没看见李老师？",
    altAnswers: ["怎么这两天没看见李老师？"],
    expectedPinyin: "Zhè liǎng tiān zěnme méi kànjiàn Lǐ lǎoshī?"
  },
  {
    id: "h2-q2-l11-r7",
    type: "rearrange",
    lesson: "Bài 11",
    source: "Quiz Viết 2 · Bài 11",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["热", "比昨天", "一点儿", "今天"],
    expectedAnswer: "今天比昨天热一点儿。",
    expectedPinyin: "Jīntiān bǐ zuótiān rè yìdiǎnr."
  },
  {
    id: "h2-q2-l11-r8",
    type: "rearrange",
    lesson: "Bài 11",
    source: "Quiz Viết 2 · Bài 11",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["电影", "都", "去", "看", "一起", "喜欢", "和朋友们", "我"],
    expectedAnswer: "我和朋友们都喜欢一起去看电影。",
    expectedPinyin: "Wǒ hé péngyoumen dōu xǐhuan yìqǐ qù kàn diànyǐng."
  },
  {
    id: "h2-q2-l11-r9",
    type: "rearrange",
    lesson: "Bài 11",
    source: "Quiz Viết 2 · Bài 11",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["看", "左边", "我丈夫", "电视的", "是", "这个人"],
    expectedAnswer: "左边看电视的这个人是我丈夫。",
    expectedPinyin: "Zuǒbian kàn diànshì de zhège rén shì wǒ zhàngfu."
  },
  {
    id: "h2-q2-l11-r10",
    type: "rearrange",
    lesson: "Bài 11",
    source: "Quiz Viết 2 · Bài 11",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["我和哥哥", "咖啡", "一起", "去喝", "今天晚上"],
    expectedAnswer: "今天晚上我和哥哥一起去喝咖啡。",
    expectedPinyin: "Jīntiān wǎnshang wǒ hé gēge yìqǐ qù hē kāfēi."
  },
  {
    id: "h2-q2-l11-r11",
    type: "rearrange",
    lesson: "Bài 11",
    source: "Quiz Viết 2 · Bài 11",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["男孩子", "大三岁", "比左边的那个", "右边那个"],
    expectedAnswer: "右边那个男孩子比左边的那个大三岁。",
    expectedPinyin: "Yòubian nàge nán háizi bǐ zuǒbian de nàge dà sān suì."
  },
  {
    id: "h2-q2-l11-r12",
    type: "rearrange",
    lesson: "Bài 11",
    source: "Quiz Viết 2 · Bài 11",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["多吃", "对身体", "水果", "很好"],
    expectedAnswer: "多吃水果对身体很好。",
    expectedPinyin: "Duō chī shuǐguǒ duì shēntǐ hěn hǎo."
  },
  // Đặt câu hỏi gạch chân Bài 11 (2 câu)
  {
    id: "h2-q2-l11-u1",
    type: "underline_question",
    lesson: "Bài 11",
    source: "Quiz Viết 2 · Bài 11",
    prompt: "她从下个星期开始去工作。",
    underlinePart: "下个星期",
    pinyin: "Tā cóng xià gè xīngqī kāishǐ qù gōngzuò.",
    expectedAnswer: "她从什么时候开始去工作？",
    expectedPinyin: "Tā cóng shénme shíhou kāishǐ qù gōngzuò?"
  },
  {
    id: "h2-q2-l11-u2",
    type: "underline_question",
    lesson: "Bài 11",
    source: "Quiz Viết 2 · Bài 11",
    prompt: "我的女朋友每天都坐出租车去学校。",
    underlinePart: "坐出租车",
    pinyin: "Wǒ de nǚpéngyou měitiān dōu zuò chūzūchē qù xuéxiào.",
    expectedAnswer: "你的女朋友每天都怎么去学校？",
    expectedPinyin: "Nǐ de nǚpéngyou měitiān dōu zěnme qù xuéxiào?"
  },

  // ==========================================
  // QUIZ VIẾT 2: BÀI 12
  // ==========================================
  {
    id: "h2-q2-l12-r1",
    type: "rearrange",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["我", "穿得", "一点儿", "漂亮", "想"],
    expectedAnswer: "我想穿得漂亮一点儿。",
    expectedPinyin: "Wǒ xiǎng chuān de piàoliang yìdiǎnr."
  },
  {
    id: "h2-q2-l12-r2",
    type: "rearrange",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["这件衣服", "那件", "没有", "漂亮"],
    expectedAnswer: "这件衣服没有那件漂亮。",
    altAnswers: ["那件衣服没有这件漂亮。"],
    expectedPinyin: "Zhè jiàn yīfu méiyǒu nà jiàn piàoliang."
  },
  {
    id: "h2-q2-l12-r3",
    type: "rearrange",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["一个小时", "早起", "比我", "他"],
    expectedAnswer: "他比我早起一个小时。",
    expectedPinyin: "Tā bǐ wǒ zǎoqǐ yí gè xiǎoshí."
  },
  {
    id: "h2-q2-l12-r4",
    type: "rearrange",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["是", "那个人", "左边", "打电话的", "我妻子"],
    expectedAnswer: "左边打电话的那个人是我妻子。",
    expectedPinyin: "Zuǒbian dǎ diànhuà de nàge rén shì wǒ qīzi."
  },
  {
    id: "h2-q2-l12-r5",
    type: "rearrange",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["旅游", "我", "一起去", "和妻子", "北京", "下个星期"],
    expectedAnswer: "下个星期我和妻子一起去北京旅游。",
    altAnswers: ["我和妻子下个星期一起去北京旅游。"],
    expectedPinyin: "Xià gè xīngqī wǒ hé qīzi yìqǐ qù Běijīng lǚyóu."
  },
  {
    id: "h2-q2-l12-r6",
    type: "rearrange",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["你", "这么慢", "跑得", "怎么", "今天"],
    expectedAnswer: "你今天怎么跑得这么慢？",
    altAnswers: ["今天你怎么跑得这么慢？"],
    expectedPinyin: "Nǐ jīntiān zěnme pǎo de zhème màn?"
  },
  {
    id: "h2-q2-l12-r7",
    type: "rearrange",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["很慢", "开", "开", "车", "爸爸", "得"],
    expectedAnswer: "爸爸开车开得很慢。",
    expectedPinyin: "Bàba kāichē kāi de hěn màn.",
    explanation: "Bổ ngữ trạng thái với tân ngữ: V + O + V + 得 + Adj (开车开得很慢)。"
  },
  {
    id: "h2-q2-l12-r8",
    type: "rearrange",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
    scrambledWords: ["吃得", "多", "我哥哥", "比我"],
    expectedAnswer: "我哥哥比我吃得多。",
    expectedPinyin: "Wǒ gēge bǐ wǒ chī de duō."
  },
  // QA Bài 12 (6 câu)
  {
    id: "h2-q2-l12-qa1",
    type: "qa",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "你踢足球踢得比你哥哥好吗？",
    pinyin: "Nǐ tī zúqiú tī de bǐ nǐ gēge hǎo ma?",
    hint: "Từ cho sẵn: 没有",
    expectedAnswer: "我踢足球踢得没有我哥哥好。",
    expectedPinyin: "Wǒ tī zúqiú tī de méiyǒu wǒ gēge hǎo."
  },
  {
    id: "h2-q2-l12-qa2",
    type: "qa",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "你知道明天天气怎么样吗？",
    pinyin: "Nǐ zhīdào míngtiān tiānqì zěnmeyàng ma?",
    hint: "Từ cho sẵn: 零下 (dưới 0 độ)",
    expectedAnswer: "明天很冷，有零下十度吧。",
    altAnswers: ["明天天气很冷，零下五度。"],
    expectedPinyin: "Míngtiān hěn lěng, yǒu língxià shí dù ba."
  },
  {
    id: "h2-q2-l12-qa3",
    type: "qa",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "大卫怎么还没回来呢？",
    pinyin: "Dàwèi zěnme hái méi huílái ne?",
    hint: "Từ cho sẵn: 教室 (phòng học)",
    expectedAnswer: "他还在教室学习呢。",
    expectedPinyin: "Tā hái zài jiàoshì xuéxí ne."
  },
  {
    id: "h2-q2-l12-qa4",
    type: "qa",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "他做饭做得怎么样？",
    pinyin: "Tā zuòfàn zuò de zěnmeyàng?",
    hint: "Từ cho sẵn: 比妻子 (hơn vợ)",
    expectedAnswer: "他做饭做得比妻子好吃。",
    altAnswers: ["他做饭做得比妻子好。"],
    expectedPinyin: "Tā zuòfàn zuò de bǐ qīzi hǎochī."
  },
  {
    id: "h2-q2-l12-qa5",
    type: "qa",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "你从几岁开始学跳舞？",
    pinyin: "Nǐ cóng jǐ suì kāishǐ xué tiàowǔ?",
    hint: "Từ cho sẵn: 第一次 (lần đầu tiên)",
    expectedAnswer: "我从十岁开始学跳舞，那是第一次。",
    altAnswers: ["我第一次学跳舞是从八岁开始的。"],
    expectedPinyin: "Wǒ cóng shí suì kāishǐ xué tiàowǔ, nà shì dì yī cì."
  },
  {
    id: "h2-q2-l12-qa6",
    type: "qa",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "他希望能住得怎么样？",
    pinyin: "Tā xīwàng néng zhù de zěnmeyàng?",
    hint: "Từ cho sẵn: 近 (gần)",
    expectedAnswer: "他希望能住得离公司近一点儿。",
    expectedPinyin: "Tā xīwàng néng zhù de lí gōngsī jìn yìdiǎnr."
  },
  // Đặt câu hỏi gạch chân Bài 12 (2 câu)
  {
    id: "h2-q2-l12-u1",
    type: "underline_question",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "他说汉语说得很好。",
    underlinePart: "很好",
    pinyin: "Tā shuō Hànyǔ shuō de hěn hǎo.",
    expectedAnswer: "他说汉语说得怎么样？",
    expectedPinyin: "Tā shuō Hànyǔ shuō de zěnmeyàng?"
  },
  {
    id: "h2-q2-l12-u2",
    type: "underline_question",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "我游泳游得比我姐姐好。",
    underlinePart: "比我姐姐好",
    pinyin: "Wǒ yóuyǒng yóu de bǐ wǒ jiějie hǎo.",
    hint: "Lưu ý đề gốc in nhầm chữ '拥有' thành '游泳' (我游泳游得比我姐姐好)。",
    expectedAnswer: "你游泳游得怎么样？",
    expectedPinyin: "Nǐ yóuyǒng yóu de zěnmeyàng?"
  },
  // III. Dịch sang tiếng Trung (Quiz Viết 2 - Bài 12: 12 câu)
  {
    id: "h2-q2-l12-t1",
    type: "trans_vi_zh",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "Bác sĩ nói, tập thể dục nhiều tốt cho sức khỏe.",
    expectedAnswer: "医生说，多运动对身体好。",
    expectedPinyin: "Yīshēng shuō, duō yùndòng duì shēntǐ hǎo."
  },
  {
    id: "h2-q2-l12-t2",
    type: "trans_vi_zh",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "Công ty muốn cho anh ấy sang năm đi Trung Quốc làm việc.",
    expectedAnswer: "公司想让他明年去中国工作。",
    expectedPinyin: "Gōngsī xiǎng ràng tā míngnián qù Zhōngguó gōngzuò."
  },
  {
    id: "h2-q2-l12-t3",
    type: "trans_vi_zh",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "Người hát kia có thể là bạn học mới đến.",
    expectedAnswer: "唱歌的那个人可能是新来的同学。",
    expectedPinyin: "Chànggē de nàge rén kěnéng shì xīn lái de tóngxué."
  },
  {
    id: "h2-q2-l12-t4",
    type: "trans_vi_zh",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "Bố ngủ rồi, chúng ta đừng xem ti vi nữa.",
    expectedAnswer: "爸爸睡觉了，我们别看电视了。",
    expectedPinyin: "Bàba shuìjiào le, wǒmen bié kàn diànshì le."
  },
  {
    id: "h2-q2-l12-t5",
    type: "trans_vi_zh",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "Quyển sách này là tôi viết, hy vọng có thể giúp đỡ cho bạn.",
    expectedAnswer: "这本书是我写的，希望能帮助你。",
    expectedPinyin: "Zhè běn shū shì wǒ xiě de, xīwàng néng bāngzhù nǐ."
  },
  {
    id: "h2-q2-l12-t6",
    type: "trans_vi_zh",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "Bác sĩ nói với tôi sau khi uống thuốc 2 tiếng đừng uống trà.",
    expectedAnswer: "医生告诉我吃药两个小时后别喝茶。",
    expectedPinyin: "Yīshēng gàosu wǒ chī yào liǎng gè xiǎoshí hòu bié hē chá."
  },
  {
    id: "h2-q2-l12-t7",
    type: "trans_vi_zh",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "Có việc gì bạn có thể gọi vào điện thoại di động của tôi.",
    expectedAnswer: "有什么事情你可以打我的手机。",
    altAnswers: ["有什么事你可以给我打电话。"],
    expectedPinyin: "Yǒu shénme shìqing nǐ kěyǐ dǎ wǒ de shǒujī."
  },
  {
    id: "h2-q2-l12-t8",
    type: "trans_vi_zh",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "Bài ngày mai tôi đều chuẩn bị xong rồi, có thể ngủ rồi.",
    expectedAnswer: "明天的课我都准备好了，可以睡觉了。",
    altAnswers: ["明天的课我都准备完了，可以睡觉了。"],
    expectedPinyin: "Míngtiān de kè wǒ dōu zhǔnbèi hǎo le, kěyǐ shuìjiào le."
  },
  {
    id: "h2-q2-l12-t9",
    type: "trans_vi_zh",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "Chị gái đang chơi máy tính, không có thời gian giúp tôi.",
    expectedAnswer: "姐姐正在玩儿电脑，没有时间帮我。",
    expectedPinyin: "Jiějie zhèngzài wánr diànnǎo, méiyǒu shíjiān bāng wǒ."
  },
  {
    id: "h2-q2-l12-t10",
    type: "trans_vi_zh",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "Mẹ ở bên ngoài, mẹ đang giặt quần áo cho tôi.",
    expectedAnswer: "妈妈在外面，她正在给我洗衣服呢。",
    altAnswers: ["妈妈在外面给我洗衣服呢。"],
    expectedPinyin: "Māma zài wàimiàn, tā zhèngzài gěi wǒ xǐ yīfu ne."
  },
  {
    id: "h2-q2-l12-t11",
    type: "trans_vi_zh",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "Đừng chơi máy tính nữa, xem máy tính thời gian dài không tốt cho mắt.",
    expectedAnswer: "别玩儿电脑了，看电脑时间长对眼睛不好。",
    expectedPinyin: "Bié wánr diànnǎo le, kàn diànnǎo shíjiān cháng duì yǎnjing bù hǎo."
  },
  {
    id: "h2-q2-l12-t12",
    type: "trans_vi_zh",
    lesson: "Bài 12",
    source: "Quiz Viết 2 · Bài 12",
    prompt: "Đừng đọc báo nữa, bác sĩ bảo bạn cần phải nghỉ ngơi nhiều.",
    expectedAnswer: "别看报纸了，医生让你多休息。",
    expectedPinyin: "Bié kàn bàozhǐ le, yīshēng ràng nǐ duō xiūxi."
  }
];
