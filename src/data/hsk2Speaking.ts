export interface Hsk2SpeakingPrompt {
  id: string;
  number: number;
  title: string;
  topic: string;
  imageSrc: string;
  slideKeywords?: string[];
  suggestedVocab: string[];
}

// 22 đề tranh duy nhất trích từ ôn tập tranh CHN123..pdf (đã loại bỏ 6 trang trùng lặp 20–25)
// Lưu ý: KHÔNG tạo câu trả lời mẫu để người học tự luyện phản xạ nói
export const HSK2_SPEAKING_PROMPTS: Hsk2SpeakingPrompt[] = [
  {
    id: "h2-sp-1",
    number: 1,
    title: "Cậu bé đá bóng trên sân cỏ",
    topic: "Thể thao · Bài 1",
    imageSrc: "/assets/speaking_hsk2/slide-01.jpg",
    suggestedVocab: ["踢足球", "运动", "最喜欢", "下午", "一起", "快乐"]
  },
  {
    id: "h2-sp-2",
    number: 2,
    title: "Cô gái chọn váy đỏ ở cửa hàng",
    topic: "Mua sắm · Bài 5 & 8",
    imageSrc: "/assets/speaking_hsk2/slide-02.jpg",
    slideKeywords: ["买新衣服", "有点儿贵", "有点儿长"],
    suggestedVocab: ["买", "新", "衣服", "红色", "件", "有点儿", "贵", "长", "便宜"]
  },
  {
    id: "h2-sp-3",
    number: 3,
    title: "Chàng trai tặng quà sinh nhật cô gái",
    topic: "Sinh nhật · Bài 3 & 4",
    imageSrc: "/assets/speaking_hsk2/slide-03.jpg",
    slideKeywords: ["女朋友的生日", "送一块手表", "吃羊肉 / 面条"],
    suggestedVocab: ["生日", "快乐", "送", "手表", "一块", "男朋友", "女朋友", "羊肉", "面条"]
  },
  {
    id: "h2-sp-4",
    number: 4,
    title: "Cặp đôi nắm tay du lịch Vạn Lý Trường Thành",
    topic: "Du lịch · Bài 1",
    imageSrc: "/assets/speaking_hsk2/slide-04.jpg",
    suggestedVocab: ["旅游", "北京", "九月", "天气", "一起", "觉得", "最好", "高兴"]
  },
  {
    id: "h2-sp-5",
    number: 5,
    title: "Nhân viên văn phòng bận nghe điện thoại giữa đống hồ sơ",
    topic: "Công việc · Bài 2 & 8",
    imageSrc: "/assets/speaking_hsk2/slide-05.jpg",
    suggestedVocab: ["工作", "忙", "接电话", "时间", "休息", "身体", "累", "公司"]
  },
  {
    id: "h2-sp-6",
    number: 6,
    title: "Hai phòng ngủ — phòng đôi & phòng màu hồng",
    topic: "Nhà ở · Bài 3",
    imageSrc: "/assets/speaking_hsk2/slide-06.jpg",
    slideKeywords: ["我和妻子的房间", "非常漂亮", "粉色的"],
    suggestedVocab: ["房间", "妻子", "丈夫", "旁边", "左边", "右边", "粉色", "颜色", "非常", "漂亮"]
  },
  {
    id: "h2-sp-7",
    number: 7,
    title: "Cô gái mệt mỏi học bài đêm khuya",
    topic: "Học tập · Bài 2 & 9",
    imageSrc: "/assets/speaking_hsk2/slide-07.jpg",
    suggestedVocab: ["晚上", "学习", "累", "考试", "题", "完", "睡觉", "休息", "咖啡"]
  },
  {
    id: "h2-sp-8",
    number: 8,
    title: "Cặp đôi ngoài trời tuyết lạnh mở cửa vào phòng",
    topic: "Thời tiết · Bài 12",
    imageSrc: "/assets/speaking_hsk2/slide-08.jpg",
    slideKeywords: ["外面", "零下5度", "进房间"],
    suggestedVocab: ["外面", "下雪", "冷", "零下", "度", "穿", "进", "房间", "妻子", "丈夫"]
  },
  {
    id: "h2-sp-9",
    number: 9,
    title: "Nghe điện thoại trên xe buýt & ở sân bay",
    topic: "Di chuyển · Bài 7",
    imageSrc: "/assets/speaking_hsk2/slide-09.jpg",
    suggestedVocab: ["公共汽车", "机场", "飞机", "打电话", "路上", "还有", "到", "快", "慢"]
  },
  {
    id: "h2-sp-10",
    number: 10,
    title: "Cô bé hát trên sân khấu cùng bạn bè",
    topic: "Sở thích · Bài 9 & 11",
    imageSrc: "/assets/speaking_hsk2/slide-10.jpg",
    slideKeywords: ["唱歌", "的时候 / 从", "十年多"],
    suggestedVocab: ["唱歌", "跳舞", "开始", "从", "的时候", "年多", "喜欢", "好听", "快乐"]
  },
  {
    id: "h2-sp-11",
    number: 11,
    title: "Chàng trai ôm bóng rổ nhìn ra ngoài trời mưa",
    topic: "Thời tiết & Thể thao · Bài 6",
    imageSrc: "/assets/speaking_hsk2/slide-11.jpg",
    suggestedVocab: ["打篮球", "下雨", "因为", "所以", "外面", "不能", "在家", "看电视"]
  },
  {
    id: "h2-sp-12",
    number: 12,
    title: "Hai vợ chồng tìm điện thoại dưới gầm giường",
    topic: "Sinh hoạt · Bài 10",
    imageSrc: "/assets/speaking_hsk2/slide-12.jpg",
    slideKeywords: ["找手机", "黑色的", "电脑旁边"],
    suggestedVocab: ["找", "别找了", "手机", "黑色", "电脑", "旁边", "桌子", "丈夫", "妻子", "呢"]
  },
  {
    id: "h2-sp-13",
    number: 13,
    title: "Cô gái bị ốm đắp chăn nghỉ ngơi ở nhà",
    topic: "Sức khỏe · Bài 2",
    imageSrc: "/assets/speaking_hsk2/slide-13.jpg",
    suggestedVocab: ["生病", "吃药", "多休息", "医生", "喝热水", "身体", "工作", "家"]
  },
  {
    id: "h2-sp-14",
    number: 14,
    title: "Chàng trai vui mừng nhảy lên trước tòa nhà công ty",
    topic: "Công việc · Bài 4 & 9",
    imageSrc: "/assets/speaking_hsk2/slide-14.jpg",
    suggestedVocab: ["工作", "公司", "找到", "介绍", "帮", "高兴", "希望", "上班", "第一"]
  },
  {
    id: "h2-sp-15",
    number: 15,
    title: "Hai học sinh trong phòng thi suy nghĩ bài nghe",
    topic: "Thi cử · Bài 5 & 9",
    imageSrc: "/assets/speaking_hsk2/slide-15.jpg",
    suggestedVocab: ["考试", "听", "懂", "题", "做完", "难", "错", "问题", "教室", "老师"]
  },
  {
    id: "h2-sp-16",
    number: 16,
    title: "Đề 4 — Cô gái làm việc máy tính bên chó đen và mèo trắng",
    topic: "Thú cưng & Đời sống · Bài 1 & 8",
    imageSrc: "/assets/speaking_hsk2/slide-16.jpg",
    suggestedVocab: ["猫", "狗", "白", "黑", "眼睛", "旁边", "电脑", "工作", "它", "喜欢"]
  },
  {
    id: "h2-sp-17",
    number: 17,
    title: "Cặp đôi tặng nhau đồng hồ đeo tay màu đỏ",
    topic: "Quà tặng · Bài 3 & 4",
    imageSrc: "/assets/speaking_hsk2/slide-17.jpg",
    suggestedVocab: ["手表", "红色", "送", "给", "喜欢", "漂亮", "生日", "块", "高兴"]
  },
  {
    id: "h2-sp-18",
    number: 18,
    title: "Chàng trai cao đứng cạnh cô gái thấp trên phố",
    topic: "So sánh · Bài 2 & 11",
    imageSrc: "/assets/speaking_hsk2/slide-18.jpg",
    suggestedVocab: ["比", "高", "没有", "米", "男", "女", "男朋友", "女朋友", "左边", "右边"]
  },
  {
    id: "h2-sp-19",
    number: 19,
    title: "Nam uống cà phê đọc sách & Nữ dùng laptop bên bàn",
    topic: "Thời gian rảnh · Bài 5 & 10",
    imageSrc: "/assets/speaking_hsk2/slide-19.jpg",
    suggestedVocab: ["正在", "喝咖啡", "看书", "电脑", "工作", "休息", "左边", "右边", "觉得"]
  },
  {
    id: "h2-sp-20",
    number: 20,
    title: "Cô gái đứng trước cửa xe buýt màu vàng",
    topic: "Giao thông · Bài 7",
    imageSrc: "/assets/speaking_hsk2/slide-26.jpg",
    suggestedVocab: ["公共汽车", "上车", "离", "远", "近", "小时", "慢", "快", "去公司", "上班"]
  },
  {
    id: "h2-sp-21",
    number: 21,
    title: "Đề 7 — Nhóm cầu thủ bóng đá ăn mừng trên sân vận động",
    topic: "Thể thao · Bài 1 & 4",
    imageSrc: "/assets/speaking_hsk2/slide-27.jpg",
    suggestedVocab: ["踢足球", "大家", "一起", "高兴", "快乐", "运动", "已经", "开始", "完"]
  },
  {
    id: "h2-sp-22",
    number: 22,
    title: "Hai bạn gái chụp ảnh bên bánh kem sinh nhật có nến",
    topic: "Sinh nhật · Bài 4 & 11",
    imageSrc: "/assets/speaking_hsk2/slide-28.jpg",
    suggestedVocab: ["过生日", "生日快乐", "一起", "姐姐", "妹妹", "岁", "比...大", "高兴", "晚上"]
  }
];
