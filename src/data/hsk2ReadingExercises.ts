import { Hsk2ReadingTfItem, Hsk2ReadingMatchSet } from "./hsk2Types";

export const HSK2_READING_TF_ITEMS: Hsk2ReadingTfItem[] = [
  // ================= Bài 1–6 (15 câu) =================
  {
    id: "h2-rtf-1-1",
    lessonGroup: "Bài 1–6",
    number: 1,
    passage: "他们学校很大，有100多个老师和2000多个学生。",
    passageVi: "Trường họ rất lớn, có hơn 100 giáo viên và hơn 2000 học sinh.",
    statement: "他们学校有100多个学生。",
    statementVi: "Trường họ có hơn 100 học sinh.",
    isTrue: false,
    explanation: "Hơn 100 là số lượng giáo viên (100多个老师), còn số lượng học sinh là hơn 2000 (2000多个学生)."
  },
  {
    id: "h2-rtf-1-2",
    lessonGroup: "Bài 1–6",
    number: 2,
    passage: "星期六下午？对不起，我要和朋友一起去打篮球。星期日上午，怎么样？",
    passageVi: "Chiều thứ Bảy à? Xin lỗi, tôi phải đi chơi bóng rổ cùng bạn. Sáng Chủ nhật thế nào?",
    statement: "他星期六下午忙了。",
    statementVi: "Chiều thứ Bảy anh ấy bận rồi.",
    isTrue: true,
    explanation: "Anh ấy từ chối chiều thứ Bảy vì phải đi chơi bóng rổ cùng bạn bè, tức là có việc bận."
  },
  {
    id: "h2-rtf-1-3",
    lessonGroup: "Bài 1–6",
    number: 3,
    passage: "我介绍一下，这就是我的家。这个房间是我和我丈夫的，旁边那个小的是女儿的房间。",
    passageVi: "Tôi xin giới thiệu một chút, đây chính là nhà tôi. Căn phòng này là của tôi và chồng tôi, căn nhỏ bên cạnh là phòng con gái.",
    statement: "我们的房间大，女儿的房间小。",
    statementVi: "Phòng của chúng tôi lớn, phòng của con gái nhỏ.",
    isTrue: true,
    explanation: "Đoạn văn nói rõ căn nhỏ bên cạnh (旁边那个小的) là phòng của con gái, suy ra phòng vợ chồng lớn hơn."
  },
  {
    id: "h2-rtf-1-4",
    lessonGroup: "Bài 1–6",
    number: 4,
    passage: "我喜欢猫，丈夫不喜欢，现在家里也没有猫。我想有一天能有一个小猫。",
    passageVi: "Tôi thích mèo, chồng thì không thích, hiện tại trong nhà cũng không có mèo. Tôi mong một ngày nào đó có thể nuôi một chú mèo con.",
    statement: "我丈夫想要一个小猫。",
    statementVi: "Chồng tôi muốn có một chú mèo con.",
    isTrue: false,
    explanation: "Người muốn có mèo là 'tôi' (我想...), còn người chồng không thích mèo (丈夫不喜欢)."
  },
  {
    id: "h2-rtf-1-5",
    lessonGroup: "Bài 1–6",
    number: 5,
    passage: "我知道她的名字，她叫王方，她姐姐是我同学。",
    passageVi: "Tôi biết tên cô ấy, cô ấy tên Vương Phương, chị gái cô ấy là bạn học của tôi.",
    statement: "我认识王方的姐姐。",
    statementVi: "Tôi quen chị gái của Vương Phương.",
    isTrue: true,
    explanation: "Chị gái Vương Phương là bạn cùng lớp (我同学) nên tôi chắc chắn quen chị ấy."
  },
  {
    id: "h2-rtf-1-6",
    lessonGroup: "Bài 1–6",
    number: 6,
    passage: "我爸爸不爱喝咖啡，他喜欢喝茶，每天上午都会喝几杯热茶。",
    passageVi: "Bố tôi không thích uống cà phê, ông ấy thích uống trà, sáng nào cũng uống vài cốc trà nóng.",
    statement: "爸爸觉得茶不好喝。",
    statementVi: "Bố thấy trà không ngon.",
    isTrue: false,
    explanation: "Ngược lại, bố rất thích uống trà (喜欢喝茶) và sáng nào cũng uống vài cốc trà nóng."
  },
  {
    id: "h2-rtf-1-7",
    lessonGroup: "Bài 1–6",
    number: 7,
    passage: "你看，这是我家的猫，眼睛漂亮吗？它是我姐姐送给我们的。",
    passageVi: "Cậu xem, đây là mèo nhà mình, mắt đẹp không? Nó là do chị gái tặng cho chúng mình đấy.",
    statement: "猫是姐姐家的。",
    statementVi: "Con mèo là của nhà chị gái.",
    isTrue: false,
    explanation: "Con mèo hiện là của nhà tôi (我家的猫); chị gái chỉ là người đã tặng nó cho chúng tôi."
  },
  {
    id: "h2-rtf-1-8",
    lessonGroup: "Bài 1–6",
    number: 8,
    passage: "今天太累了，我不想做饭了，我们去外面吃吧，你想吃什么？",
    passageVi: "Hôm nay mệt quá, tôi không muốn nấu cơm nữa, chúng ta ra ngoài ăn đi, bạn muốn ăn gì?",
    statement: "他们想在家吃饭。",
    statementVi: "Họ muốn ăn cơm ở nhà.",
    isTrue: false,
    explanation: "Họ đề nghị đi ra ngoài ăn (去外面吃吧) vì mệt, không muốn nấu cơm ở nhà."
  },
  {
    id: "h2-rtf-1-9",
    lessonGroup: "Bài 1–6",
    number: 9,
    passage: "我11岁开始踢足球，已经踢了10年了，跟朋友们一起踢球的时候我都非常快乐。",
    passageVi: "Tôi bắt đầu đá bóng từ năm 11 tuổi, đã đá được 10 năm rồi, mỗi khi đá bóng cùng bạn bè tôi đều vô cùng vui vẻ.",
    statement: "他爱踢足球。",
    statementVi: "Anh ấy thích đá bóng.",
    isTrue: true,
    explanation: "Đá bóng suốt 10 năm và luôn cảm thấy rất vui (非常快乐) cho thấy anh ấy rất yêu thích môn này."
  },
  {
    id: "h2-rtf-1-10",
    lessonGroup: "Bài 1–6",
    number: 10,
    passage: "那儿有一家新开的商店，我昨天去了，衣服好看，回家后我们去看一下。",
    passageVi: "Đằng kia có một cửa hàng mới mở, hôm qua tôi đi rồi, quần áo đẹp lắm, về nhà rồi chúng ta đi xem thử nhé.",
    statement: "他们在买衣服。",
    statementVi: "Họ đang mua quần áo.",
    isTrue: false,
    explanation: "Họ chưa mua mà mới rủ nhau sau khi về nhà sẽ đi xem thử (回家后我们去看一下)."
  },
  {
    id: "h2-rtf-1-11",
    lessonGroup: "Bài 1–6",
    number: 11,
    passage: "我喜欢咖啡，今天太晚了，给我一杯热牛奶好了，谢谢。",
    passageVi: "Tôi thích cà phê, nhưng hôm nay muộn quá rồi, cho tôi một cốc sữa nóng là được, cảm ơn.",
    statement: "他要喝茶。",
    statementVi: "Anh ấy muốn uống trà.",
    isTrue: false,
    explanation: "Anh ấy gọi sữa nóng (热牛奶), không nhắc gì đến trà."
  },
  {
    id: "h2-rtf-1-12",
    lessonGroup: "Bài 1–6",
    number: 12,
    passage: "不知道小高有没有女朋友。我认识一个人，25岁，很漂亮，在医院工作。",
    passageVi: "Không biết Tiểu Cao có bạn gái chưa. Tôi quen một người, 25 tuổi, rất xinh, làm việc ở bệnh viện.",
    statement: "他想给小高介绍女朋友。",
    statementVi: "Anh ấy muốn giới thiệu bạn gái cho Tiểu Cao.",
    isTrue: true,
    explanation: "Người nói hỏi thăm Tiểu Cao có bạn gái chưa rồi khen một cô gái 25 tuổi quen biết — ý định muốn giới thiệu."
  },
  {
    id: "h2-rtf-1-13",
    lessonGroup: "Bài 1–6",
    number: 13,
    passage: "上星期四，我丈夫在你们这儿买了张桌子，今天还没送来，我想问一下是怎么了？",
    passageVi: "Thứ Năm tuần trước, chồng tôi mua ở chỗ các anh một cái bàn, hôm nay vẫn chưa giao tới, tôi muốn hỏi xem có chuyện gì thế?",
    statement: "桌子已经送来了。",
    statementVi: "Cái bàn đã được giao tới rồi.",
    isTrue: false,
    explanation: "Đoạn văn nói rõ hôm nay vẫn CHƯA giao tới (今天还没送来)."
  },
  {
    id: "h2-rtf-1-14",
    lessonGroup: "Bài 1–6",
    number: 14,
    passage: "因为外面还在下雨，所以他们没出去，他们准备在家里看电视。",
    passageVi: "Vì bên ngoài vẫn đang mưa nên họ không ra ngoài, họ định ở nhà xem ti vi.",
    statement: "今天天气不好。",
    statementVi: "Thời tiết hôm nay không đẹp.",
    isTrue: true,
    explanation: "Bên ngoài trời đang mưa (还在下雨) nên không thể ra ngoài -> thời tiết xấu."
  },
  {
    id: "h2-rtf-1-15",
    lessonGroup: "Bài 1–6",
    number: 15,
    passage: "下星期五是儿子的生日，他想要一块儿新手表，我们中午去商店看一下。",
    passageVi: "Thứ Sáu tuần sau là sinh nhật con trai, nó muốn một chiếc đồng hồ đeo tay mới, buổi trưa chúng mình đi cửa hàng xem thử nhé.",
    statement: "他们准备去商店。",
    statementVi: "Họ chuẩn bị đi cửa hàng.",
    isTrue: true,
    explanation: "Đoạn văn nêu rõ buổi trưa sẽ đi cửa hàng xem đồng hồ (中午去商店看一下)."
  },

  // ================= Bài 7–12 (15 câu) =================
  {
    id: "h2-rtf-2-1",
    lessonGroup: "Bài 7–12",
    number: 1,
    passage: "喂，姐，我的飞机是十点零七的，再有20分钟我就到机场了。我们下午见。",
    passageVi: "Alo chị ơi, chuyến bay của em lúc 10 giờ 07, còn 20 phút nữa là em tới sân bay rồi. Chiều gặp chị nhé.",
    statement: "我在机场的路上。",
    statementVi: "Tôi đang trên đường đến sân bay.",
    isTrue: true,
    explanation: "'再有20分钟我就到机场了' (còn 20 phút nữa tới sân bay) cho thấy người nói đang trên đường đi."
  },
  {
    id: "h2-rtf-2-2",
    lessonGroup: "Bài 7–12",
    number: 2,
    passage: "这些桌子和椅子都是100多年前做的，所以比现在的要贵很多。",
    passageVi: "Những cái bàn và ghế này đều được làm từ hơn 100 năm trước, cho nên đắt hơn bây giờ rất nhiều.",
    statement: "这些桌子、椅子都很新。",
    statementVi: "Những cái bàn, ghế này đều rất mới.",
    isTrue: false,
    explanation: "Chúng được làm từ hơn 100 năm trước (100多年前做的), nên là đồ cổ/cũ chứ không phải mới."
  },
  {
    id: "h2-rtf-2-3",
    lessonGroup: "Bài 7–12",
    number: 3,
    passage: "他做的菜比我做的好吃，但是因为工作忙，他很少做。",
    passageVi: "Món anh ấy nấu ngon hơn tôi nấu, nhưng vì công việc bận nên anh ấy ít khi nấu.",
    statement: "他不会做菜。",
    statementVi: "Anh ấy không biết nấu ăn.",
    isTrue: false,
    explanation: "Anh ấy nấu ăn ngon hơn tôi (做得比我好吃), chỉ là vì bận nên ít làm."
  },
  {
    id: "h2-rtf-2-4",
    lessonGroup: "Bài 7–12",
    number: 4,
    passage: "不要在公共汽车上看书、看报纸，因为那样对眼睛不好。",
    passageVi: "Đừng đọc sách, đọc báo trên xe buýt, vì như thế không tốt cho mắt.",
    statement: "坐公共汽车对眼睛不好。",
    statementVi: "Đi xe buýt không tốt cho mắt.",
    isTrue: false,
    explanation: "Hại mắt là do đọc sách, đọc báo trên xe (那样 = 在车上看书看报纸), không phải do bản thân việc ngồi xe buýt."
  },
  {
    id: "h2-rtf-2-5",
    lessonGroup: "Bài 7–12",
    number: 5,
    passage: "从学校到机场，坐出租车要一小时，我们10点的飞机，8点从学校走可以吗？",
    passageVi: "Từ trường đến sân bay đi taxi mất 1 tiếng, chuyến bay của chúng ta lúc 10 giờ, 8 giờ xuất phát từ trường được không?",
    statement: "他们坐8点的飞机。",
    statementVi: "Họ đi chuyến bay lúc 8 giờ.",
    isTrue: false,
    explanation: "Chuyến bay lúc 10 giờ (10点的飞机); 8 giờ là giờ xuất phát từ trường."
  },
  {
    id: "h2-rtf-2-6",
    lessonGroup: "Bài 7–12",
    number: 6,
    passage: "一年有365天，每天都会有高兴的事，每天找一点儿快乐，我们就会有很多快乐。",
    passageVi: "Một năm có 365 ngày, ngày nào cũng có chuyện vui, mỗi ngày tìm một chút niềm vui thì chúng ta sẽ có rất nhiều niềm vui.",
    statement: "快乐就是在我们身边。",
    statementVi: "Niềm vui luôn ở ngay bên cạnh chúng ta.",
    isTrue: true,
    explanation: "Tinh thần của đoạn văn là niềm vui hiện diện hằng ngày, chỉ cần chú ý tìm kiếm xung quanh."
  },
  {
    id: "h2-rtf-2-7",
    lessonGroup: "Bài 7–12",
    number: 7,
    passage: "我2004年来这个公司工作，已经在这儿工作5年了，有很多朋友。",
    passageVi: "Tôi đến công ty này làm việc năm 2004, đã làm ở đây 5 năm rồi, có rất nhiều bạn bè.",
    statement: "他在这儿有很多朋友。",
    statementVi: "Anh ấy có rất nhiều bạn ở đây.",
    isTrue: true,
    explanation: "Thông tin được nêu trực tiếp ở cuối câu: 有很多朋友."
  },
  {
    id: "h2-rtf-2-8",
    lessonGroup: "Bài 7–12",
    number: 8,
    passage: "明天早上7点，我在饭店门前等你，别让我等太长时间。",
    passageVi: "7 giờ sáng mai tôi đợi bạn trước cửa nhà hàng, đừng để tôi đợi lâu quá nhé.",
    statement: "他们一小时后见。",
    statementVi: "Một tiếng nữa họ gặp nhau.",
    isTrue: false,
    explanation: "Họ hẹn gặp nhau vào 7 giờ sáng mai (明天早上7点), không phải sau 1 giờ nữa."
  },
  {
    id: "h2-rtf-2-9",
    lessonGroup: "Bài 7–12",
    number: 9,
    passage: "猫的眼睛非常好，在天黑的时候也能看见东西。你知道为什么吗？",
    passageVi: "Mắt mèo rất tốt, khi trời tối cũng nhìn thấy đồ vật. Bạn biết tại sao không?",
    statement: "晚上，猫也能看见东西。",
    statementVi: "Buổi tối, mèo cũng có thể nhìn thấy đồ vật.",
    isTrue: true,
    explanation: "天黑的时候 (lúc trời tối) tương đương buổi tối (晚上), mèo vẫn nhìn thấy đồ vật."
  },
  {
    id: "h2-rtf-2-10",
    lessonGroup: "Bài 7–12",
    number: 10,
    passage: "早上，妹妹说：“今天下雪，太冷了，我们就在家看看书、看看电影。”",
    passageVi: "Buổi sáng, em gái nói: \"Hôm nay có tuyết rơi, lạnh quá, chúng ta ở nhà đọc sách, xem phim đi.\"",
    statement: "妹妹今天不想出门。",
    statementVi: "Hôm nay em gái không muốn ra khỏi nhà.",
    isTrue: true,
    explanation: "Em gái đề nghị ở nhà đọc sách, xem phim vì trời lạnh có tuyết."
  },
  {
    id: "h2-rtf-2-11",
    lessonGroup: "Bài 7–12",
    number: 11,
    passage: "前面卖西瓜，很便宜，也很好吃，我们买一个吧。",
    passageVi: "Phía trước bán dưa hấu, rất rẻ mà cũng rất ngon, chúng ta mua một quả đi.",
    statement: "西瓜不贵。",
    statementVi: "Dưa hấu không đắt.",
    isTrue: true,
    explanation: "很便宜 (rất rẻ) đồng nghĩa với 不贵 (không đắt)."
  },
  {
    id: "h2-rtf-2-12",
    lessonGroup: "Bài 7–12",
    number: 12,
    passage: "桌子上有张纸，上面有小谢的电话，你给他打个电话，他想让你和他一起去买电脑。",
    passageVi: "Trên bàn có một tờ giấy ghi số điện thoại của Tiểu Tạ, bạn gọi cho cậu ấy đi, cậu ấy muốn rủ bạn đi mua máy tính cùng.",
    statement: "小谢想买个新手机。",
    statementVi: "Tiểu Tạ muốn mua một chiếc điện thoại mới.",
    isTrue: false,
    explanation: "Tiểu Tạ muốn mua MÁY TÍNH (电脑), không phải điện thoại (手机)."
  },
  {
    id: "h2-rtf-2-13",
    lessonGroup: "Bài 7–12",
    number: 13,
    passage: "这件衣服多少钱？800？真的很便宜，您是在哪儿买的？我也想去买一件。",
    passageVi: "Chiếc áo này bao nhiêu tiền? 800 à? Thật sự rất rẻ, ngài mua ở đâu thế? Tôi cũng muốn đi mua một chiếc.",
    statement: "她觉得那件衣服不贵。",
    statementVi: "Cô ấy thấy chiếc áo đó không đắt.",
    isTrue: true,
    explanation: "Cô ấy khen '真的很便宜' (thật sự rất rẻ) và muốn mua thêm một chiếc."
  },
  {
    id: "h2-rtf-2-14",
    lessonGroup: "Bài 7–12",
    number: 14,
    passage: "我今年26岁，我丈夫比我大三岁。我们是去年在飞机上认识的。",
    passageVi: "Năm nay tôi 26 tuổi, chồng tôi lớn hơn tôi 3 tuổi. Chúng tôi quen nhau trên máy bay năm ngoái.",
    statement: "她丈夫今年29岁。",
    statementVi: "Chồng cô ấy năm nay 29 tuổi.",
    isTrue: true,
    explanation: "26 tuổi + lớn hơn 3 tuổi (大三岁) = 29 tuổi."
  },
  {
    id: "h2-rtf-2-15",
    lessonGroup: "Bài 7–12",
    number: 15,
    passage: "我弟弟最喜欢的颜色是红色，他喜欢穿红色的衣服，他的手机和自行车也是红色的。",
    passageVi: "Màu em trai tôi thích nhất là màu đỏ, nó thích mặc quần áo màu đỏ, điện thoại và xe đạp của nó cũng màu đỏ.",
    statement: "弟弟的手机是红色的。",
    statementVi: "Điện thoại của em trai màu đỏ.",
    isTrue: true,
    explanation: "Đoạn văn nói rõ '他的手机和自行车也是红色的'."
  }
];

export const HSK2_READING_MATCH_SETS: Hsk2ReadingMatchSet[] = [
  // ================= Bài 1–6 (4 bảng) =================
  {
    id: "h2-rm-1-1",
    lessonGroup: "Bài 1–6",
    setNumber: 1,
    title: "Bài 1–6 · Bảng nối câu 1",
    leftItems: [
      { num: 1, text: "它不认识你", vi: "Nó không quen bạn đâu." },
      { num: 2, text: "听说6月8。", vi: "Nghe nói là ngày 8 tháng 6." },
      { num: 3, text: "我家的狗喜欢吃苹果。", vi: "Con chó nhà tôi thích ăn táo." },
      { num: 4, text: "今天是1月一日。", vi: "Hôm nay là ngày 1 tháng 1." },
      { num: 5, text: "我打电话问一下。", vi: "Tôi gọi điện hỏi thử một chút." }
    ],
    rightItems: [
      { key: "A", text: "这门课什么时候考试？", vi: "Môn này khi nào thi?" },
      { key: "B", text: "小狗怎么了？为什么不吃东西？", vi: "Chú cún sao thế? Sao không ăn gì?" },
      { key: "C", text: "我说是真的。", vi: "Tôi nói thật đấy." },
      { key: "D", text: "这个是下午送？送到哪儿？", vi: "Cái này chiều giao à? Giao tới đâu?" },
      { key: "E", text: "新年快乐！", vi: "Chúc mừng năm mới!" }
    ],
    answers: { 1: "B", 2: "A", 3: "C", 4: "E", 5: "D" }
  },
  {
    id: "h2-rm-1-2",
    lessonGroup: "Bài 1–6",
    setNumber: 2,
    title: "Bài 1–6 · Bảng nối câu 2",
    leftItems: [
      { num: 1, text: "王老师，你的电话", vi: "Thầy Vương, điện thoại của thầy này." },
      { num: 2, text: "同学们，今天我们开始学习第五课。", vi: "Các em, hôm nay chúng ta bắt đầu học bài 5." },
      { num: 3, text: "我想买500斤大米，你能帮我送一下吗？", vi: "Tôi muốn mua 500 cân gạo, anh giao giúp tôi được không?" },
      { num: 4, text: "这件衣服的颜色，我不喜欢。", vi: "Màu của chiếc áo này tôi không thích." },
      { num: 5, text: "她在哪儿呢？你看见她了吗？", vi: "Cô ấy đâu rồi? Bạn có thấy cô ấy không?" }
    ],
    rightItems: [
      { key: "A", text: "可以，您住哪儿？", vi: "Được ạ, ngài sống ở đâu?" },
      { key: "B", text: "好，没关系，我们再去别的商店看看", vi: "Ừ không sao, chúng mình sang cửa hàng khác xem." },
      { key: "C", text: "谢谢！是谁？", vi: "Cảm ơn! Ai gọi thế?" },
      { key: "D", text: "她和丈夫去饭店吃晚饭了。", vi: "Cô ấy và chồng đi nhà hàng ăn tối rồi." },
      { key: "E", text: "请你读一下这几个汉字。", vi: "Mời em đọc giúp mấy chữ Hán này." }
    ],
    answers: { 1: "C", 2: "E", 3: "A", 4: "B", 5: "D" }
  },
  {
    id: "h2-rm-1-3",
    lessonGroup: "Bài 1–6",
    setNumber: 3,
    title: "Bài 1–6 · Bảng nối câu 3",
    leftItems: [
      { num: 1, text: "那是我丈夫和女儿，我们准备一起去看电影。", vi: "Kia là chồng và con gái tôi, chúng tôi định cùng đi xem phim." },
      { num: 2, text: "我一个人住，会不会太大了。", vi: "Tôi ở một mình, có phải rộng quá không?" },
      { num: 3, text: "起床吧，我们去跑步。", vi: "Dậy đi, chúng ta đi chạy bộ." },
      { num: 4, text: "我们很高兴，还学会了一些汉语。", vi: "Chúng tôi rất vui, còn học được một ít tiếng Hán." },
      { num: 5, text: "不是左边，是右边那本。", vi: "Không phải bên trái, là quyển bên phải kia." }
    ],
    rightItems: [
      { key: "A", text: "上面有我的名字，你看见了吗？", vi: "Bên trên có tên tôi, bạn thấy không?" },
      { key: "B", text: "今年三月我和丈夫去中国旅游了。", vi: "Tháng 3 năm nay tôi và chồng đi Trung Quốc du lịch." },
      { key: "C", text: "外面有两个人，是在等你吗？", vi: "Bên ngoài có hai người, đang đợi chị à?" },
      { key: "D", text: "这个房间怎么样？", vi: "Căn phòng này thế nào?" },
      { key: "E", text: "太冷了，明天去吧。", vi: "Lạnh quá, để mai đi nhé." }
    ],
    answers: { 1: "C", 2: "D", 3: "E", 4: "B", 5: "A" }
  },
  {
    id: "h2-rm-1-4",
    lessonGroup: "Bài 1–6",
    setNumber: 4,
    title: "Bài 1–6 · Bảng nối câu 4",
    leftItems: [
      { num: 1, text: "能在这张纸写一下吗？", vi: "Có thể viết lên tờ giấy này một chút không?" },
      { num: 2, text: "明天10月7日，是你爸爸的生日。", vi: "Ngày mai 7/10 là sinh nhật bố con." },
      { num: 3, text: "他游泳去了，你是…", vi: "Ông ấy đi bơi rồi, anh/chị là..." },
      { num: 4, text: "今天我休息，不工作。", vi: "Hôm nay tôi nghỉ, không đi làm." },
      { num: 5, text: "你好，很高兴认识你。", vi: "Chào bạn, rất vui được quen bạn." }
    ],
    rightItems: [
      { key: "A", text: "不要睡了，儿子，8点了，起床吧", vi: "Đừng ngủ nữa con trai, 8 giờ rồi, dậy đi." },
      { key: "B", text: "喂？请问李老师在家吗？", vi: "Alo? Xin hỏi thầy Lý có ở nhà không?" },
      { key: "C", text: "姐，这是我的同学，她叫王红。", vi: "Chị ơi, đây là bạn học của em, cô ấy tên Vương Hồng." },
      { key: "D", text: "你的名字是哪两个字？", vi: "Tên bạn gồm hai chữ nào?" },
      { key: "E", text: "你准备送他什么呢？", vi: "Con định tặng ông ấy món gì?" }
    ],
    answers: { 1: "D", 2: "E", 3: "B", 4: "A", 5: "C" }
  },

  // ================= Bài 7–12 (4 bảng) =================
  {
    id: "h2-rm-2-1",
    lessonGroup: "Bài 7–12",
    setNumber: 1,
    title: "Bài 7–12 · Bảng nối câu 1",
    leftItems: [
      { num: 1, text: "大家好！我姓王，是新来的汉语老师。", vi: "Chào cả nhà! Tôi họ Vương, là giáo viên tiếng Hán mới đến." },
      { num: 2, text: "开门，快开门。", vi: "Mở cửa, mau mở cửa." },
      { num: 3, text: "但是，你知道，你没有他高。", vi: "Nhưng mà cậu biết đấy, cậu không cao bằng anh ấy." },
      { num: 4, text: "我的天！你们认识？这怎么可能？", vi: "Trời ơi! Hai người quen nhau à? Sao có thể thế?" },
      { num: 5, text: "这个月真的非常忙。", vi: "Tháng này thực sự vô cùng bận." }
    ],
    rightItems: [
      { key: "A", text: "谢谢您给我们的帮助。", vi: "Cảm ơn ngài đã giúp đỡ chúng tôi." },
      { key: "B", text: "你比他大一岁。", vi: "Cậu lớn hơn anh ấy 1 tuổi." },
      { key: "C", text: "他是我弟弟的大学同学。", vi: "Anh ấy là bạn đại học của em trai tôi." },
      { key: "D", text: "你听懂我说的话了吗？", vi: "Các em có hiểu lời thầy/cô nói không?" },
      { key: "E", text: "等一下，你怎么回来这么晚？", vi: "Đợi chút, sao anh về muộn thế?" }
    ],
    answers: { 1: "D", 2: "E", 3: "B", 4: "C", 5: "A" }
  },
  {
    id: "h2-rm-2-2",
    lessonGroup: "Bài 7–12",
    setNumber: 2,
    title: "Bài 7–12 · Bảng nối câu 2",
    leftItems: [
      { num: 1, text: "今天真冷，有零下10度吧。", vi: "Hôm nay lạnh thật, chắc âm 10 độ nhỉ." },
      { num: 2, text: "那本书你读完了吗？", vi: "Quyển sách kia bạn đọc xong chưa?" },
      { num: 3, text: "第一次来这儿？早上吃什么了？", vi: "Lần đầu đến đây à? Sáng nay ăn gì rồi?" },
      { num: 4, text: "你觉得红色的和白色的那件好？", vi: "Bạn thấy cái màu đỏ hay màu trắng đẹp hơn?" },
      { num: 5, text: "医生说大人一天可以吃4次。", vi: "Bác sĩ nói người lớn một ngày có thể uống 4 lần." }
    ],
    rightItems: [
      { key: "A", text: "这两件我都喜欢。", vi: "Cả hai cái này tôi đều thích." },
      { key: "B", text: "你出去的时候多穿一些衣服。", vi: "Lúc ra ngoài nhớ mặc thêm nhiều áo nhé." },
      { key: "C", text: "对不起，再给我一天时间。", vi: "Xin lỗi, cho tôi thêm một ngày nữa nhé." },
      { key: "D", text: "太多了吧？这是药。", vi: "Nhiều quá rồi nhỉ? Đây là thuốc đấy." },
      { key: "E", text: "一个鸡蛋，喝了一些牛奶。", vi: "Một quả trứng gà, uống một ít sữa." }
    ],
    answers: { 1: "B", 2: "C", 3: "E", 4: "A", 5: "D" }
  },
  {
    id: "h2-rm-2-3",
    lessonGroup: "Bài 7–12",
    setNumber: 3,
    title: "Bài 7–12 · Bảng nối câu 3",
    leftItems: [
      { num: 1, text: "那个医生没告诉我他的名字。", vi: "Vị bác sĩ đó chưa nói cho tôi biết tên." },
      { num: 2, text: "下雪，你出门多穿点儿。", vi: "Có tuyết rơi đấy, ra ngoài nhớ mặc thêm áo nhé." },
      { num: 3, text: "晚上去不去看电影？", vi: "Buổi tối có đi xem phim không?" },
      { num: 4, text: "希望这次你能在这儿多住几天。", vi: "Hy vọng lần này bạn có thể ở đây thêm vài ngày." },
      { num: 5, text: "慢走，欢迎您下次再来。", vi: "Đi thong thả nhé, hẹn gặp lại quý khách lần sau." }
    ],
    rightItems: [
      { key: "A", text: "哥，明天天气怎么样？下雪吗？", vi: "Anh ơi, thời tiết mai thế nào? Có tuyết không?" },
      { key: "B", text: "明天要考试，考完试再去看吧。", vi: "Mai phải thi rồi, thi xong rồi hãy đi xem nhé." },
      { key: "C", text: "就知道她姓张。", vi: "Chỉ biết cô ấy họ Trương thôi." },
      { key: "D", text: "这是我第一次来北京。", vi: "Đây là lần đầu tiên tôi đến Bắc Kinh." },
      { key: "E", text: "好的，谢谢你们。", vi: "Vâng, cảm ơn mọi người." }
    ],
    answers: { 1: "C", 2: "A", 3: "B", 4: "D", 5: "E" }
  },
  {
    id: "h2-rm-2-4",
    lessonGroup: "Bài 7–12",
    setNumber: 4,
    title: "Bài 7–12 · Bảng nối câu 4",
    leftItems: [
      { num: 1, text: "就在前面，走七八分钟就到了。", vi: "Ở ngay phía trước, đi bộ 7-8 phút là tới." },
      { num: 2, text: "你们要不要喝点儿茶？", vi: "Các bạn có muốn uống chút trà không?" },
      { num: 3, text: "妻子让他每天早上起床后喝一杯水。", vi: "Vợ bảo anh ấy mỗi sáng sau khi dậy uống một cốc nước." },
      { num: 4, text: "我觉得今天天气不太好，很可能会下雨。", vi: "Tôi thấy thời tiết hôm nay không tốt lắm, rất có thể sẽ mưa." },
      { num: 5, text: "那两个字是什么意思？", vi: "Hai chữ kia có nghĩa là gì?" }
    ],
    rightItems: [
      { key: "A", text: "天气这么热，我们吃块儿西瓜吧。", vi: "Trời nóng thế này, chúng mình ăn miếng dưa hấu đi." },
      { key: "B", text: "我也不知道，你问问小刘吧。", vi: "Tôi cũng không biết, bạn hỏi thử Tiểu Lưu xem." },
      { key: "C", text: "这儿离饭馆儿不远，很近。", vi: "Ở đây cách nhà hàng không xa, rất gần." },
      { key: "D", text: "那打电话告诉他别去踢篮球了，明天再去。", vi: "Thế gọi điện bảo cậu ấy đừng đi đá bóng nữa, mai hãy đi." },
      { key: "E", text: "医生说这样对身体好。", vi: "Bác sĩ nói làm vậy tốt cho sức khỏe." }
    ],
    answers: { 1: "C", 2: "A", 3: "E", 4: "D", 5: "B" }
  }
];
