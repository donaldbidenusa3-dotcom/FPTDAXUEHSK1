export interface Hsk2ListeningLesson {
  id: string;
  lessonNumber: number;
  hanziTitle: string;
  pinyinTitle: string;
  viTitle: string;
  audioSrc?: string;
  formUrl: string;
  embedFormUrl: string;
  questionStructure: string;
  requiresLogin?: boolean;
}

export const HSK2_LISTENING_LESSONS: Hsk2ListeningLesson[] = [
  {
    id: "hsk2-lesson-1",
    lessonNumber: 1,
    hanziTitle: "九月去北京旅游最好",
    pinyinTitle: "Jiǔyuè qù Běijīng lǚyóu zuì hǎo",
    viTitle: "Nếu đi Bắc Kinh du lịch thì tốt nhất là tháng 9",
    audioSrc: "/assets/aistudio/01-1_875f7d0b.mp3",
    formUrl: "https://forms.gle/XtGPkGdG4Z9RpbzGA",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSd8ZSx_mtVLORDRXEvz2rDpM53OtiPt2kjyCPaYH568P7sx1A/viewform?embedded=true",
    questionStructure: "15 câu (Phần 1: 1–5 · Phần 2: 6–10 · Phần 3: 11–15)"
  },
  {
    id: "hsk2-lesson-2",
    lessonNumber: 2,
    hanziTitle: "我每天六点起床",
    pinyinTitle: "Wǒ měitiān liù diǎn qǐchuáng",
    viTitle: "Hàng ngày tôi thức dậy lúc 6 giờ",
    audioSrc: "/assets/aistudio/02-1_afcaf499.mp3",
    formUrl: "https://forms.gle/36G4m2TaNTodLv9K7",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSf2AAbdquXBvLkZDq3GcvU8UbUE9kBzpz3hzZIOky8rUcbkSw/viewform?embedded=true",
    questionStructure: "15 câu (Phần 1: 1–5 · Phần 2: 6–10 · Phần 3: 11–15)"
  },
  {
    id: "hsk2-lesson-3",
    lessonNumber: 3,
    hanziTitle: "左边那个红色的是我的",
    pinyinTitle: "Zuǒbian nàge hóngsè de shì wǒ de",
    viTitle: "Ly màu đỏ ở bên trái là của tôi",
    audioSrc: "/assets/aistudio/03-1_2eb4c07f.mp3",
    formUrl: "https://forms.gle/uRrrcuWwXCyey7fW9",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSdDsUPDp_W1lLnIntnnGy2_zMdLNH-u7bC7goSkuuOlzw-BHA/viewform?embedded=true",
    questionStructure: "15 câu (Phần 1: 1–5 · Phần 2: 6–10 · Phần 3: 11–15)"
  },
  {
    id: "hsk2-lesson-4",
    lessonNumber: 4,
    hanziTitle: "这个工作是他帮我介绍的",
    pinyinTitle: "Zhège gōngzuò shì tā bāng wǒ jièshào de",
    viTitle: "Ông ấy đã giới thiệu giúp tôi công việc này",
    audioSrc: "/assets/aistudio/04-1_cd31230c.mp3",
    formUrl: "https://forms.gle/qQ8ZC3EewLf8XKHN6",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSdee_-kn0_ni3o5C820ygwDlWAL-zl7Z2jzAWd54kIonMrXpg/viewform?embedded=true",
    questionStructure: "15 câu (Phần 1: 1–5 · Phần 2: 6–10 · Phần 3: 11–15)"
  },
  {
    id: "hsk2-lesson-5",
    lessonNumber: 5,
    hanziTitle: "就买这件吧",
    pinyinTitle: "Jiù mǎi zhè jiàn ba",
    viTitle: "Mua chiếc áo này đi",
    audioSrc: "/assets/aistudio/05-1_bcad133d.mp3",
    formUrl: "https://forms.gle/GzN2YxkuKWCt4XnA7",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSfhLozj7vB17B89p4ApEvN14VOQC6Q_UEIFslpuEmiLBQU88A/viewform?embedded=true",
    questionStructure: "15 câu (Phần 1: 1–5 · Phần 2: 6–10 · Phần 3: 11–15)"
  },
  {
    id: "hsk2-lesson-6",
    lessonNumber: 6,
    hanziTitle: "你怎么不吃了？",
    pinyinTitle: "Nǐ zěnme bù chī le?",
    viTitle: "Sao anh không ăn nữa?",
    audioSrc: "/assets/aistudio/06-1_a55b7f61.mp3",
    formUrl: "https://forms.gle/pDwvxmc4xs6Kb9CB6",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSfWBYlMFcGQ803QZqophsN6Zd6eu3QMoJAyCjUGJQXOhldumw/viewform?embedded=true",
    questionStructure: "Đã có file nghe MP3",
    requiresLogin: true
  },
  {
    id: "hsk2-lesson-7",
    lessonNumber: 7,
    hanziTitle: "你家离公司远吗？",
    pinyinTitle: "Nǐ jiā lí gōngsī yuǎn ma?",
    viTitle: "Nhà chị có ở xa công ty không?",
    audioSrc: "/assets/aistudio/07-1_6727560e.mp3",
    formUrl: "https://forms.gle/YBPtMQxm9fGnPj9J6",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSfngid9l-KVboSjP4GrKrCsIw7hb3ahKg5DT-fRn2KL4_sj9w/viewform?embedded=true",
    questionStructure: "Đã có file nghe MP3"
  },
  {
    id: "hsk2-lesson-8",
    lessonNumber: 8,
    hanziTitle: "让我想想再告诉你",
    pinyinTitle: "Ràng wǒ xiǎngxiang zài gàosu nǐ",
    viTitle: "Để mình suy nghĩ rồi sẽ nói cho bạn biết",
    audioSrc: "/assets/aistudio/08-1_0fe3cd4b.mp3",
    formUrl: "https://forms.gle/NYtBgmp3LcHBYv5UA",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSdkDv79SNSaD5sts7fN4i-AiIERLf_HSc9y1dVMOE83tGEpow/viewform?embedded=true",
    questionStructure: "Đã có file nghe MP3"
  },
  {
    id: "hsk2-lesson-9",
    lessonNumber: 9,
    hanziTitle: "题太多，我没做完",
    pinyinTitle: "Tí tài duō, wǒ méi zuò wán",
    viTitle: "Câu hỏi quá nhiều nên mình không làm hết",
    audioSrc: "/assets/aistudio/09-1_96d3093b.mp3",
    formUrl: "https://forms.gle/ENDUmLHHHZLDxuWSA",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSf22LiW1F9nZXHv6Zsh5y30M_SsBFbosvEKOsk1R9lba37ZAA/viewform?embedded=true",
    questionStructure: "Đã có file nghe MP3"
  },
  {
    id: "hsk2-lesson-10",
    lessonNumber: 10,
    hanziTitle: "别找了，手机在桌子上呢",
    pinyinTitle: "Bié zhǎo le, shǒujī zài zhuōzi shàng ne",
    viTitle: "Đừng tìm nữa, điện thoại di động ở trên bàn kia",
    audioSrc: "/assets/aistudio/10-1_46f19c6c.mp3",
    formUrl: "https://forms.gle/Pn8acCARME9uvY6p8",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSe8WFyy0FXsConwfbaay4ZPCuHaxEIj2iVNIWHK0soD2gV_ZA/viewform?embedded=true",
    questionStructure: "Đã có file nghe MP3"
  },
  {
    id: "hsk2-lesson-11",
    lessonNumber: 11,
    hanziTitle: "他比我大三岁",
    pinyinTitle: "Tā bǐ wǒ dà sān suì",
    viTitle: "Anh ấy lớn hơn mình ba tuổi",
    audioSrc: "/assets/aistudio/11-1_adb235ad.mp3",
    formUrl: "https://forms.gle/57hg6XjQkZfZnXmBA",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSfyiB8eQvLMRFp9hoTh1RaVyeV5DBlK4toVilqroXW4Q2Q5zQ/viewform?embedded=true",
    questionStructure: "15 câu (Phần 1: 1–5 · Phần 2: 6–10 · Phần 3: 11–15)"
  },
  {
    id: "hsk2-lesson-12",
    lessonNumber: 12,
    hanziTitle: "你穿得太少了",
    pinyinTitle: "Nǐ chuān de tài shǎo le",
    viTitle: "Anh mặc ít quần áo quá",
    audioSrc: "/assets/aistudio/12-1_f7838edf.mp3",
    formUrl: "https://forms.gle/uPBFCeQDYjyhfW6c7",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSd9bKGD4kDT67bBqI0yZpoaD6dbYfdYBRsk1rX26K1qDMe0sA/viewform?embedded=true",
    questionStructure: "15 câu (Phần 1: 1–5 · Phần 2: 6–10 · Phần 3: 11–15)"
  },
  {
    id: "hsk2-lesson-13",
    lessonNumber: 13,
    hanziTitle: "门开着呢",
    pinyinTitle: "Mén kāi zhe ne",
    viTitle: "Cửa đang mở",
    audioSrc: "/assets/aistudio/13-1_1e19580c.mp3",
    formUrl: "https://forms.gle/aWHLuFUPkxJQ8PRv6",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSftA7lUDBZWoLl_5M7BGMvMTqzfZ9T6Jsca132QqS8JjRrMQg/viewform?embedded=true",
    questionStructure: "15 câu (Phần 1: 1–5 · Phần 2: 6–10 · Phần 3: 11–15)"
  },
  {
    id: "hsk2-lesson-14",
    lessonNumber: 14,
    hanziTitle: "你看过那个电影吗？",
    pinyinTitle: "Nǐ kànguo nàge diànyǐng ma?",
    viTitle: "Cậu đã từng xem phim đó chưa?",
    audioSrc: "/assets/aistudio/14-1_2dec389d.mp3",
    formUrl: "https://forms.gle/eoJyguhfJhGo8mHR7",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLScBk4rYiISnvK1lFsVtSRGZ--hprqu1zc6pirhsHgmM16I2UQ/viewform?embedded=true",
    questionStructure: "15 câu (Phần 1: 1–5 · Phần 2: 6–10 · Phần 3: 11–15)"
  },
  {
    id: "hsk2-lesson-15",
    lessonNumber: 15,
    hanziTitle: "新年就要到了",
    pinyinTitle: "Xīnnián jiùyào dào le",
    viTitle: "Năm mới sắp đến rồi",
    audioSrc: "/assets/aistudio/15-1_45ad2054.mp3",
    formUrl: "https://forms.gle/KSEfX9oewASWwiUEA",
    embedFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSdHapPqLyOEId-RhubCenhSGuqSN91TfPfo6JsV9WnWdQfYFg/viewform?embedded=true",
    questionStructure: "15 câu (Phần 1: 1–5 · Phần 2: 6–10 · Phần 3: 11–15)"
  }
];
