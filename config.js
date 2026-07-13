/**
 * ============================================
 *  모바일 청첩장 설정 파일
 *  이 파일만 수정하면 청첩장이 완성됩니다.
 *
 *  이미지는 설정이 필요 없습니다.
 *  아래 폴더에 1.jpg, 2.jpg, ... 순서로 넣어주세요:
 *    images/hero/1.jpg       — 메인 사진 (1장)
 *    images/story/1.jpg ...  — 스토리 사진 (자동 감지)
 *    images/gallery/1.jpg ...— 갤러리 사진 (자동 감지)
 *    images/location/1.jpg   — 오시는 길 사진 (1장)
 *    images/og/1.jpg         — OG 공유 썸네일 (1장)
 * ============================================
 */

const CONFIG = {
  // ── 초대장 열기 ──
  useCurtain: true,  // 초대장 열기 화면 사용 여부 (true: 사용, false: 바로 본문 표시)

  // ── 메인 (히어로) ──
  groom: {
    name: "영일",
    lastName: "조",
    fullName: "조영일",
    father: "조점현",
    mother: "원진영",
    fatherDeceased: false, // 故인이면 true
    motherDeceased: false,
  },

  bride: {
    name: "아름",
    lastName: "조",
    fullName: "조아름",
    father: "조명식",
    mother: "김정경",
    fatherDeceased: false,
    motherDeceased: false,
  },

  wedding: {
    date: "2026-11-07",        // YYYY-MM-DD
    time: "14:00",             // HH:MM (24시간)
    dayOfWeek: "토요일",
    venue: "예술웨딩컨벤션",
    hall: "아모르홀 4층",
    address: "전남광주 목포시 남농로 9",
  
    mapLinks: {
      kakao: "https://map.kakao.com/",
      naver: "https://map.naver.com/",
    },
  },

  // ── 인사말 ──
  greeting: {
    title: "소중한 분들을 초대합니다",
    content:
      "둘이 함께 있어야 하나가 되는 것들이 있습니다.
\n신발, 양말, 젓가락, 카메라와 필름… 그리고 저희 둘.\n\n이제는 땅콩처럼 한 집에서 붙어 살기로 했습니다.\n깨가 쏟아지는 결혼식에 여러분을 초대합니다!",
  },

  

  // ── 오시는 길 ──
  // (mapLinks는 wedding 객체 내에 포함)

  // ── 마음 전하실 곳 ──
  accounts: {
    groom: [
      { role: "신랑", name: "조영일", bank: "신한은행", number: "110-123-456789" },
      { role: "아버지", name: "조점현", bank: "국민은행", number: "123-45-6789012" },
      { role: "어머니", name: "원진영", bank: "우리은행", number: "1002-345-678901" },
    ],
    bride: [
      { role: "신부", name: "조아름", bank: "하나은행", number: "234-56-7890123" },
      { role: "아버지", name: "조명식", bank: "농협", number: "301-0123-4567-01" },
     
    ],
  },

  // ── 링크 공유 시 나타나는 문구 ──
  kakaoShare: {
    // Kakao Developers 앱키 (JavaScript 키)
    appKey: "",
    title: "홍길동 ♥ 김영희 결혼합니다",
    description: "2025년 5월 17일 토요일 오후 1시\n더 채플앳 청담",
  },

  meta: {
    title: "홍길동 ♥ 김영희 결혼합니다",
    description: "2025년 5월 17일 토요일 오후 1시, 더 채플앳 청담",
  },
};
