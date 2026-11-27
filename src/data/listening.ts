export interface ListeningLesson {
  id: string;
  lessonNumber: number;
  hanziTitle: string;
  pinyinTitle: string;
  viTitle: string;
  audioSrc: string;
  formUrl: string;
  embedFormUrl: string;
  questionStructure: string;
}

export const LISTENING_LESSONS: ListeningLesson[] = [
  {
    id: "lesson-4",
    lessonNumber: 4,
    hanziTitle: "她是我的汉语老师",
    pinyinTitle: "Tā shì wǒ de Hànyǔ lǎoshī",
    viTitle: "Cô ấy là giáo viên tiếng Hán của tôi",
    audioSrc: "/assets/aistudio/04-1_3cb8b0c5.mp3",
    formUrl: "https://forms.gle/uyHM6tpLsbmwJmpg6",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSeZLi11JAOI4_Ka7DoqKAKbxEoLDiRDbOMYjHe28dWV7WPSrw/viewform?embedded=true",
    questionStructure: "12 câu (Phần 1: 1–4 · Phần 2: 5–8 · Phần 3: 9–12)"
  },
  {
    id: "lesson-5",
    lessonNumber: 5,
    hanziTitle: "她女儿今年二十岁",
    pinyinTitle: "Tā nǚ'ér jīnnián èrshí suì",
    viTitle: "Con gái cô ấy năm nay 20 tuổi",
    audioSrc: "/assets/aistudio/05-1_cb3e7139.mp3",
    formUrl: "https://forms.gle/1fMYZZanGKdNxTsZA",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLScc55OuJOTvrViC0wo5Rt3glvEGXsoUogrunK9uXmpnUEYSRw/viewform?embedded=true",
    questionStructure: "12 câu (Phần 1: 1–4 · Phần 2: 5–8 · Phần 3: 9–12)"
  },
  {
    id: "lesson-6",
    lessonNumber: 6,
    hanziTitle: "我会说汉语",
    pinyinTitle: "Wǒ huì shuō Hànyǔ",
    viTitle: "Tôi biết nói tiếng Hán",
    audioSrc: "/assets/aistudio/06-1_91ae6b7e.mp3",
    formUrl: "https://forms.gle/LKcJsaKRrrWvkFkQ6",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSej9r25E29_p-9D72GcBQV9MqCqi9DqOs_xLi-PmoIMfg8XiQ/viewform?embedded=true",
    questionStructure: "12 câu (Phần 1: 1–4 · Phần 2: 5–8 · Phần 3: 9–12)"
  },
  {
    id: "lesson-7",
    lessonNumber: 7,
    hanziTitle: "今天几号",
    pinyinTitle: "Jīntiān jǐ hào",
    viTitle: "Hôm nay ngày mấy",
    audioSrc: "/assets/aistudio/07-1_96cdaa52.mp3",
    formUrl: "https://forms.gle/kesym27zMVFVusmu8",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSf5QnDz5SeX-K9qpnpHV6XIq1Ba1Jy8uGnRNXDYrPdWW5VX-Q/viewform?embedded=true",
    questionStructure: "12 câu (Phần 1: 1–4 · Phần 2: 5–8 · Phần 3: 9–12)"
  },
  {
    id: "lesson-8",
    lessonNumber: 8,
    hanziTitle: "我想喝茶",
    pinyinTitle: "Wǒ xiǎng hē chá",
    viTitle: "Tôi muốn uống trà",
    audioSrc: "/assets/aistudio/08-1_5263722f.mp3",
    formUrl: "https://forms.gle/Y1q1FtnqKjusMyp66",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSdxv3XiBw7mavCjQitvjD4FvMMz87UMcXKD-qMoKHHgHtdjyw/viewform?embedded=true",
    questionStructure: "12 câu (Phần 1: 1–4 · Phần 2: 5–8 · Phần 3: 9–12)"
  },
  {
    id: "lesson-9",
    lessonNumber: 9,
    hanziTitle: "你儿子在哪儿工作",
    pinyinTitle: "Nǐ érzi zài nǎr gōngzuò",
    viTitle: "Con trai bạn làm việc ở đâu",
    audioSrc: "/assets/aistudio/09-1_98cc24d0.mp3",
    formUrl: "https://forms.gle/ainhdPGqmmtHhFP38",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSc1_lLxdzjVM0j5RKXdK7JbdgyrgIh0eSGmahaY5ABUqYg47g/viewform?embedded=true",
    questionStructure: "12 câu (Phần 1: 1–4 · Phần 2: 5–8 · Phần 3: 9–12)"
  },
  {
    id: "lesson-10",
    lessonNumber: 10,
    hanziTitle: "我能坐这儿吗",
    pinyinTitle: "Wǒ néng zuò zhèr ma",
    viTitle: "Tôi có thể ngồi đây không",
    audioSrc: "/assets/aistudio/10-1_d82e8b1e.mp3",
    formUrl: "https://forms.gle/di3gQxsPE7gwPWpM9",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLScvx-8WTv8Ex17Hz47wtqe1Xno_qRheUGHm5Cce8P1P1iLrhg/viewform?embedded=true",
    questionStructure: "12 câu (Phần 1: 1–4 · Phần 2: 5–8 · Phần 3: 9–12)"
  },
  {
    id: "lesson-11",
    lessonNumber: 11,
    hanziTitle: "现在几点",
    pinyinTitle: "Xiànzài jǐ diǎn",
    viTitle: "Bây giờ mấy giờ",
    audioSrc: "/assets/aistudio/11-1_60305338.mp3",
    formUrl: "https://forms.gle/FoP3wdQyMfB2jDSv7",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSf45IyT1Qxm4P3jl_akv51grp09pwQWqtTBozyahd2gAvixPg/viewform?embedded=true",
    questionStructure: "15 câu (Phần 1: 1–5 · Phần 2: 6–10 · Phần 3: 11–15)"
  },
  {
    id: "lesson-12",
    lessonNumber: 12,
    hanziTitle: "明天天气怎么样",
    pinyinTitle: "Míngtiān tiānqì zěnmeyàng",
    viTitle: "Thời tiết ngày mai thế nào",
    audioSrc: "/assets/aistudio/12-1_8b7de221.mp3",
    formUrl: "https://forms.gle/QLWaQvrsEkuyzMis9",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSd1T__IypDiEPx4mPFpjxSSO_WUhAgimUs9mIYd9zaveHpLrw/viewform?embedded=true",
    questionStructure: "15 câu (Phần 1: 1–5 · Phần 2: 6–10 · Phần 3: 11–15)"
  },
  {
    id: "lesson-13",
    lessonNumber: 13,
    hanziTitle: "他在学做中国菜呢",
    pinyinTitle: "Tā zài xué zuò Zhōngguó cài ne",
    viTitle: "Anh ấy đang học nấu món Trung Quốc",
    audioSrc: "/assets/aistudio/13-1_8f11e387.mp3",
    formUrl: "https://forms.gle/VrC3VL3AKEVaCwxb8",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSdS1ZDxaF_2j45KHA514jAjd8FSGdtN7sc95WLARXGpgrIN3Q/viewform?embedded=true",
    questionStructure: "15 câu (Phần 1: 1–5 · Phần 2: 6–10 · Phần 3: 11–15)"
  },
  {
    id: "lesson-14",
    lessonNumber: 14,
    hanziTitle: "她买了不少衣服",
    pinyinTitle: "Tā mǎi le bùshǎo yīfu",
    viTitle: "Cô ấy đã mua không ít quần áo",
    audioSrc: "/assets/aistudio/14-1_9d3bf35d.mp3",
    formUrl: "https://forms.gle/kzhGtXbFrUMKQmbGA",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSf-MJSl6bM9RE-lbMQyLHJSGVtSsZBm6tZt4GcMkJFcBO03ag/viewform?embedded=true",
    questionStructure: "15 câu (Phần 1: 1–5 · Phần 2: 6–10 · Phần 3: 11–15)"
  },
  {
    id: "lesson-15",
    lessonNumber: 15,
    hanziTitle: "我是坐飞机来的",
    pinyinTitle: "Wǒ shì zuò fēijī lái de",
    viTitle: "Tôi đi máy bay đến đây",
    audioSrc: "/assets/aistudio/15-1_2b880082.mp3",
    formUrl: "https://forms.gle/Kd254SfABEi3EAdr8",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSecmFEM49v9ZL-s5xX5ba_zAHAqVJUmezaU9aXa8qAdAQiCDw/viewform?embedded=true",
    questionStructure: "15 câu (Phần 1: 1–5 · Phần 2: 6–10 · Phần 3: 11–15)"
  }
];
