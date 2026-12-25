import { Hsk2ExerciseItem } from "./hsk2Types";

// 144 câu luyện dịch Việt → Trung trích nguyên bản từ file "hsk2 dịch từ việt sang trung.pdf" (Bài 1–12)
export const HSK2_TRANSLATION_EXERCISES: Hsk2ExerciseItem[] = [
  // ================= BÀI 1 (1–5) =================
  {
    id: "h2-tr-001",
    type: "trans_vi_zh",
    lesson: "Bài 1",
    source: "Luyện dịch Việt–Trung · Câu 1",
    prompt: "Ngày mai mấy giờ bạn có thể về?",
    expectedAnswer: "你明天几点能回来？",
    altAnswers: ["明天你几点能回来？", "明天几点你能回来？"],
    expectedPinyin: "Nǐ míngtiān jǐ diǎn néng huílái?"
  },
  {
    id: "h2-tr-002",
    type: "trans_vi_zh",
    lesson: "Bài 1",
    source: "Luyện dịch Việt–Trung · Câu 2",
    prompt: "Khi nào chúng mình đi cửa hàng mua ghế?",
    expectedAnswer: "我们什么时候去商店买椅子？",
    altAnswers: ["什么时候我们去商店买椅子？"],
    expectedPinyin: "Wǒmen shénme shíhou qù shāngdiàn mǎi yǐzi?"
  },
  {
    id: "h2-tr-003",
    type: "trans_vi_zh",
    lesson: "Bài 1",
    source: "Luyện dịch Việt–Trung · Câu 3",
    prompt: "Tôi cảm thấy tháng 9 đi Bắc Kinh du lịch thì tốt nhất.",
    expectedAnswer: "我觉得九月去北京旅游最好。",
    expectedPinyin: "Wǒ juéde jiǔ yuè qù Běijīng lǚyóu zuì hǎo.",
    explanation: "Cấu trúc cảm nhận: 我觉得 + Mệnh đề. '最好' đặt sau động từ."
  },
  {
    id: "h2-tr-004",
    type: "trans_vi_zh",
    lesson: "Bài 1",
    source: "Luyện dịch Việt–Trung · Câu 4",
    prompt: "Con mèo của mình tên là Hoa Hoa, nó thích ăn cá nhất.",
    expectedAnswer: "我的猫叫花花，它最喜欢吃鱼。",
    altAnswers: ["我的小猫叫花花，它最喜欢吃鱼。"],
    expectedPinyin: "Wǒ de māo jiào Huāhuā, tā zuì xǐhuan chī yú."
  },
  {
    id: "h2-tr-005",
    type: "trans_vi_zh",
    lesson: "Bài 1",
    source: "Luyện dịch Việt–Trung · Câu 5",
    prompt: "Tôi thích đá bóng nhất, buổi chiều cùng đi đá bóng nhé.",
    expectedAnswer: "我最喜欢踢足球，下午一起去踢足球吧。",
    altAnswers: ["我最喜欢踢足球，我们下午一起去踢足球吧。", "我最喜欢踢足球，下午一起去吧。"],
    expectedPinyin: "Wǒ zuì xǐhuan tī zúqiú, xiàwǔ yìqǐ qù tī zúqiú ba."
  },

  // ================= BÀI 2 (6–18) =================
  {
    id: "h2-tr-006",
    type: "trans_vi_zh",
    lesson: "Bài 2",
    source: "Luyện dịch Việt–Trung · Câu 6",
    prompt: "Tôi thích nhất là chạy bộ.",
    expectedAnswer: "我最喜欢跑步。",
    altAnswers: ["我最喜欢的是跑步。"],
    expectedPinyin: "Wǒ zuì xǐhuan pǎobù."
  },
  {
    id: "h2-tr-007",
    type: "trans_vi_zh",
    lesson: "Bài 2",
    source: "Luyện dịch Việt–Trung · Câu 7",
    prompt: "Bạn cao bao nhiêu?",
    expectedAnswer: "你多高？",
    altAnswers: ["你有多高？"],
    expectedPinyin: "Nǐ duō gāo?",
    explanation: "Hỏi chiều cao, tuổi tác, khoảng cách... dùng 多 + Tính từ."
  },
  {
    id: "h2-tr-008",
    type: "trans_vi_zh",
    lesson: "Bài 2",
    source: "Luyện dịch Việt–Trung · Câu 8",
    prompt: "Bạn đã uống thuốc chưa?",
    expectedAnswer: "你吃药了吗？",
    altAnswers: ["你吃药了没有？"],
    expectedPinyin: "Nǐ chī yào le ma?",
    explanation: "Trong tiếng Trung, 'uống thuốc' dùng động từ 吃 (ăn), không dùng 喝."
  },
  {
    id: "h2-tr-009",
    type: "trans_vi_zh",
    lesson: "Bài 2",
    source: "Luyện dịch Việt–Trung · Câu 9",
    prompt: "Bạn đã ăn cơm chưa?",
    expectedAnswer: "你吃饭了吗？",
    altAnswers: ["你吃饭了没有？"],
    expectedPinyin: "Nǐ chīfàn le ma?"
  },
  {
    id: "h2-tr-010",
    type: "trans_vi_zh",
    lesson: "Bài 2",
    source: "Luyện dịch Việt–Trung · Câu 10",
    prompt: "Có phải cô ấy đã về nhà rồi không?",
    hint: "Dùng 是不是",
    expectedAnswer: "她是不是回家了？",
    altAnswers: ["是不是她回家了？", "她是不是已经回家了？"],
    expectedPinyin: "Tā shì bu shì huí jiā le?",
    explanation: "Câu hỏi chính phản 是不是 dùng để xác nhận suy đoán."
  },
  {
    id: "h2-tr-011",
    type: "trans_vi_zh",
    lesson: "Bài 2",
    source: "Luyện dịch Việt–Trung · Câu 11",
    prompt: "Có phải bạn rất thích đá bóng không?",
    expectedAnswer: "你是不是很喜欢踢足球？",
    altAnswers: ["是不是你很喜欢踢足球？"],
    expectedPinyin: "Nǐ shì bu shì hěn xǐhuan tī zúqiú?"
  },
  {
    id: "h2-tr-012",
    type: "trans_vi_zh",
    lesson: "Bài 2",
    source: "Luyện dịch Việt–Trung · Câu 12",
    prompt: "Tôi cao một mét tám mấy.",
    expectedAnswer: "我一米八几。",
    altAnswers: ["我有一米八几。"],
    expectedPinyin: "Wǒ yì mǐ bā jǐ."
  },
  {
    id: "h2-tr-013",
    type: "trans_vi_zh",
    lesson: "Bài 2",
    source: "Luyện dịch Việt–Trung · Câu 13",
    prompt: "Tại sao bạn lại biết nhiều như vậy?",
    expectedAnswer: "你怎么知道这么多？",
    altAnswers: ["你为什么知道这么多？"],
    expectedPinyin: "Nǐ zěnme zhīdào zhème duō?"
  },
  {
    id: "h2-tr-014",
    type: "trans_vi_zh",
    lesson: "Bài 2",
    source: "Luyện dịch Việt–Trung · Câu 14",
    prompt: "Con trai tôi hơn hai mươi tuổi rồi.",
    expectedAnswer: "我儿子二十多岁了。",
    altAnswers: ["我的儿子二十多岁了。"],
    expectedPinyin: "Wǒ érzi èrshí duō suì le."
  },
  {
    id: "h2-tr-015",
    type: "trans_vi_zh",
    lesson: "Bài 2",
    source: "Luyện dịch Việt–Trung · Câu 15",
    prompt: "Cái bàn này hơi cao, tôi không thích lắm.",
    expectedAnswer: "这个桌子有点儿高，我不太喜欢。",
    altAnswers: ["这张桌子有点儿高，我不太喜欢。"],
    expectedPinyin: "Zhège zhuōzi yǒudiǎnr gāo, wǒ bú tài xǐhuan."
  },
  {
    id: "h2-tr-016",
    type: "trans_vi_zh",
    lesson: "Bài 2",
    source: "Luyện dịch Việt–Trung · Câu 16",
    prompt: "Có phải là ngày mai bố được nghỉ không?",
    expectedAnswer: "爸爸明天是不是休息？",
    altAnswers: ["是不是明天爸爸休息？", "明天爸爸是不是休息？"],
    expectedPinyin: "Bàba míngtiān shì bu shì xiūxi?"
  },
  {
    id: "h2-tr-017",
    type: "trans_vi_zh",
    lesson: "Bài 2",
    source: "Luyện dịch Việt–Trung · Câu 17",
    prompt: "Bạn ít khi bị ốm, có phải là rất thích vận động không?",
    expectedAnswer: "你很少生病，是不是很喜欢运动？",
    altAnswers: ["你很少生病，你是不是很喜欢运动？"],
    expectedPinyin: "Nǐ hěn shǎo shēngbìng, shì bu shì hěn xǐhuan yùndòng?"
  },
  {
    id: "h2-tr-018",
    type: "trans_vi_zh",
    lesson: "Bài 2",
    source: "Luyện dịch Việt–Trung · Câu 18",
    prompt: "Mấy ngày hôm nay tôi rất bận, không có thời gian nghỉ ngơi.",
    expectedAnswer: "这几天我很忙，没有时间休息。",
    altAnswers: ["这几天我非常忙，没有时间休息。"],
    expectedPinyin: "Zhè jǐ tiān wǒ hěn máng, méiyǒu shíjiān xiūxi."
  },

  // ================= BÀI 3 (19–26) =================
  {
    id: "h2-tr-019",
    type: "trans_vi_zh",
    lesson: "Bài 3",
    source: "Luyện dịch Việt–Trung · Câu 19",
    prompt: "Cái cốc bên phải màu đỏ kia là của tôi.",
    expectedAnswer: "右边那个红色的杯子是我的。",
    altAnswers: ["右边红色那个杯子是我的。"],
    expectedPinyin: "Yòubian nàge hóngsè de bēizi shì wǒ de."
  },
  {
    id: "h2-tr-020",
    type: "trans_vi_zh",
    lesson: "Bài 3",
    source: "Luyện dịch Việt–Trung · Câu 20",
    prompt: "Bên ngoài mưa, họ đều ở trong phòng.",
    expectedAnswer: "外面下雨了，他们都在房间里。",
    altAnswers: ["外面下雨，他们都在房间里。"],
    expectedPinyin: "Wàimiàn xià yǔ le, tāmen dōu zài fángjiān lǐ."
  },
  {
    id: "h2-tr-021",
    type: "trans_vi_zh",
    lesson: "Bài 3",
    source: "Luyện dịch Việt–Trung · Câu 21",
    prompt: "Chiếc đồng hồ này đẹp quá, hơn ba nghìn tệ.",
    expectedAnswer: "这块手表真漂亮，三千多块。",
    altAnswers: ["这块手表真好看，三千多块钱。", "这块手表太漂亮了，三千多块。"],
    expectedPinyin: "Zhè kuài shǒubiǎo zhēn piàoliang, sānqiān duō kuài."
  },
  {
    id: "h2-tr-022",
    type: "trans_vi_zh",
    lesson: "Bài 3",
    source: "Luyện dịch Việt–Trung · Câu 22",
    prompt: "Màu đỏ là màu yêu thích nhất của con trai tôi.",
    expectedAnswer: "红色是我儿子最喜欢的颜色。",
    expectedPinyin: "Hóngsè shì wǒ érzi zuì xǐhuan de yánsè."
  },
  {
    id: "h2-tr-023",
    type: "trans_vi_zh",
    lesson: "Bài 3",
    source: "Luyện dịch Việt–Trung · Câu 23",
    prompt: "Tôi cảm thấy cái áo màu hồng ở bên trái rất đẹp.",
    expectedAnswer: "我觉得左边那件粉色的衣服很漂亮。",
    altAnswers: ["我觉得左边粉色的那件衣服很漂亮。", "我觉得左边那件粉色的衣服很好看。"],
    expectedPinyin: "Wǒ juéde zuǒbian nà jiàn fěnsè de yīfu hěn piàoliang."
  },
  {
    id: "h2-tr-024",
    type: "trans_vi_zh",
    lesson: "Bài 3",
    source: "Luyện dịch Việt–Trung · Câu 24",
    prompt: "Hôm nay, người đưa sữa đến rồi, người đưa báo chưa đến.",
    expectedAnswer: "今天送牛奶的来了，送报纸的还没来。",
    altAnswers: ["今天送牛奶的来了，送报纸的没来。"],
    expectedPinyin: "Jīntiān sòng niúnǎi de lái le, sòng bàozhǐ de hái méi lái.",
    explanation: "Cụm danh từ chữ 的: 送牛奶的 (người giao sữa), 送报纸的 (người giao báo)."
  },
  {
    id: "h2-tr-025",
    type: "trans_vi_zh",
    lesson: "Bài 3",
    source: "Luyện dịch Việt–Trung · Câu 25",
    prompt: "Hai ngày hôm nay làm việc mệt quá, bạn nghỉ ngơi một chút đi.",
    expectedAnswer: "这两天工作太累了，你休息一下吧。",
    expectedPinyin: "Zhè liǎng tiān gōngzuò tài lèi le, nǐ xiūxi yíxià ba."
  },
  {
    id: "h2-tr-026",
    type: "trans_vi_zh",
    lesson: "Bài 3",
    source: "Luyện dịch Việt–Trung · Câu 26",
    prompt: "Rất nhiều chữ không hiểu nghĩa là gì, nên tôi hỏi giáo viên một chút.",
    expectedAnswer: "很多字不知道是什么意思，所以我问一下老师。",
    altAnswers: ["很多字不懂是什么意思，所以我问老师一下。"],
    expectedPinyin: "Hěn duō zì bù zhīdào shì shénme yìsi, suǒyǐ wǒ wèn yíxià lǎoshī."
  },

  // ================= BÀI 4 (27–44) =================
  {
    id: "h2-tr-027",
    type: "trans_vi_zh",
    lesson: "Bài 4",
    source: "Luyện dịch Việt–Trung · Câu 27",
    prompt: "Điện thoại là ai nghe vậy?",
    expectedAnswer: "电话是谁接的？",
    expectedPinyin: "Diànhuà shì shéi jiē de?",
    explanation: "Cấu trúc 是...的 nhấn mạnh người thực hiện hành động đã xảy ra."
  },
  {
    id: "h2-tr-028",
    type: "trans_vi_zh",
    lesson: "Bài 4",
    source: "Luyện dịch Việt–Trung · Câu 28",
    prompt: "Xe đạp là ai tặng cho bạn?",
    expectedAnswer: "自行车是谁送给你的？",
    altAnswers: ["自行车是谁送你的？"],
    expectedPinyin: "Zìxíngchē shì shéi sòng gěi nǐ de?"
  },
  {
    id: "h2-tr-029",
    type: "trans_vi_zh",
    lesson: "Bài 4",
    source: "Luyện dịch Việt–Trung · Câu 29",
    prompt: "Điện thoại là ai gọi đến vậy?",
    expectedAnswer: "电话是谁打来的？",
    expectedPinyin: "Diànhuà shì shéi dǎ lái de?"
  },
  {
    id: "h2-tr-030",
    type: "trans_vi_zh",
    lesson: "Bài 4",
    source: "Luyện dịch Việt–Trung · Câu 30",
    prompt: "Quyển sách này là ai viết vậy?",
    expectedAnswer: "这本书是谁写的？",
    expectedPinyin: "Zhè běn shū shì shéi xiě de?"
  },
  {
    id: "h2-tr-031",
    type: "trans_vi_zh",
    lesson: "Bài 4",
    source: "Luyện dịch Việt–Trung · Câu 31",
    prompt: "Sức khỏe của tôi đã tốt rồi.",
    expectedAnswer: "我的身体已经好了。",
    expectedPinyin: "Wǒ de shēntǐ yǐjīng hǎo le."
  },
  {
    id: "h2-tr-032",
    type: "trans_vi_zh",
    lesson: "Bài 4",
    source: "Luyện dịch Việt–Trung · Câu 32",
    prompt: "Thầy Vương đã về nhà rồi.",
    expectedAnswer: "王老师已经回家了。",
    expectedPinyin: "Wáng lǎoshī yǐjīng huí jiā le."
  },
  {
    id: "h2-tr-033",
    type: "trans_vi_zh",
    lesson: "Bài 4",
    source: "Luyện dịch Việt–Trung · Câu 33",
    prompt: "Quyển sách này là bạn mua phải không?",
    expectedAnswer: "这本书是你买的吗？",
    altAnswers: ["这本书是不是你买的？"],
    expectedPinyin: "Zhè běn shū shì nǐ mǎi de ma?"
  },
  {
    id: "h2-tr-034",
    type: "trans_vi_zh",
    lesson: "Bài 4",
    source: "Luyện dịch Việt–Trung · Câu 34",
    prompt: "Chữ Hán này là bạn viết phải không?",
    expectedAnswer: "这个汉字是你写的吗？",
    altAnswers: ["这些汉字是你写的吗？", "这个汉字是不是你写的？"],
    expectedPinyin: "Zhège Hànzì shì nǐ xiě de ma?"
  },
  {
    id: "h2-tr-035",
    type: "trans_vi_zh",
    lesson: "Bài 4",
    source: "Luyện dịch Việt–Trung · Câu 35",
    prompt: "Món cá này là bạn nấu phải không?",
    expectedAnswer: "这道鱼是你做的吗？",
    altAnswers: ["这个鱼是你做的吗？", "这条鱼是你做的吗？"],
    expectedPinyin: "Zhè dào yú shì nǐ zuò de ma?"
  },
  {
    id: "h2-tr-036",
    type: "trans_vi_zh",
    lesson: "Bài 4",
    source: "Luyện dịch Việt–Trung · Câu 36",
    prompt: "Công việc là ai giới thiệu giúp bạn?",
    expectedAnswer: "工作是谁帮你介绍的？",
    altAnswers: ["这个工作是谁帮你介绍的？"],
    expectedPinyin: "Gōngzuò shì shéi bāng nǐ jièshào de?"
  },
  {
    id: "h2-tr-037",
    type: "trans_vi_zh",
    lesson: "Bài 4",
    source: "Luyện dịch Việt–Trung · Câu 37",
    prompt: "Bóng rổ, tôi đã đánh được ba năm rồi.",
    expectedAnswer: "篮球我已经打了三年了。",
    altAnswers: ["我已经打了三年篮球了。"],
    expectedPinyin: "Lánqiú wǒ yǐjīng dǎ le sān nián le."
  },
  {
    id: "h2-tr-038",
    type: "trans_vi_zh",
    lesson: "Bài 4",
    source: "Luyện dịch Việt–Trung · Câu 38",
    prompt: "Bóng đá, tôi đã đá được hơn mười năm rồi.",
    expectedAnswer: "足球我已经踢了十多年了。",
    altAnswers: ["我已经踢了十多年足球了。"],
    expectedPinyin: "Zúqiú wǒ yǐjīng tī le shí duō nián le."
  },
  {
    id: "h2-tr-039",
    type: "trans_vi_zh",
    lesson: "Bài 4",
    source: "Luyện dịch Việt–Trung · Câu 39",
    prompt: "Lúc tôi đến trường trời mưa rồi.",
    expectedAnswer: "我到学校的时候下雨了。",
    expectedPinyin: "Wǒ dào xuéxiào de shíhou xià yǔ le.",
    explanation: "Cấu trúc chỉ thời điểm: ... 的时候 (lúc...)."
  },
  {
    id: "h2-tr-040",
    type: "trans_vi_zh",
    lesson: "Bài 4",
    source: "Luyện dịch Việt–Trung · Câu 40",
    prompt: "Lúc tôi 5 tuổi, tôi bắt đầu học bơi.",
    expectedAnswer: "我五岁的时候开始学游泳。",
    altAnswers: ["五岁的时候，我开始学游泳。"],
    expectedPinyin: "Wǒ wǔ suì de shíhou kāishǐ xué yóuyǒng."
  },
  {
    id: "h2-tr-041",
    type: "trans_vi_zh",
    lesson: "Bài 4",
    source: "Luyện dịch Việt–Trung · Câu 41",
    prompt: "Lúc tôi ngủ, mẹ tôi đang nấu cơm.",
    expectedAnswer: "我睡觉的时候，我妈妈在做饭。",
    altAnswers: ["我睡觉的时候，妈妈正在做饭。"],
    expectedPinyin: "Wǒ shuìjiào de shíhou, wǒ māma zài zuòfàn."
  },
  {
    id: "h2-tr-042",
    type: "trans_vi_zh",
    lesson: "Bài 4",
    source: "Luyện dịch Việt–Trung · Câu 42",
    prompt: "Lúc 9h sáng hôm nay, tôi không có nhà.",
    expectedAnswer: "今天上午九点的时候，我不在家。",
    altAnswers: ["今天早上九点的时候，我不在家。"],
    expectedPinyin: "Jīntiān shàngwǔ jiǔ diǎn de shíhou, wǒ bú zài jiā."
  },
  {
    id: "h2-tr-043",
    type: "trans_vi_zh",
    lesson: "Bài 4",
    source: "Luyện dịch Việt–Trung · Câu 43",
    prompt: "Lúc 18 tuổi, tôi đến Bắc Kinh một mình.",
    expectedAnswer: "十八岁的时候，我一个人来北京。",
    altAnswers: ["十八岁的时候，我一个人去北京。"],
    expectedPinyin: "Shíbā suì de shíhou, wǒ yígè rén lái Běijīng."
  },
  {
    id: "h2-tr-044",
    type: "trans_vi_zh",
    lesson: "Bài 4",
    source: "Luyện dịch Việt–Trung · Câu 44",
    prompt: "Lúc tôi làm việc, chồng tôi lái xe đến trường.",
    expectedAnswer: "我工作的时候，我丈夫开车去学校。",
    expectedPinyin: "Wǒ gōngzuò de shíhou, wǒ zhàngfu kāichē qù xuéxiào."
  },

  // ================= BÀI 5 (45–54) =================
  {
    id: "h2-tr-045",
    type: "trans_vi_zh",
    lesson: "Bài 5",
    source: "Luyện dịch Việt–Trung · Câu 45",
    prompt: "Bạn mệt thì ở nhà nghỉ ngơi đi nhé.",
    expectedAnswer: "你累了就在家休息吧。",
    altAnswers: ["你累就在家休息吧。"],
    expectedPinyin: "Nǐ lèi le jiù zài jiā xiūxi ba."
  },
  {
    id: "h2-tr-046",
    type: "trans_vi_zh",
    lesson: "Bài 5",
    source: "Luyện dịch Việt–Trung · Câu 46",
    prompt: "Tôi chuẩn bị nấu món cá mà chồng tôi thích ăn.",
    expectedAnswer: "我准备做我丈夫喜欢吃的鱼。",
    altAnswers: ["我准备做丈夫爱吃的鱼。"],
    expectedPinyin: "Wǒ zhǔnbèi zuò wǒ zhàngfu xǐhuan chī de yú."
  },
  {
    id: "h2-tr-047",
    type: "trans_vi_zh",
    lesson: "Bài 5",
    source: "Luyện dịch Việt–Trung · Câu 47",
    prompt: "Rất nhiều chữ Hán tôi đều không biết nghĩa là gì.",
    expectedAnswer: "很多汉字我都不知道是什么意思。",
    expectedPinyin: "Hěn duō Hànzì wǒ dōu bù zhīdào shì shénme yìsi."
  },
  {
    id: "h2-tr-048",
    type: "trans_vi_zh",
    lesson: "Bài 5",
    source: "Luyện dịch Việt–Trung · Câu 48",
    prompt: "Tôi không muốn ăn cơm ở nhà, tôi muốn ăn ở ngoài.",
    expectedAnswer: "我不想在家吃饭，我想在外面吃。",
    altAnswers: ["我不想在家吃饭，我想去外面吃。"],
    expectedPinyin: "Wǒ bù xiǎng zài jiā chīfàn, wǒ xiǎng zài wàimiàn chī."
  },
  {
    id: "h2-tr-049",
    type: "trans_vi_zh",
    lesson: "Bài 5",
    source: "Luyện dịch Việt–Trung · Câu 49",
    prompt: "Cái áo này, màu sắc cũng được, chỉ là hơi to một chút.",
    expectedAnswer: "这件衣服颜色还可以，就是有点儿大。",
    altAnswers: ["这件衣服颜色不错，就是有点儿大。"],
    expectedPinyin: "Zhè jiàn yīfu yánsè hái kěyǐ, jiùshì yǒudiǎnr dà."
  },
  {
    id: "h2-tr-050",
    type: "trans_vi_zh",
    lesson: "Bài 5",
    source: "Luyện dịch Việt–Trung · Câu 50",
    prompt: "Hai ngày hôm nay hơi lạnh, tôi không đi bơi, tôi ở nhà đọc báo.",
    hint: "bơi: 游泳 (yóuyǒng)",
    expectedAnswer: "这两天有点儿冷，我不去游泳，我在家看报纸。",
    altAnswers: ["这两天有点儿冷，我不游泳，在家看报纸。"],
    expectedPinyin: "Zhè liǎng tiān yǒudiǎnr lěng, wǒ bú qù yóuyǒng, wǒ zài jiā kàn bàozhǐ."
  },
  {
    id: "h2-tr-051",
    type: "trans_vi_zh",
    lesson: "Bài 5",
    source: "Luyện dịch Việt–Trung · Câu 51",
    prompt: "Cà phê uống nhiều không tốt cho sức khỏe, bạn uống ít một chút.",
    expectedAnswer: "咖啡喝多了对身体不好，你少喝一点儿。",
    altAnswers: ["多喝咖啡对身体不好，你少喝一点儿吧。"],
    expectedPinyin: "Kāfēi hē duō le duì shēntǐ bù hǎo, nǐ shǎo hē yìdiǎnr."
  },
  {
    id: "h2-tr-052",
    type: "trans_vi_zh",
    lesson: "Bài 5",
    source: "Luyện dịch Việt–Trung · Câu 52",
    prompt: "Sau này, tôi muốn học nấu cá, bạn giúp tôi được không?",
    expectedAnswer: "以后我想学做鱼，你能帮我吗？",
    altAnswers: ["以后我想学做鱼，你帮我好吗？"],
    expectedPinyin: "Yǐhòu wǒ xiǎng xué zuò yú, nǐ néng bāng wǒ ma?"
  },
  {
    id: "h2-tr-053",
    type: "trans_vi_zh",
    lesson: "Bài 5",
    source: "Luyện dịch Việt–Trung · Câu 53",
    prompt: "Bài kiểm tra ngày hôm qua, nghe và nói rất tốt, đọc và viết cũng tạm được.",
    expectedAnswer: "昨天的考试，听和说很不错，读和写还可以。",
    altAnswers: ["昨天的考试，听和说很好，读和写还可以。"],
    expectedPinyin: "Zuótiān de kǎoshì, tīng hé shuō hěn búcuò, dú hé xiě hái kěyǐ."
  },
  {
    id: "h2-tr-054",
    type: "trans_vi_zh",
    lesson: "Bài 5",
    source: "Luyện dịch Việt–Trung · Câu 54",
    prompt: "Sau này, tôi muốn đi Trung Quốc du lịch, tôi thích ăn đồ ăn Trung Quốc nhất.",
    expectedAnswer: "以后我想去中国旅游，我最喜欢吃中国菜。",
    expectedPinyin: "Yǐhòu wǒ xiǎng qù Zhōngguó lǚyóu, wǒ zuì xǐhuan chī Zhōngguócài."
  },

  // ================= BÀI 6 (câu đầu không số + 55–69) =================
  {
    id: "h2-tr-054b",
    type: "trans_vi_zh",
    lesson: "Bài 6",
    source: "Luyện dịch Việt–Trung · Mở đầu Bài 6",
    prompt: "Tháng này, ngày nào tôi cũng bơi.",
    expectedAnswer: "这个月我天天都游泳。",
    altAnswers: ["这个月我每天都游泳。"],
    expectedPinyin: "Zhège yuè wǒ tiāntiān dōu yóuyǒng."
  },
  {
    id: "h2-tr-055",
    type: "trans_vi_zh",
    lesson: "Bài 6",
    source: "Luyện dịch Việt–Trung · Câu 55",
    prompt: "Tại sao bạn lại biết anh ấy đến rồi?",
    expectedAnswer: "你怎么知道他来了？",
    altAnswers: ["你为什么知道他来了？"],
    expectedPinyin: "Nǐ zěnme zhīdào tā lái le?"
  },
  {
    id: "h2-tr-056",
    type: "trans_vi_zh",
    lesson: "Bài 6",
    source: "Luyện dịch Việt–Trung · Câu 56",
    prompt: "Tuần này, ngày nào tôi cũng ăn mì.",
    expectedAnswer: "这个星期我天天都吃面条。",
    altAnswers: ["这个星期我每天都吃面条。"],
    expectedPinyin: "Zhège xīngqī wǒ tiāntiān dōu chī miàntiáo."
  },
  {
    id: "h2-tr-057",
    type: "trans_vi_zh",
    lesson: "Bài 6",
    source: "Luyện dịch Việt–Trung · Câu 57",
    prompt: "Tôi nhìn thấy xe đạp của anh ấy ở ngoài.",
    expectedAnswer: "我看见他的自行车在外面。",
    altAnswers: ["我在外面看见他的自行车了。"],
    expectedPinyin: "Wǒ kànjiàn tā de zìxíngchē zài wàimiàn."
  },
  {
    id: "h2-tr-058",
    type: "trans_vi_zh",
    lesson: "Bài 6",
    source: "Luyện dịch Việt–Trung · Câu 58",
    prompt: "Bác sĩ nói, sau khi thức dậy, tôi phải uống thuốc.",
    expectedAnswer: "医生说起床以后我要吃药。",
    altAnswers: ["医生说起床后我得吃药。"],
    expectedPinyin: "Yīshēng shuō qǐchuáng yǐhòu wǒ yào chī yào."
  },
  {
    id: "h2-tr-059",
    type: "trans_vi_zh",
    lesson: "Bài 6",
    source: "Luyện dịch Việt–Trung · Câu 59",
    prompt: "Bạn có biết Tiểu Vương khi nào đến trường không?",
    expectedAnswer: "你知道小王什么时候来学校吗？",
    altAnswers: ["你知道小王什么时候到学校吗？"],
    expectedPinyin: "Nǐ zhīdào Xiǎo Wáng shénme shíhou lái xuéxiào ma?"
  },
  {
    id: "h2-tr-060",
    type: "trans_vi_zh",
    lesson: "Bài 6",
    source: "Luyện dịch Việt–Trung · Câu 60",
    prompt: "Bởi vì tôi bị ốm, nên hôm qua tôi không đến trường.",
    expectedAnswer: "因为我生病了，所以昨天我没去学校。",
    altAnswers: ["因为我生病了，所以昨天没来学校。"],
    expectedPinyin: "Yīnwèi wǒ shēngbìng le, suǒyǐ zuótiān wǒ méi qù xuéxiào."
  },
  {
    id: "h2-tr-061",
    type: "trans_vi_zh",
    lesson: "Bài 6",
    source: "Luyện dịch Việt–Trung · Câu 61",
    prompt: "Nghe nói Tiểu Trương đi Bắc Kinh thăm chị của anh ấy.",
    expectedAnswer: "听说小张去北京看他姐姐了。",
    altAnswers: ["听说小张去北京看他的姐姐。"],
    expectedPinyin: "Tīngshuō Xiǎo Zhāng qù Běijīng kàn tā jiějie le."
  },
  {
    id: "h2-tr-062",
    type: "trans_vi_zh",
    lesson: "Bài 6",
    source: "Luyện dịch Việt–Trung · Câu 62",
    prompt: "Bởi vì tôi không thích ăn ở nhà, nên chúng tôi ra ngoài ăn.",
    expectedAnswer: "因为我不喜欢在家吃，所以我们去外面吃。",
    altAnswers: ["因为我不喜欢在家吃饭，所以我们去外面吃。"],
    expectedPinyin: "Yīnwèi wǒ bù xǐhuan zài jiā chī, suǒyǐ wǒmen qù wàimiàn chī."
  },
  {
    id: "h2-tr-063",
    type: "trans_vi_zh",
    lesson: "Bài 6",
    source: "Luyện dịch Việt–Trung · Câu 63",
    prompt: "Mấy ngày hôm nay tại sao không nhìn thấy Tiểu Trương?",
    expectedAnswer: "这几天怎么没看见小张？",
    altAnswers: ["这几天为什么没看见小张？"],
    expectedPinyin: "Zhè jǐ tiān zěnme méi kànjiàn Xiǎo Zhāng?"
  },
  {
    id: "h2-tr-064",
    type: "trans_vi_zh",
    lesson: "Bài 6",
    source: "Luyện dịch Việt–Trung · Câu 64",
    prompt: "Bởi vì hôm nay hơi mệt, cho nên tôi không muốn đi xem phim.",
    expectedAnswer: "因为今天有点儿累，所以我不想去看电影。",
    expectedPinyin: "Yīnwèi jīntiān yǒudiǎnr lèi, suǒyǐ wǒ bù xiǎng qù kàn diànyǐng."
  },
  {
    id: "h2-tr-065",
    type: "trans_vi_zh",
    lesson: "Bài 6",
    source: "Luyện dịch Việt–Trung · Câu 65",
    prompt: "Tôi thường xuyên vận động, bơi, đánh bóng rổ, đá bóng, đi bộ.",
    expectedAnswer: "我经常运动，游泳、打篮球、踢足球、跑步。",
    altAnswers: ["我经常运动、游泳、打篮球、踢足球、走路。"],
    expectedPinyin: "Wǒ jīngcháng yùndòng, yóuyǒng, dǎ lánqiú, tī zúqiú, pǎobù."
  },
  {
    id: "h2-tr-066",
    type: "trans_vi_zh",
    lesson: "Bài 6",
    source: "Luyện dịch Việt–Trung · Câu 66",
    prompt: "Bởi vì vận động tốt cho sức khỏe, nên ngày nào anh ấy cũng đi bộ.",
    expectedAnswer: "因为运动对身体好，所以他每天都走路。",
    altAnswers: ["因为运动对身体好，所以他天天都走路。"],
    expectedPinyin: "Yīnwèi yùndòng duì shēntǐ hǎo, suǒyǐ tā měitiān dōu zǒulù."
  },
  {
    id: "h2-tr-067",
    type: "trans_vi_zh",
    lesson: "Bài 6",
    source: "Luyện dịch Việt–Trung · Câu 67",
    prompt: "Tôi không thường xuyên vận động, cho nên hiện tại tôi 80kg rồi.",
    expectedAnswer: "我不经常运动，所以现在我80公斤了。",
    altAnswers: ["我不经常运动，所以现在八十公斤了。"],
    expectedPinyin: "Wǒ bù jīngcháng yùndòng, suǒyǐ xiànzài wǒ bāshí gōngjīn le."
  },
  {
    id: "h2-tr-068",
    type: "trans_vi_zh",
    lesson: "Bài 6",
    source: "Luyện dịch Việt–Trung · Câu 68",
    prompt: "Thịt dê của quán ăn này rất ngon, tôi thường xuyên ăn thịt dê ở đó.",
    expectedAnswer: "这个饭馆的羊肉很好吃，我经常在那儿吃羊肉。",
    expectedPinyin: "Zhège fànguǎn de yángròu hěn hǎochī, wǒ jīngcháng zài nàr chī yángròu."
  },
  {
    id: "h2-tr-069",
    type: "trans_vi_zh",
    lesson: "Bài 6",
    source: "Luyện dịch Việt–Trung · Câu 69",
    prompt: "Bởi vì hôm qua trời mưa, nên chúng tôi đều không đi đánh bóng rổ.",
    expectedAnswer: "因为昨天下雨了，所以我们都没去打篮球。",
    altAnswers: ["因为昨天下雨，所以我们都没去打篮球。"],
    expectedPinyin: "Yīnwèi zuótiān xià yǔ le, suǒyǐ wǒmen dōu méi qù dǎ lánqiú."
  },

  // ================= BÀI 7 (70–86) =================
  {
    id: "h2-tr-070",
    type: "trans_vi_zh",
    lesson: "Bài 7",
    source: "Luyện dịch Việt–Trung · Câu 70",
    prompt: "David vẫn chưa về, anh ấy vẫn đang học ở lớp.",
    expectedAnswer: "大卫还没回来，他还在教室学习呢。",
    altAnswers: ["大卫还没回来，他还在教室学习。"],
    expectedPinyin: "Dàwèi hái méi huílái, tā hái zài jiàoshì xuéxí ne."
  },
  {
    id: "h2-tr-071",
    type: "trans_vi_zh",
    lesson: "Bài 7",
    source: "Luyện dịch Việt–Trung · Câu 71",
    prompt: "Đã hơn 9 giờ tối rồi, sao nó vẫn chưa về nhỉ?",
    expectedAnswer: "已经晚上九点多了，他怎么还没回来呢？",
    altAnswers: ["晚上九点多了，他怎么还没回来呢？"],
    expectedPinyin: "Yǐjīng wǎnshang jiǔ diǎn duō le, tā zěnme hái méi huílái ne?"
  },
  {
    id: "h2-tr-072",
    type: "trans_vi_zh",
    lesson: "Bài 7",
    source: "Luyện dịch Việt–Trung · Câu 72",
    prompt: "Anh vẫn chưa khỏe, nghỉ ngơi cho tốt nhé.",
    expectedAnswer: "你身体还没好，好好休息吧。",
    altAnswers: ["你还没好，好好休息吧。"],
    expectedPinyin: "Nǐ shēntǐ hái méi hǎo, hǎohǎo xiūxi ba."
  },
  {
    id: "h2-tr-073",
    type: "trans_vi_zh",
    lesson: "Bài 7",
    source: "Luyện dịch Việt–Trung · Câu 73",
    prompt: "Ngày mai chúng ta có bài kiểm tra tiếng Hán, chuẩn bị cho tốt nhé.",
    expectedAnswer: "明天我们有汉语考试，好好准备吧。",
    expectedPinyin: "Míngtiān wǒmen yǒu Hànyǔ kǎoshì, hǎohǎo zhǔnbèi ba."
  },
  {
    id: "h2-tr-074",
    type: "trans_vi_zh",
    lesson: "Bài 7",
    source: "Luyện dịch Việt–Trung · Câu 74",
    prompt: "Đã 12 giờ hơn rồi, sao bạn vẫn chưa ăn trưa?",
    expectedAnswer: "已经十二点多了，你怎么还没吃午饭？",
    altAnswers: ["十二点多了，你怎么还没吃午饭？"],
    expectedPinyin: "Yǐjīng shí'èr diǎn duō le, nǐ zěnme hái méi chī wǔfàn?"
  },
  {
    id: "h2-tr-075",
    type: "trans_vi_zh",
    lesson: "Bài 7",
    source: "Luyện dịch Việt–Trung · Câu 75",
    prompt: "Nhà tôi cách công ty xa lắm, ngày nào tôi cũng phải đi xe buýt mất 1 tiếng.",
    expectedAnswer: "我家离公司很远，我每天坐公共汽车要一个小时。",
    altAnswers: ["我家离公司很远，每天我都要坐一个小时公共汽车。"],
    expectedPinyin: "Wǒ jiā lí gōngsī hěn yuǎn, wǒ měitiān zuò gōnggòng qìchē yào yígè xiǎoshí."
  },
  {
    id: "h2-tr-076",
    type: "trans_vi_zh",
    lesson: "Bài 7",
    source: "Luyện dịch Việt–Trung · Câu 76",
    prompt: "Nhà tôi cách cửa hàng Bắc Kinh không xa lắm, tôi thích đến đó mua đồ.",
    expectedAnswer: "我家离北京商店不太远，我喜欢去那儿买东西。",
    expectedPinyin: "Wǒ jiā lí Běijīng shāngdiàn bú tài yuǎn, wǒ xǐhuan qù nàr mǎi dōngxi."
  },
  {
    id: "h2-tr-077",
    type: "trans_vi_zh",
    lesson: "Bài 7",
    source: "Luyện dịch Việt–Trung · Câu 77",
    prompt: "Cách nhà mình không xa có một quán ăn Trung Quốc nhỏ, hôm nay chúng ta đến đó ăn nhé?",
    expectedAnswer: "离我家不远有一个小中国饭馆，今天我们去那儿吃吧？",
    altAnswers: ["离我家不远有一个中国小饭馆，今天我们去那儿吃吧。"],
    expectedPinyin: "Lí wǒ jiā bù yuǎn yǒu yígè xiǎo Zhōngguó fànguǎn, jīntiān wǒmen qù nàr chī ba?"
  },
  {
    id: "h2-tr-078",
    type: "trans_vi_zh",
    lesson: "Bài 7",
    source: "Luyện dịch Việt–Trung · Câu 78",
    prompt: "Tôi đang trên đường đến công ty, còn 20 phút nữa là tới.",
    expectedAnswer: "我在去公司的路上，还有二十分钟就到了。",
    expectedPinyin: "Wǒ zài qù gōngsī de lùshang, hái yǒu èrshí fēnzhōng jiù dào le."
  },
  {
    id: "h2-tr-079",
    type: "trans_vi_zh",
    lesson: "Bài 7",
    source: "Luyện dịch Việt–Trung · Câu 79",
    prompt: "Tôi đã xuống máy bay rồi, bao giờ thì bạn có thể đến sân bay được?",
    expectedAnswer: "我已经下飞机了，你什么时候能到机场？",
    expectedPinyin: "Wǒ yǐjīng xià fēijī le, nǐ shénme shíhou néng dào jīchǎng?"
  },
  {
    id: "h2-tr-080",
    type: "trans_vi_zh",
    lesson: "Bài 7",
    source: "Luyện dịch Việt–Trung · Câu 80",
    prompt: "Tôi ở đây 30 phút rồi mà cô ấy vẫn chưa tới.",
    expectedAnswer: "我在这儿三十分钟了，她还没到。",
    altAnswers: ["我在这儿等三十分钟了，她还没来。"],
    expectedPinyin: "Wǒ zài zhèr sānshí fēnzhōng le, tā hái méi dào."
  },
  {
    id: "h2-tr-081",
    type: "trans_vi_zh",
    lesson: "Bài 7",
    source: "Luyện dịch Việt–Trung · Câu 81",
    prompt: "Sao bạn không lái xe đi làm, lái xe sẽ nhanh hơn một chút.",
    expectedAnswer: "你怎么不开车去上班？开车快一点儿。",
    altAnswers: ["你为什么不开车去工作？开车会快一点儿。"],
    expectedPinyin: "Nǐ zěnme bù kāichē qù shàngbān? Kāichē kuài yìdiǎnr."
  },
  {
    id: "h2-tr-082",
    type: "trans_vi_zh",
    lesson: "Bài 7",
    source: "Luyện dịch Việt–Trung · Câu 82",
    prompt: "Mấy hôm nay trên đường xe đông quá, ngày nào tôi cũng về nhà lúc 7 giờ tối.",
    expectedAnswer: "这几天路上车太多了，我每天晚上七点回家。",
    expectedPinyin: "Zhè jǐ tiān lùshang chē tài duō le, wǒ měitiān wǎnshang qī diǎn huí jiā."
  },
  {
    id: "h2-tr-083",
    type: "trans_vi_zh",
    lesson: "Bài 7",
    source: "Luyện dịch Việt–Trung · Câu 83",
    prompt: "Sinh nhật bạn vào tuần sau nhỉ? Bạn muốn đón sinh nhật thế nào?",
    expectedAnswer: "你的生日在下个星期吧？你想怎么过生日？",
    altAnswers: ["下个星期是你的生日吧？你想怎么过生日？"],
    expectedPinyin: "Nǐ de shēngrì zài xià gè xīngqī ba? Nǐ xiǎng zěnme guò shēngrì?"
  },
  {
    id: "h2-tr-084",
    type: "trans_vi_zh",
    lesson: "Bài 7",
    source: "Luyện dịch Việt–Trung · Câu 84",
    prompt: "Chúng tôi đón sinh nhật vào chủ nhật tuần này vì tuần sau chồng tôi đi Bắc Kinh.",
    expectedAnswer: "我们这个星期天过生日，因为下个星期我丈夫去北京。",
    expectedPinyin: "Wǒmen zhège xīngqītiān guò shēngrì, yīnwèi xià gè xīngqī wǒ zhàngfu qù Běijīng."
  },
  {
    id: "h2-tr-085",
    type: "trans_vi_zh",
    lesson: "Bài 7",
    source: "Luyện dịch Việt–Trung · Câu 85",
    prompt: "Cách sinh nhật chồng tôi còn hơn 1 tuần nữa, tôi vẫn chưa biết tặng anh ấy cái gì.",
    expectedAnswer: "离我丈夫的生日还有一个多星期呢，我还不知道送他什么。",
    expectedPinyin: "Lí wǒ zhàngfu de shēngrì hái yǒu yígè duō xīngqī ne, wǒ hái bù zhīdào sòng tā shénme."
  },
  {
    id: "h2-tr-086",
    type: "trans_vi_zh",
    lesson: "Bài 7",
    source: "Luyện dịch Việt–Trung · Câu 86",
    prompt: "Đi mấy phút nữa là tới nhà cô ấy rồi, ở phía trước kia kìa.",
    expectedAnswer: "再走几分钟就到她家了，就在前边。",
    altAnswers: ["走几分钟就到她家了，在前边。"],
    expectedPinyin: "Zài zǒu jǐ fēnzhōng jiù dào tā jiā le, jiù zài qiánbian."
  },

  // ================= BÀI 8 (87–99) =================
  {
    id: "h2-tr-087",
    type: "trans_vi_zh",
    lesson: "Bài 8",
    source: "Luyện dịch Việt–Trung · Câu 87",
    prompt: "Chiều nay tôi bận, mai chúng ta hãy đi xem phim.",
    expectedAnswer: "今天下午我很忙，我们明天再去看电影吧。",
    altAnswers: ["今天下午我忙，明天我们再去看电影吧。"],
    expectedPinyin: "Jīntiān xiàwǔ wǒ hěn máng, wǒmen míngtiān zài qù kàn diànyǐng ba."
  },
  {
    id: "h2-tr-088",
    type: "trans_vi_zh",
    lesson: "Bài 8",
    source: "Luyện dịch Việt–Trung · Câu 88",
    prompt: "Tôi cũng không biết muốn xem phim gì, để tôi nghĩ đã rồi nói với bạn.",
    expectedAnswer: "我也不知道想看什么电影，让我想想再告诉你。",
    expectedPinyin: "Wǒ yě bù zhīdào xiǎng kàn shénme diànyǐng, ràng wǒ xiǎngxiang zài gàosu nǐ."
  },
  {
    id: "h2-tr-089",
    type: "trans_vi_zh",
    lesson: "Bài 8",
    source: "Luyện dịch Việt–Trung · Câu 89",
    prompt: "Cô ấy nói với tôi ngày mai cô ấy đi Mỹ thăm anh trai.",
    expectedAnswer: "她告诉我明天她去美国看哥哥。",
    altAnswers: ["她跟我说明天她去美国看她哥哥。"],
    expectedPinyin: "Tā gàosu wǒ míngtiān tā qù Měiguó kàn gēge."
  },
  {
    id: "h2-tr-090",
    type: "trans_vi_zh",
    lesson: "Bài 8",
    source: "Luyện dịch Việt–Trung · Câu 90",
    prompt: "Anh mệt rồi, nghỉ chút đi, để tôi lái xe cho.",
    expectedAnswer: "你累了，休息一下吧，让我开车。",
    altAnswers: ["你累了，休息一会儿吧，我来开车。"],
    expectedPinyin: "Nǐ lèi le, xiūxi yíxià ba, ràng wǒ kāichē."
  },
  {
    id: "h2-tr-091",
    type: "trans_vi_zh",
    lesson: "Bài 8",
    source: "Luyện dịch Việt–Trung · Câu 91",
    prompt: "Bên ngoài thời tiết đẹp lắm, chúng ta ra ngoài đi bộ một lát đi.",
    expectedAnswer: "外面天气很好，我们出去走走吧。",
    altAnswers: ["外面天气很好，我们出去散散步吧。"],
    expectedPinyin: "Wàimiàn tiānqì hěn hǎo, wǒmen chūqù zǒuzou ba."
  },
  {
    id: "h2-tr-092",
    type: "trans_vi_zh",
    lesson: "Bài 8",
    source: "Luyện dịch Việt–Trung · Câu 92",
    prompt: "Chờ tôi một chút, tôi gọi cho mẹ tôi một cuộc điện thoại đã.",
    expectedAnswer: "等我一下，我先给妈妈打个电话。",
    altAnswers: ["等我一下，我给我妈妈打个电话。"],
    expectedPinyin: "Děng wǒ yíxià, wǒ xiān gěi māma dǎ gè diànhuà."
  },
  {
    id: "h2-tr-093",
    type: "trans_vi_zh",
    lesson: "Bài 8",
    source: "Luyện dịch Việt–Trung · Câu 93",
    prompt: "Chờ tôi ăn cơm xong rồi đi vào viện thăm David nhé.",
    expectedAnswer: "等我吃完饭再去医院看大卫吧。",
    expectedPinyin: "Děng wǒ chī wán fàn zài qù yīyuàn kàn Dàwèi ba."
  },
  {
    id: "h2-tr-094",
    type: "trans_vi_zh",
    lesson: "Bài 8",
    source: "Luyện dịch Việt–Trung · Câu 94",
    prompt: "Tạ Bằng bảo tôi đến nhà anh ấy lấy sách tiếng Hán.",
    expectedAnswer: "谢朋让我去他家拿汉语书。",
    expectedPinyin: "Xiè Péng ràng wǒ qù tā jiā ná Hànyǔ shū."
  },
  {
    id: "h2-tr-095",
    type: "trans_vi_zh",
    lesson: "Bài 8",
    source: "Luyện dịch Việt–Trung · Câu 95",
    prompt: "Nghe nói Vương Phương đã về nước, tôi muốn tìm thời gian đến thăm cô ấy.",
    expectedAnswer: "听说王方回国了，我想找时间去看她。",
    expectedPinyin: "Tīngshuō Wáng Fāng huí guó le, wǒ xiǎng zhǎo shíjiān qù kàn tā."
  },
  {
    id: "h2-tr-096",
    type: "trans_vi_zh",
    lesson: "Bài 8",
    source: "Luyện dịch Việt–Trung · Câu 96",
    prompt: "Chiều nay bạn gọi điện cho tôi à? Tìm tôi có việc gì thế?",
    expectedAnswer: "今天下午你给我打电话了吗？找我有什么事情？",
    altAnswers: ["今天下午你给我打电话了？找我有什么事？"],
    expectedPinyin: "Jīntiān xiàwǔ nǐ gěi wǒ dǎ diànhuà le ma? Zhǎo wǒ yǒu shénme shìqing?"
  },
  {
    id: "h2-tr-097",
    type: "trans_vi_zh",
    lesson: "Bài 8",
    source: "Luyện dịch Việt–Trung · Câu 97",
    prompt: "Bố ơi, cửa phòng con không mở được, bố xem thử giúp con.",
    expectedAnswer: "爸爸，我房间的门打不开，您帮我看看。",
    altAnswers: ["爸，房间的门打不开，你帮我看看吧。"],
    expectedPinyin: "Bàba, wǒ fángjiān de mén dǎ bù kāi, nín bāng wǒ kànkan."
  },
  {
    id: "h2-tr-098",
    type: "trans_vi_zh",
    lesson: "Bài 8",
    source: "Luyện dịch Việt–Trung · Câu 98",
    prompt: "Chị xem thử cái áo màu đỏ này xem thế nào, hàng mới về đấy.",
    expectedAnswer: "您看看这件红色的衣服怎么样，是新来的。",
    altAnswers: ["你看看这件红衣服怎么样，新来的。"],
    expectedPinyin: "Nín kànkan zhè jiàn hóngsè de yīfu zěnmeyàng, shì xīn lái de."
  },
  {
    id: "h2-tr-099",
    type: "trans_vi_zh",
    lesson: "Bài 8",
    source: "Luyện dịch Việt–Trung · Câu 99",
    prompt: "Cái màu đen kia hơi dài, cho tôi xem cái màu trắng kia xem.",
    expectedAnswer: "那件黑的有点儿长，给我看看那件白的。",
    altAnswers: ["那个黑色的有点儿长，让我看看那个白色的。"],
    expectedPinyin: "Nà jiàn hēi de yǒudiǎnr cháng, gěi wǒ kànkan nà jiàn bái de."
  },

  // ================= BÀI 9 (100–113) =================
  {
    id: "h2-tr-100",
    type: "trans_vi_zh",
    lesson: "Bài 9",
    source: "Luyện dịch Việt–Trung · Câu 100",
    prompt: "Bạn học hát từ khi nào thế? Bạn hát hay quá.",
    expectedAnswer: "你从什么时候开始学唱歌的？你唱得真好听。",
    altAnswers: ["你什么时候开始学唱歌的？你唱得真好。"],
    expectedPinyin: "Nǐ cóng shénme shíhou kāishǐ xué chànggē de? Nǐ chàng de zhēn hǎotīng."
  },
  {
    id: "h2-tr-101",
    type: "trans_vi_zh",
    lesson: "Bài 9",
    source: "Luyện dịch Việt–Trung · Câu 101",
    prompt: "Anh gọi nhầm số rồi, ở đây không có ai tên là Tạ Bằng cả.",
    expectedAnswer: "你打错了，这儿没有叫谢朋的人。",
    altAnswers: ["你打错电话了，这儿没有叫谢朋的。"],
    expectedPinyin: "Nǐ dǎ cuò le, zhèr méiyǒu jiào Xiè Péng de rén."
  },
  {
    id: "h2-tr-102",
    type: "trans_vi_zh",
    lesson: "Bài 9",
    source: "Luyện dịch Việt–Trung · Câu 102",
    prompt: "Lần đầu tiên bạn đến Trung Quốc là từ khi nào?",
    expectedAnswer: "你第一次来中国是什么时候？",
    altAnswers: ["你第一次来中国是从什么时候？"],
    expectedPinyin: "Nǐ dì-yī cì lái Zhōngguó shì shénme shíhou?"
  },
  {
    id: "h2-tr-103",
    type: "trans_vi_zh",
    lesson: "Bài 9",
    source: "Luyện dịch Việt–Trung · Câu 103",
    prompt: "Tôi bắt đầu học nhảy lúc tôi 10 tuổi, đến nay đã được 6 năm rồi.",
    expectedAnswer: "我十岁的时候开始学跳舞，到现在已经六年了。",
    altAnswers: ["我从十岁开始学跳舞，到现在六年了。"],
    expectedPinyin: "Wǒ shí suì de shíhou kāishǐ xué tiàowǔ, dào xiànzài yǐjīng liù nián le."
  },
  {
    id: "h2-tr-104",
    type: "trans_vi_zh",
    lesson: "Bài 9",
    source: "Luyện dịch Việt–Trung · Câu 104",
    prompt: "Hy vọng năm nay tôi sẽ tìm được một công việc tốt.",
    expectedAnswer: "希望今年我能找到一个好工作。",
    altAnswers: ["我希望今年能找到一个好工作。"],
    expectedPinyin: "Xīwàng jīnnián wǒ néng zhǎodào yígè hǎo gōngzuò."
  },
  {
    id: "h2-tr-105",
    type: "trans_vi_zh",
    lesson: "Bài 9",
    source: "Luyện dịch Việt–Trung · Câu 105",
    prompt: "Hy vọng con gái tôi có thể theo cô học ca hát và khiêu vũ.",
    expectedAnswer: "希望我女儿能跟您学唱歌和跳舞。",
    altAnswers: ["我希望我的女儿能跟您学唱歌和跳舞。"],
    expectedPinyin: "Xīwàng wǒ nǚ'ér néng gēn nín xué chànggē hé tiàowǔ."
  },
  {
    id: "h2-tr-106",
    type: "trans_vi_zh",
    lesson: "Bài 9",
    source: "Luyện dịch Việt–Trung · Câu 106",
    prompt: "Ngày đầu tiên tôi đến đây là vào tháng 9 năm ngoái.",
    expectedAnswer: "我第一天来这儿是去年九月。",
    altAnswers: ["我来这儿的第一天是去年九月。"],
    expectedPinyin: "Wǒ dì-yī tiān lái zhèr shì qùnián jiǔ yuè."
  },
  {
    id: "h2-tr-107",
    type: "trans_vi_zh",
    lesson: "Bài 9",
    source: "Luyện dịch Việt–Trung · Câu 107",
    prompt: "Chúng tôi bắt đầu vào làm lúc 8 giờ, đến 5 giờ chiều thì về.",
    expectedAnswer: "我们八点开始上班，下午五点回家。",
    altAnswers: ["我们从八点开始上班，到下午五点下班。"],
    expectedPinyin: "Wǒmen bā diǎn kāishǐ shàngbān, xiàwǔ wǔ diǎn huí jiā."
  },
  {
    id: "h2-tr-108",
    type: "trans_vi_zh",
    lesson: "Bài 9",
    source: "Luyện dịch Việt–Trung · Câu 108",
    prompt: "Hoan nghênh anh đến công ty tôi làm việc, thứ 2 tuần sau anh bắt đầu đi làm nhé.",
    expectedAnswer: "欢迎你来我们公司工作，下星期一你开始上班吧。",
    altAnswers: ["欢迎您来我公司工作，下个星期一上班吧。"],
    expectedPinyin: "Huānyíng nǐ lái wǒmen gōngsī gōngzuò, xià xīngqīyī nǐ kāishǐ shàngbān ba."
  },
  {
    id: "h2-tr-109",
    type: "trans_vi_zh",
    lesson: "Bài 9",
    source: "Luyện dịch Việt–Trung · Câu 109",
    prompt: "Bài thi hôm qua nhiều câu hỏi quá, tôi chưa làm xong.",
    expectedAnswer: "昨天的考试题太多了，我没做完。",
    altAnswers: ["昨天的考试题太多了，我还没做完。"],
    expectedPinyin: "Zuótiān de kǎoshì tí tài duō le, wǒ méi zuò wán."
  },
  {
    id: "h2-tr-110",
    type: "trans_vi_zh",
    lesson: "Bài 9",
    source: "Luyện dịch Việt–Trung · Câu 110",
    prompt: "Cô giáo nói gì tôi không hiểu, bạn nói lại cho tôi nhé.",
    expectedAnswer: "老师说什么我没听懂，你再告诉我吧。",
    altAnswers: ["老师说什么我不懂，你再说一遍给我听。"],
    expectedPinyin: "Lǎoshī shuō shénme wǒ méi tīng dǒng, nǐ zài gàosu wǒ ba."
  },
  {
    id: "h2-tr-111",
    type: "trans_vi_zh",
    lesson: "Bài 9",
    source: "Luyện dịch Việt–Trung · Câu 111",
    prompt: "Đây là công việc đầu tiên của nó, hy vọng nó sẽ thích.",
    expectedAnswer: "这是他的第一个工作，希望他会喜欢。",
    altAnswers: ["这是他的第一份工作，希望他喜欢。"],
    expectedPinyin: "Zhè shì tā de dì-yī gè gōngzuò, xīwàng tā huì xǐhuan."
  },
  {
    id: "h2-tr-112",
    type: "trans_vi_zh",
    lesson: "Bài 9",
    source: "Luyện dịch Việt–Trung · Câu 112",
    prompt: "Bài thi tiếng Hán hôm nay tôi nghe chưa hiểu.",
    expectedAnswer: "今天的汉语考试我没听懂。",
    expectedPinyin: "Jīntiān de Hànyǔ kǎoshì wǒ méi tīng dǒng."
  },
  {
    id: "h2-tr-113",
    type: "trans_vi_zh",
    lesson: "Bài 9",
    source: "Luyện dịch Việt–Trung · Câu 113",
    prompt: "Anh có nhìn thấy cái điện thoại của tôi đâu không? Tôi không tìm được.",
    expectedAnswer: "你看见我的手机了吗？我找不到。",
    altAnswers: ["你看见我的手机在哪儿了吗？我找不到。"],
    expectedPinyin: "Nǐ kànjiàn wǒ de shǒujī le ma? Wǒ zhǎo bú dào."
  },

  // ================= BÀI 10 (114–122) =================
  {
    id: "h2-tr-114",
    type: "trans_vi_zh",
    lesson: "Bài 10",
    source: "Luyện dịch Việt–Trung · Câu 114",
    prompt: "Đừng xem phim nữa, đi ngủ đi.",
    expectedAnswer: "别看电影了，去睡觉吧。",
    altAnswers: ["不要看电影了，睡觉吧。"],
    expectedPinyin: "Bié kàn diànyǐng le, qù shuìjiào ba."
  },
  {
    id: "h2-tr-115",
    type: "trans_vi_zh",
    lesson: "Bài 10",
    source: "Luyện dịch Việt–Trung · Câu 115",
    prompt: "Trong nhà vẫn còn nhiều hoa quả, đừng mua nữa.",
    expectedAnswer: "家里还有很多水果，别买了。",
    altAnswers: ["家里还有很多水果，不要再买了。"],
    expectedPinyin: "Jiālǐ hái yǒu hěn duō shuǐguǒ, bié mǎi le."
  },
  {
    id: "h2-tr-116",
    type: "trans_vi_zh",
    lesson: "Bài 10",
    source: "Luyện dịch Việt–Trung · Câu 116",
    prompt: "2 tiếng sau khi ngủ dậy đừng uống sữa.",
    expectedAnswer: "起床两个小时以后别喝牛奶。",
    altAnswers: ["起床后两个小时别喝牛奶。"],
    expectedPinyin: "Qǐchuáng liǎng gè xiǎoshí yǐhòu bié hē niúnǎi."
  },
  {
    id: "h2-tr-117",
    type: "trans_vi_zh",
    lesson: "Bài 10",
    source: "Luyện dịch Việt–Trung · Câu 117",
    prompt: "Đừng uống trà nữa, đã 11 giờ tối rồi.",
    expectedAnswer: "别喝茶了，已经晚上十一点了。",
    expectedPinyin: "Bié hē chá le, yǐjīng wǎnshang shíyī diǎn le."
  },
  {
    id: "h2-tr-118",
    type: "trans_vi_zh",
    lesson: "Bài 10",
    source: "Luyện dịch Việt–Trung · Câu 118",
    prompt: "Bác sĩ bảo tôi uống thuốc này sau khi ăn 30 phút.",
    expectedAnswer: "医生让我吃饭三十分钟以后吃这个药。",
    altAnswers: ["医生说吃饭后三十分钟吃这个药。"],
    expectedPinyin: "Yīshēng ràng wǒ chīfàn sānshí fēnzhōng yǐhòu chī zhège yào."
  },
  {
    id: "h2-tr-119",
    type: "trans_vi_zh",
    lesson: "Bài 10",
    source: "Luyện dịch Việt–Trung · Câu 119",
    prompt: "Để tôi xem xem bạn đã mua gì nào, thịt gà, thịt bò, trứng và hoa quả nữa.",
    expectedAnswer: "我看看你买了什么，鸡肉、牛肉、鸡蛋，还有水果。",
    altAnswers: ["让我看看你买了什么，鸡肉、牛肉、鸡蛋和水果。"],
    expectedPinyin: "Wǒ kànkan nǐ mǎi le shénme, jīròu, niúròu, jīdàn, hái yǒu shuǐguǒ."
  },
  {
    id: "h2-tr-120",
    type: "trans_vi_zh",
    lesson: "Bài 10",
    source: "Luyện dịch Việt–Trung · Câu 120",
    prompt: "Đừng tìm nữa, điện thoại để ở trên bàn, sau cái máy tính kia.",
    expectedAnswer: "别找了，手机在桌子上呢，那个电脑后边。",
    altAnswers: ["别找了，手机在桌子上，电脑后边。"],
    expectedPinyin: "Bié zhǎo le, shǒujī zài zhuōzi shang ne, nàge diànnǎo hòubian."
  },
  {
    id: "h2-tr-121",
    type: "trans_vi_zh",
    lesson: "Bài 10",
    source: "Luyện dịch Việt–Trung · Câu 121",
    prompt: "Quần áo của bạn ở ngoài ấy, tôi đã giặt xong rồi.",
    expectedAnswer: "你的衣服在外面呢，我已经洗完了。",
    altAnswers: ["你的衣服在外面，我洗完了。"],
    expectedPinyin: "Nǐ de yīfu zài wàimiàn ne, wǒ yǐjīng xǐ wán le."
  },
  {
    id: "h2-tr-122",
    type: "trans_vi_zh",
    lesson: "Bài 10",
    source: "Luyện dịch Việt–Trung · Câu 122",
    prompt: "Bệnh của bác đã khỏi rồi, đừng uống thuốc nữa.",
    expectedAnswer: "您的病已经好了，别吃药了。",
    altAnswers: ["你的病好了，别吃药了。"],
    expectedPinyin: "Nín de bìng yǐjīng hǎo le, bié chī yào le."
  },

  // ================= BÀI 11 (123–131) =================
  {
    id: "h2-tr-123",
    type: "trans_vi_zh",
    lesson: "Bài 11",
    source: "Luyện dịch Việt–Trung · Câu 123",
    prompt: "Người hôm qua cùng đi hát với bạn là ai thế?",
    expectedAnswer: "昨天跟你一起去唱歌的那个人是谁？",
    altAnswers: ["昨天和你一起唱歌的人是谁？"],
    expectedPinyin: "Zuótiān gēn nǐ yìqǐ qù chànggē de nàge rén shì shéi?"
  },
  {
    id: "h2-tr-124",
    type: "trans_vi_zh",
    lesson: "Bài 11",
    source: "Luyện dịch Việt–Trung · Câu 124",
    prompt: "Tôi và Tạ Bằng hôm qua mới gặp lần đầu.",
    expectedAnswer: "我和谢朋昨天第一次见面。",
    altAnswers: ["昨天我和谢朋是第一次见面。"],
    expectedPinyin: "Wǒ hé Xiè Péng zuótiān dì-yī cì jiànmiàn."
  },
  {
    id: "h2-tr-125",
    type: "trans_vi_zh",
    lesson: "Bài 11",
    source: "Luyện dịch Việt–Trung · Câu 125",
    prompt: "Cô gái đọc báo ở bên phải kia là bạn cùng học của bạn à?",
    expectedAnswer: "右边看报纸的那个女孩是你同学吗？",
    altAnswers: ["右边看报纸的那个女孩子是你的同学吗？"],
    expectedPinyin: "Yòubian kàn bàozhǐ de nàge nǚhái shì nǐ tóngxué ma?"
  },
  {
    id: "h2-tr-126",
    type: "trans_vi_zh",
    lesson: "Bài 11",
    source: "Luyện dịch Việt–Trung · Câu 126",
    prompt: "Cái anh đang nghe điện thoại ở phía trước kia là anh trai của bạn à?",
    expectedAnswer: "前边正在接电话的那个男的是你哥哥吗？",
    altAnswers: ["前边接电话的那个人是你哥哥吗？"],
    expectedPinyin: "Qiánbian zhèngzài jiē diànhuà de nàge nán de shì nǐ gēge ma?"
  },
  {
    id: "h2-tr-127",
    type: "trans_vi_zh",
    lesson: "Bài 11",
    source: "Luyện dịch Việt–Trung · Câu 127",
    prompt: "Anh tôi lớn hơn tôi 5 tuổi, đang làm việc ở bệnh viện.",
    expectedAnswer: "我哥哥比我大五岁，现在在医院工作。",
    altAnswers: ["我哥哥比我大五岁，他在医院工作。"],
    expectedPinyin: "Wǒ gēge bǐ wǒ dà wǔ suì, xiànzài zài yīyuàn gōngzuò."
  },
  {
    id: "h2-tr-128",
    type: "trans_vi_zh",
    lesson: "Bài 11",
    source: "Luyện dịch Việt–Trung · Câu 128",
    prompt: "Dưa hôm nay rẻ hơn hôm qua 5 đồng đấy, chị mua đi.",
    expectedAnswer: "今天的西瓜比昨天便宜五块，你买吧。",
    altAnswers: ["今天的西瓜比昨天便宜五块钱，您买吧。"],
    expectedPinyin: "Jīntiān de xīguā bǐ zuótiān piányi wǔ kuài, nǐ mǎi ba."
  },
  {
    id: "h2-tr-129",
    type: "trans_vi_zh",
    lesson: "Bài 11",
    source: "Luyện dịch Việt–Trung · Câu 129",
    prompt: "Táo này ngon quá, cũng to hơn táo hôm qua một chút.",
    expectedAnswer: "这个苹果真好吃，也比昨天的大一点儿。",
    altAnswers: ["这个苹果真好吃，也比昨天的苹果大一点儿。"],
    expectedPinyin: "Zhège píngguǒ zhēn hǎochī, yě bǐ zuótiān de dà yìdiǎnr."
  },
  {
    id: "h2-tr-130",
    type: "trans_vi_zh",
    lesson: "Bài 11",
    source: "Luyện dịch Việt–Trung · Câu 130",
    prompt: "Có lẽ bạn không biết người đang nói chuyện ở phía trước đâu nhỉ?",
    expectedAnswer: "你可能不认识前边说话的那个人吧？",
    altAnswers: ["你可能不认识前面正在说话的人吧？"],
    expectedPinyin: "Nǐ kěnéng bú rènshi qiánbian shuōhuà de nàge rén ba?"
  },
  {
    id: "h2-tr-131",
    type: "trans_vi_zh",
    lesson: "Bài 11",
    source: "Luyện dịch Việt–Trung · Câu 131",
    prompt: "Tiếng Hán của tôi không tốt bằng anh tôi.",
    expectedAnswer: "我的汉语没有我哥哥好。",
    expectedPinyin: "Wǒ de Hànyǔ méiyǒu wǒ gēge hǎo.",
    explanation: "So sánh kém dùng cấu trúc: A 没有 B + Tính từ."
  },

  // ================= BÀI 12 (132–143) =================
  {
    id: "h2-tr-132",
    type: "trans_vi_zh",
    lesson: "Bài 12",
    source: "Luyện dịch Việt–Trung · Câu 132",
    prompt: "Bạn dậy sớm hơn tôi 1 tiếng, tôi 7 giờ sáng thức giấc.",
    expectedAnswer: "你比我早起一个小时，我早上七点起床。",
    altAnswers: ["你起床比我早一个小时，我早上七点起床。"],
    expectedPinyin: "Nǐ bǐ wǒ zǎoqǐ yígè xiǎoshí, wǒ zǎoshang qī diǎn qǐchuáng."
  },
  {
    id: "h2-tr-133",
    type: "trans_vi_zh",
    lesson: "Bài 12",
    source: "Luyện dịch Việt–Trung · Câu 133",
    prompt: "Ngày nào tôi cũng ngủ sớm lắm, 9 giờ tối tôi đã đi ngủ rồi.",
    expectedAnswer: "我每天都睡得很早，晚上九点就睡觉了。",
    altAnswers: ["我天天睡得很早，晚上九点就睡觉了。"],
    expectedPinyin: "Wǒ měitiān dōu shuì de hěn zǎo, wǎnshang jiǔ diǎn jiù shuìjiào le."
  },
  {
    id: "h2-tr-134",
    type: "trans_vi_zh",
    lesson: "Bài 12",
    source: "Luyện dịch Việt–Trung · Câu 134",
    prompt: "Ăn thêm chút cơm nữa đi, bạn ăn ít quá.",
    expectedAnswer: "再多吃一点儿饭吧，你吃得太少了。",
    altAnswers: ["多吃一点儿米饭吧，你吃得太少了。"],
    expectedPinyin: "Zài duō chī yìdiǎnr fàn ba, nǐ chī de tài shǎo le."
  },
  {
    id: "h2-tr-135",
    type: "trans_vi_zh",
    lesson: "Bài 12",
    source: "Luyện dịch Việt–Trung · Câu 135",
    prompt: "Cô ấy nấu đồ Trung Quốc rất ngon, tôi đã ăn rất nhiều.",
    expectedAnswer: "她做中国菜做得很好吃，我吃了很多。",
    altAnswers: ["她中国菜做得很好吃，我吃了很多。"],
    expectedPinyin: "Tā zuò Zhōngguócài zuò de hěn hǎochī, wǒ chī le hěn duō.",
    explanation: "Bổ ngữ trạng thái: V + O + V + 得 + Adj."
  },
  {
    id: "h2-tr-136",
    type: "trans_vi_zh",
    lesson: "Bài 12",
    source: "Luyện dịch Việt–Trung · Câu 136",
    prompt: "Hôm nay có tuyết rơi, phải âm 10 độ ấy nhỉ?",
    hint: "Dùng 有……吧",
    expectedAnswer: "今天下雪了，有零下十度吧？",
    altAnswers: ["今天下雪，有零下十度吧？"],
    expectedPinyin: "Jīntiān xià xuě le, yǒu língxià shí dù ba?"
  },
  {
    id: "h2-tr-137",
    type: "trans_vi_zh",
    lesson: "Bài 12",
    source: "Luyện dịch Việt–Trung · Câu 137",
    prompt: "Nóng thật đấy, tôi mặc nhiều áo quá.",
    expectedAnswer: "真热啊，我穿得太多了。",
    altAnswers: ["真热，我衣服穿得太多了。"],
    expectedPinyin: "Zhēn rè a, wǒ chuān de tài duō le."
  },
  {
    id: "h2-tr-138",
    type: "trans_vi_zh",
    lesson: "Bài 12",
    source: "Luyện dịch Việt–Trung · Câu 138",
    prompt: "Bạn vào phòng tôi ngồi một lát nhé, bên ngoài lạnh lắm.",
    expectedAnswer: "你进我房间坐一会儿吧，外面很冷。",
    altAnswers: ["你进房间坐一会儿吧，外面太冷了。"],
    expectedPinyin: "Nǐ jìn wǒ fángjiān zuò yíhuìr ba, wàimiàn hěn lěng."
  },
  {
    id: "h2-tr-139",
    type: "trans_vi_zh",
    lesson: "Bài 12",
    source: "Luyện dịch Việt–Trung · Câu 139",
    prompt: "Hôm nay lạnh hơn hôm qua 5 độ, tôi phải mặc thêm đồ.",
    expectedAnswer: "今天比昨天冷五度，我要多穿点儿衣服。",
    altAnswers: ["今天比昨天冷五度，我得多穿衣服。"],
    expectedPinyin: "Jīntiān bǐ zuótiān lěng wǔ dù, wǒ yào duō chuān diǎnr yīfu."
  },
  {
    id: "h2-tr-140",
    type: "trans_vi_zh",
    lesson: "Bài 12",
    source: "Luyện dịch Việt–Trung · Câu 140",
    prompt: "Phòng em tôi đang ở cách công ty hơi xa.",
    expectedAnswer: "我弟弟住的房间离公司有点儿远。",
    altAnswers: ["我弟弟的房间离公司有点儿远。"],
    expectedPinyin: "Wǒ dìdi zhù de fángjiān lí gōngsī yǒudiǎnr yuǎn."
  },
  {
    id: "h2-tr-141",
    type: "trans_vi_zh",
    lesson: "Bài 12",
    source: "Luyện dịch Việt–Trung · Câu 141",
    prompt: "Tôi muốn tìm một căn phòng ở gần công ty một chút.",
    expectedAnswer: "我想找一个离公司近一点儿的房间。",
    expectedPinyin: "Wǒ xiǎng zhǎo yígè lí gōngsī jìn yìdiǎnr de fángjiān."
  },
  {
    id: "h2-tr-142",
    type: "trans_vi_zh",
    lesson: "Bài 12",
    source: "Luyện dịch Việt–Trung · Câu 142",
    prompt: "Ở xa mệt lắm, đi làm phải lái xe 1 tiếng đồng hồ.",
    expectedAnswer: "住得太远很累，上班要开车一个小时。",
    altAnswers: ["住得远很累，去上班要开一个小时车。"],
    expectedPinyin: "Zhù de tài yuǎn hěn lèi, shàngbān yào kāichē yígè xiǎoshí."
  },
  {
    id: "h2-tr-143",
    type: "trans_vi_zh",
    lesson: "Bài 12",
    source: "Luyện dịch Việt–Trung · Câu 143",
    prompt: "Có lẽ sắp mưa rồi. Chúng ta vào trong đi.",
    expectedAnswer: "可能要下雨了，我们进去吧。",
    altAnswers: ["可能快要下雨了，我们进房间吧。"],
    expectedPinyin: "Kěnéng yào xià yǔ le, wǒmen jìnqù ba."
  }
];
