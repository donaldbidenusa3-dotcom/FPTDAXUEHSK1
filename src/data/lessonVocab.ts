export type HskLevel = "hsk1" | "hsk2";

export interface LessonWord {
  id: string;
  hanzi: string;
  pinyin: string;
  speakForm?: string;
  meaning: string;
  isExtra?: boolean;
  isProperNoun?: boolean;
  isSplitChar?: boolean;
}

export interface VocabLesson {
  id: string;
  lessonNumber: number;
  titleHanzi: string;
  titleVi: string;
  words: LessonWord[];
}

export const LESSON_VOCAB_LIST: VocabLesson[] = [
  {
    id: "bai-1",
    lessonNumber: 1,
    titleHanzi: "你好！",
    titleVi: "Chào anh!",
    words: [
      { id: "b1-1", hanzi: "你", pinyin: "nǐ", meaning: "(đt.) (số ít) anh, chị, bạn..." },
      { id: "b1-2", hanzi: "好", pinyin: "hǎo", meaning: "(tt.) khỏe, tốt" },
      { id: "b1-3", hanzi: "您", pinyin: "nín", meaning: "(đt.) (lịch sự) ông, bà, ngài...", isExtra: true },
      { id: "b1-4", hanzi: "你们", pinyin: "nǐmen", meaning: "(đt.) (số nhiều) các anh, các chị, các bạn..." },
      { id: "b1-5", hanzi: "对不起", pinyin: "duìbuqǐ", meaning: "(đgt.) xin lỗi" },
      { id: "b1-6", hanzi: "没关系", pinyin: "méi guānxi", meaning: "không sao đâu, không có vấn đề gì đâu" }
    ]
  },
  {
    id: "bai-2",
    lessonNumber: 2,
    titleHanzi: "谢谢你！",
    titleVi: "Cảm ơn anh!",
    words: [
      { id: "b2-1", hanzi: "谢谢", pinyin: "xièxie", meaning: "(đgt.) cảm ơn" },
      { id: "b2-2", hanzi: "不", pinyin: "bù", meaning: "(phó.) không cần, không, đừng" },
      { id: "b2-3", hanzi: "不客气", pinyin: "bú kèqi", meaning: "đừng khách sáo" },
      { id: "b2-4", hanzi: "再见", pinyin: "zàijiàn", meaning: "(đgt.) tạm biệt" }
    ]
  },
  {
    id: "bai-3",
    lessonNumber: 3,
    titleHanzi: "你叫什么名字？",
    titleVi: "Cô tên gì?",
    words: [
      { id: "b3-1", hanzi: "叫", pinyin: "jiào", meaning: "(đgt.) tên (là)" },
      { id: "b3-2", hanzi: "什么", pinyin: "shénme", meaning: "(đt.) gì, cái gì" },
      { id: "b3-3", hanzi: "名字", pinyin: "míngzi", meaning: "(dt.) tên" },
      { id: "b3-4", hanzi: "我", pinyin: "wǒ", meaning: "(đt.) tôi, ta, mình..." },
      { id: "b3-5", hanzi: "是", pinyin: "shì", meaning: "(đgt.) là" },
      { id: "b3-6", hanzi: "老师", pinyin: "lǎoshī", meaning: "(dt.) thầy cô giáo" },
      { id: "b3-7", hanzi: "吗", pinyin: "ma", meaning: "(trợ.) được dùng ở cuối câu hỏi" },
      { id: "b3-8", hanzi: "学生", pinyin: "xuésheng", meaning: "(dt.) học sinh" },
      { id: "b3-9", hanzi: "人", pinyin: "rén", meaning: "(dt.) người" },
      { id: "b3-10", hanzi: "李月", pinyin: "Lǐ Yuè", meaning: "Lý Nguyệt", isProperNoun: true },
      { id: "b3-11", hanzi: "中国", pinyin: "Zhōngguó", meaning: "Trung Quốc", isProperNoun: true },
      { id: "b3-12", hanzi: "美国", pinyin: "Měiguó", meaning: "nước Mỹ", isProperNoun: true }
    ]
  },
  {
    id: "bai-4",
    lessonNumber: 4,
    titleHanzi: "她是我的汉语老师。",
    titleVi: "Cô ấy là cô giáo dạy tôi tiếng Trung Quốc.",
    words: [
      { id: "b4-1", hanzi: "她", pinyin: "tā", meaning: "(đt.) cô ấy, bà ấy..." },
      { id: "b4-2", hanzi: "谁", pinyin: "shéi", meaning: "(đt.) ai" },
      { id: "b4-3", hanzi: "的", pinyin: "de", meaning: "(trợ.) được dùng sau định ngữ" },
      { id: "b4-4", hanzi: "汉语", pinyin: "Hànyǔ", meaning: "(dt.) tiếng Trung Quốc" },
      { id: "b4-5", hanzi: "哪", pinyin: "nǎ", meaning: "(đt.) nào" },
      { id: "b4-6", hanzi: "国", pinyin: "guó", meaning: "(dt.) quốc gia, đất nước" },
      { id: "b4-7", hanzi: "呢", pinyin: "ne", meaning: "(trợ.) được dùng ở cuối câu hỏi" },
      { id: "b4-8", hanzi: "他", pinyin: "tā", meaning: "(đt.) anh ấy, ông ấy..." },
      { id: "b4-9", hanzi: "同学", pinyin: "tóngxué", meaning: "(dt.) bạn cùng lớp" },
      { id: "b4-10", hanzi: "朋友", pinyin: "péngyou", meaning: "(dt.) bạn" }
    ]
  },
  {
    id: "bai-5",
    lessonNumber: 5,
    titleHanzi: "她女儿今年二十岁。",
    titleVi: "Con gái của cô ấy năm nay 20 tuổi.",
    words: [
      { id: "b5-1", hanzi: "家", pinyin: "jiā", meaning: "(dt.) nhà" },
      { id: "b5-2", hanzi: "有", pinyin: "yǒu", meaning: "(đgt.) có" },
      { id: "b5-3", hanzi: "口", pinyin: "kǒu", meaning: "(lượng.) lượng từ, dùng cho người", isExtra: true },
      { id: "b5-4", hanzi: "女儿", pinyin: "nǚ'ér", meaning: "(dt.) con gái" },
      { id: "b5-5", hanzi: "几", pinyin: "jǐ", meaning: "(đt.) mấy" },
      { id: "b5-6", hanzi: "岁", pinyin: "suì", meaning: "(lượng.) tuổi" },
      { id: "b5-7", hanzi: "了", pinyin: "le", meaning: "(trợ.) chỉ sự thay đổi hoặc tình huống mới" },
      { id: "b5-8", hanzi: "今年", pinyin: "jīnnián", meaning: "(dt.) năm nay" },
      { id: "b5-9", hanzi: "多", pinyin: "duō", meaning: "(phó.) chỉ mức độ" },
      { id: "b5-10", hanzi: "大", pinyin: "dà", meaning: "(tt.) lớn" }
    ]
  },
  {
    id: "bai-6",
    lessonNumber: 6,
    titleHanzi: "我会说汉语。",
    titleVi: "Tôi biết nói tiếng Trung Quốc.",
    words: [
      { id: "b6-1", hanzi: "会", pinyin: "huì", meaning: "(đtnn.) biết" },
      { id: "b6-2", hanzi: "说", pinyin: "shuō", meaning: "(đgt.) nói" },
      { id: "b6-3", hanzi: "妈妈", pinyin: "māma", meaning: "(dt.) mẹ" },
      { id: "b6-4", hanzi: "菜", pinyin: "cài", meaning: "(dt.) món ăn, thức ăn" },
      { id: "b6-5", hanzi: "很", pinyin: "hěn", meaning: "(phó.) rất" },
      { id: "b6-6", hanzi: "好吃", pinyin: "hǎochī", meaning: "(tt.) ngon", isExtra: true },
      { id: "b6-7", hanzi: "做", pinyin: "zuò", meaning: "(đgt.) làm, nấu" },
      { id: "b6-8", hanzi: "写", pinyin: "xiě", meaning: "(đgt.) viết" },
      { id: "b6-9", hanzi: "汉字", pinyin: "Hànzì", meaning: "(dt.) chữ Hán" },
      { id: "b6-10", hanzi: "字", pinyin: "zì", meaning: "(dt.) chữ" },
      { id: "b6-11", hanzi: "怎么", pinyin: "zěnme", meaning: "(đt.) (tính chất, cách thức...) như thế nào" },
      { id: "b6-12", hanzi: "读", pinyin: "dú", meaning: "(đgt.) đọc" }
    ]
  },
  {
    id: "bai-7",
    lessonNumber: 7,
    titleHanzi: "今天几号？",
    titleVi: "Hôm nay là ngày mấy?",
    words: [
      { id: "b7-1", hanzi: "请", pinyin: "qǐng", meaning: "(đgt.) (lịch sự) mời, xin" },
      { id: "b7-2", hanzi: "问", pinyin: "wèn", meaning: "(đgt.) hỏi", isExtra: true },
      { id: "b7-3", hanzi: "今天", pinyin: "jīntiān", meaning: "(dt.) hôm nay" },
      { id: "b7-4", hanzi: "号", pinyin: "hào", meaning: "(dt.) ngày" },
      { id: "b7-5", hanzi: "月", pinyin: "yuè", meaning: "(dt.) tháng" },
      { id: "b7-6", hanzi: "星期", pinyin: "xīngqī", meaning: "(dt.) tuần, thứ" },
      { id: "b7-7", hanzi: "昨天", pinyin: "zuótiān", meaning: "(dt.) hôm qua" },
      { id: "b7-8", hanzi: "明天", pinyin: "míngtiān", meaning: "(dt.) ngày mai" },
      { id: "b7-9", hanzi: "去", pinyin: "qù", meaning: "(đgt.) đi, đi đến" },
      { id: "b7-10", hanzi: "学校", pinyin: "xuéxiào", meaning: "(dt.) trường" },
      { id: "b7-11", hanzi: "看", pinyin: "kàn", meaning: "(đgt.) nhìn, xem" },
      { id: "b7-12", hanzi: "书", pinyin: "shū", meaning: "(dt.) sách" }
    ]
  },
  {
    id: "bai-8",
    lessonNumber: 8,
    titleHanzi: "我想喝茶。",
    titleVi: "Tôi muốn uống trà.",
    words: [
      { id: "b8-1", hanzi: "想", pinyin: "xiǎng", meaning: "(đtnn.) muốn" },
      { id: "b8-2", hanzi: "喝", pinyin: "hē", meaning: "(đgt.) uống" },
      { id: "b8-3", hanzi: "茶", pinyin: "chá", meaning: "(dt.) trà" },
      { id: "b8-4", hanzi: "吃", pinyin: "chī", meaning: "(đgt.) ăn" },
      { id: "b8-5", hanzi: "米饭", pinyin: "mǐfàn", meaning: "(dt.) cơm" },
      { id: "b8-6", hanzi: "下午", pinyin: "xiàwǔ", meaning: "(dt.) buổi chiều" },
      { id: "b8-7", hanzi: "商店", pinyin: "shāngdiàn", meaning: "(dt.) cửa hàng" },
      { id: "b8-8", hanzi: "买", pinyin: "mǎi", meaning: "(đgt.) mua" },
      { id: "b8-9", hanzi: "个", pinyin: "gè", meaning: "(lượng.) cái" },
      { id: "b8-10", hanzi: "杯子", pinyin: "bēizi", meaning: "(dt.) ly, tách" },
      { id: "b8-11", hanzi: "这", pinyin: "zhè", meaning: "(đt.) đây, này" },
      { id: "b8-12", hanzi: "多少", pinyin: "duōshao", meaning: "(đt.) bao nhiêu" },
      { id: "b8-13", hanzi: "钱", pinyin: "qián", meaning: "(dt.) tiền" },
      { id: "b8-14", hanzi: "块", pinyin: "kuài", meaning: "(lượng.) đồng (đơn vị tiền tệ)" },
      { id: "b8-15", hanzi: "那", pinyin: "nà", meaning: "(đt.) kia, đó" }
    ]
  },
  {
    id: "bai-9",
    lessonNumber: 9,
    titleHanzi: "你儿子在哪儿工作？",
    titleVi: "Con trai anh làm việc ở đâu?",
    words: [
      { id: "b9-1", hanzi: "小", pinyin: "xiǎo", meaning: "(tt.) nhỏ, bé" },
      { id: "b9-2", hanzi: "猫", pinyin: "māo", meaning: "(dt.) mèo" },
      { id: "b9-3", hanzi: "在", pinyin: "zài", meaning: "(đgt. / giới.) ở; ở, vào" },
      { id: "b9-4", hanzi: "那儿", pinyin: "nàr", meaning: "(đt.) chỗ đó" },
      { id: "b9-5", hanzi: "狗", pinyin: "gǒu", meaning: "(dt.) chó" },
      { id: "b9-6", hanzi: "椅子", pinyin: "yǐzi", meaning: "(dt.) ghế dựa" },
      { id: "b9-7", hanzi: "下面 (下)", pinyin: "xiàmiàn (xià)", speakForm: "下面", meaning: "(dt.) bên dưới, phía dưới" },
      { id: "b9-8", hanzi: "哪儿", pinyin: "nǎr", meaning: "(đt.) đâu" },
      { id: "b9-9", hanzi: "工作", pinyin: "gōngzuò", meaning: "(đgt./dt.) làm việc; công việc" },
      { id: "b9-10", hanzi: "儿子", pinyin: "érzi", meaning: "(dt.) con trai" },
      { id: "b9-11", hanzi: "医院", pinyin: "yīyuàn", meaning: "(dt.) bệnh viện" },
      { id: "b9-12", hanzi: "医生", pinyin: "yīshēng", meaning: "(dt.) bác sĩ" },
      { id: "b9-13", hanzi: "爸爸", pinyin: "bàba", meaning: "(dt.) cha, bố" }
    ]
  },
  {
    id: "bai-10",
    lessonNumber: 10,
    titleHanzi: "我能坐这儿吗？",
    titleVi: "Tôi có thể ngồi ở đây được không?",
    words: [
      { id: "b10-1", hanzi: "桌子", pinyin: "zhuōzi", meaning: "(dt.) bàn" },
      { id: "b10-2", hanzi: "上", pinyin: "shang", meaning: "(dt.) trên, phía trên" },
      { id: "b10-3", hanzi: "电脑", pinyin: "diànnǎo", meaning: "(dt.) máy vi tính" },
      { id: "b10-4", hanzi: "和", pinyin: "hé", meaning: "(liên.) và" },
      { id: "b10-5", hanzi: "本", pinyin: "běn", meaning: "(lượng.) quyển, cuốn" },
      { id: "b10-6", hanzi: "里", pinyin: "li", meaning: "(dt.) trong, bên trong" },
      { id: "b10-7", hanzi: "前面", pinyin: "qiánmiàn", meaning: "(dt.) phía trước" },
      { id: "b10-8", hanzi: "后面", pinyin: "hòumiàn", meaning: "(dt.) phía sau" },
      { id: "b10-9", hanzi: "这儿", pinyin: "zhèr", meaning: "(đt.) chỗ này, ở đây" },
      { id: "b10-10", hanzi: "没有 (没)", pinyin: "méiyǒu (méi)", speakForm: "没有", meaning: "(phó.) không có" },
      { id: "b10-11", hanzi: "能", pinyin: "néng", meaning: "(đtnn.) có thể" },
      { id: "b10-12", hanzi: "坐", pinyin: "zuò", meaning: "(đgt.) ngồi" },
      { id: "b10-13", hanzi: "王方", pinyin: "Wáng Fāng", meaning: "Vương Phương", isProperNoun: true },
      { id: "b10-14", hanzi: "谢朋", pinyin: "Xiè Péng", meaning: "Tạ Bằng", isProperNoun: true }
    ]
  },
  {
    id: "bai-11",
    lessonNumber: 11,
    titleHanzi: "现在几点？",
    titleVi: "Bây giờ là mấy giờ?",
    words: [
      { id: "b11-1", hanzi: "现在", pinyin: "xiànzài", meaning: "(dt.) bây giờ, hiện tại" },
      { id: "b11-2", hanzi: "点", pinyin: "diǎn", meaning: "(lượng.) giờ" },
      { id: "b11-3", hanzi: "分", pinyin: "fēn", meaning: "(lượng.) phút" },
      { id: "b11-4", hanzi: "中午", pinyin: "zhōngwǔ", meaning: "(dt.) buổi trưa" },
      { id: "b11-5", hanzi: "吃饭", pinyin: "chī fàn", meaning: "(đgt.) ăn cơm" },
      { id: "b11-6", hanzi: "时候", pinyin: "shíhou", meaning: "(dt.) lúc, khi" },
      { id: "b11-7", hanzi: "回", pinyin: "huí", meaning: "(đgt.) về, trở về" },
      { id: "b11-8", hanzi: "我们", pinyin: "wǒmen", meaning: "(đt.) chúng ta" },
      { id: "b11-9", hanzi: "电影", pinyin: "diànyǐng", meaning: "(dt.) phim" },
      { id: "b11-10", hanzi: "住", pinyin: "zhù", meaning: "(đgt.) ở" },
      { id: "b11-11", hanzi: "前", pinyin: "qián", meaning: "(dt.) trước" },
      { id: "b11-12", hanzi: "北京", pinyin: "Běijīng", meaning: "Bắc Kinh", isProperNoun: true }
    ]
  },
  {
    id: "bai-12",
    lessonNumber: 12,
    titleHanzi: "明天天气怎么样？",
    titleVi: "Ngày mai thời tiết thế nào?",
    words: [
      { id: "b12-1", hanzi: "天气", pinyin: "tiānqì", meaning: "(dt.) thời tiết" },
      { id: "b12-2", hanzi: "怎么样", pinyin: "zěnmeyàng", meaning: "(đt.) (tính chất, tình trạng...) như thế nào" },
      { id: "b12-3", hanzi: "太", pinyin: "tài", meaning: "(phó.) quá, lắm (cấu trúc: 太……了)" },
      { id: "b12-4", hanzi: "热", pinyin: "rè", meaning: "(tt.) nóng" },
      { id: "b12-5", hanzi: "冷", pinyin: "lěng", meaning: "(tt.) lạnh" },
      { id: "b12-6", hanzi: "下雨", pinyin: "xià yǔ", meaning: "có mưa, đổ mưa" },
      { id: "b12-7", hanzi: "小姐", pinyin: "xiǎojiě", meaning: "(dt.) cô" },
      { id: "b12-8", hanzi: "来", pinyin: "lái", meaning: "(đgt.) đến, tới" },
      { id: "b12-9", hanzi: "身体", pinyin: "shēntǐ", meaning: "(dt.) sức khỏe, cơ thể", isExtra: true },
      { id: "b12-10", hanzi: "爱", pinyin: "ài", meaning: "(đgt.) yêu, thích" },
      { id: "b12-11", hanzi: "些", pinyin: "xiē", meaning: "(lượng.) một ít, một vài" },
      { id: "b12-12", hanzi: "水果", pinyin: "shuǐguǒ", meaning: "(dt.) trái cây" },
      { id: "b12-13", hanzi: "水", pinyin: "shuǐ", meaning: "(dt.) nước" }
    ]
  },
  {
    id: "bai-13",
    lessonNumber: 13,
    titleHanzi: "他在学做中国菜呢。",
    titleVi: "Anh ấy đang học nấu món ăn Trung Quốc.",
    words: [
      { id: "b13-1", hanzi: "喂", pinyin: "wèi", meaning: "(ct.) a lô, này" },
      { id: "b13-2", hanzi: "也", pinyin: "yě", meaning: "(phó.) cũng", isExtra: true },
      { id: "b13-3", hanzi: "学习 (学)", pinyin: "xuéxí (xué)", speakForm: "学习", meaning: "(đgt.) học" },
      { id: "b13-4", hanzi: "上午", pinyin: "shàngwǔ", meaning: "(dt.) buổi sáng" },
      { id: "b13-5", hanzi: "睡觉", pinyin: "shuì jiào", meaning: "(đgt.) ngủ" },
      { id: "b13-6", hanzi: "电视", pinyin: "diànshì", meaning: "(dt.) tivi" },
      { id: "b13-7", hanzi: "喜欢", pinyin: "xǐhuan", meaning: "(đgt.) thích" },
      { id: "b13-8", hanzi: "给", pinyin: "gěi", meaning: "(giới.) cho", isExtra: true },
      { id: "b13-9", hanzi: "打电话", pinyin: "dǎ diànhuà", meaning: "gọi điện thoại" },
      { id: "b13-10", hanzi: "吧", pinyin: "ba", meaning: "(trợ.) trợ từ thương lượng, đề nghị, mệnh lệnh", isExtra: true },
      { id: "b13-11", hanzi: "大卫", pinyin: "Dàwèi", meaning: "David", isProperNoun: true }
    ]
  },
  {
    id: "bai-14",
    lessonNumber: 14,
    titleHanzi: "她买了不少衣服。",
    titleVi: "Cô ấy đã mua nhiều quần áo.",
    words: [
      { id: "b14-1", hanzi: "东西", pinyin: "dōngxi", meaning: "(dt.) đồ, đồ đạc" },
      { id: "b14-2", hanzi: "一点儿", pinyin: "yìdiǎnr", meaning: "(sl.) một ít, một chút" },
      { id: "b14-3", hanzi: "苹果", pinyin: "píngguǒ", meaning: "(dt.) táo" },
      { id: "b14-4", hanzi: "看见", pinyin: "kànjiàn", meaning: "(đgt.) nhìn thấy" },
      { id: "b14-5", hanzi: "先生", pinyin: "xiānsheng", meaning: "(dt.) ông, ngài" },
      { id: "b14-6", hanzi: "开", pinyin: "kāi", meaning: "(đgt.) lái" },
      { id: "b14-7", hanzi: "车", pinyin: "chē", meaning: "(dt.) xe" },
      { id: "b14-8", hanzi: "回来", pinyin: "huílai", meaning: "(đgt.) quay về, trở lại" },
      { id: "b14-9", hanzi: "分钟", pinyin: "fēnzhōng", meaning: "(dt.) phút" },
      { id: "b14-10", hanzi: "后", pinyin: "hòu", meaning: "(dt.) sau" },
      { id: "b14-11", hanzi: "衣服", pinyin: "yīfu", meaning: "(dt.) quần áo" },
      { id: "b14-12", hanzi: "漂亮", pinyin: "piàoliang", meaning: "(tt.) đẹp" },
      { id: "b14-13", hanzi: "啊", pinyin: "a", meaning: "(trợ.) trợ từ khẳng định hoặc biện hộ", isExtra: true },
      { id: "b14-14", hanzi: "少", pinyin: "shǎo", meaning: "(tt.) ít (不少: nhiều)" },
      { id: "b14-15", hanzi: "这些", pinyin: "zhèxiē", meaning: "(đt.) những thứ này, những điều này" },
      { id: "b14-16", hanzi: "都", pinyin: "dōu", meaning: "(phó.) đều" },
      { id: "b14-17", hanzi: "张", pinyin: "Zhāng", meaning: "Trương (họ người Trung Quốc)", isProperNoun: true }
    ]
  },
  {
    id: "bai-15",
    lessonNumber: 15,
    titleHanzi: "我是坐飞机来的。",
    titleVi: "Tôi đáp máy bay đến đây.",
    words: [
      { id: "b15-1", hanzi: "认识", pinyin: "rènshi", meaning: "(đgt.) quen, biết" },
      { id: "b15-2", hanzi: "年", pinyin: "nián", meaning: "(dt.) năm" },
      { id: "b15-3", hanzi: "大学", pinyin: "dàxué", meaning: "(dt.) trường đại học" },
      { id: "b15-4", hanzi: "饭店", pinyin: "fàndiàn", meaning: "(dt.) khách sạn, nhà hàng" },
      { id: "b15-5", hanzi: "出租车", pinyin: "chūzūchē", meaning: "(dt.) xe taxi" },
      { id: "b15-6", hanzi: "一起", pinyin: "yìqǐ", meaning: "(phó.) cùng nhau", isExtra: true },
      { id: "b15-7", hanzi: "高兴", pinyin: "gāoxìng", meaning: "(tt.) vui mừng" },
      { id: "b15-8", hanzi: "听", pinyin: "tīng", meaning: "(đgt.) nghe" },
      { id: "b15-9", hanzi: "飞机", pinyin: "fēijī", meaning: "(dt.) máy bay" }
    ]
  }
];
