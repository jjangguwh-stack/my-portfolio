export interface WorkLink {
  label: string;
  url: string;
}

export interface Work {
  slug: string;
  title: string;
  summary: string;
  description: string;
  thumbnail: string;
  image: string;
  tags: string[];
  links: WorkLink[];
}

export const works: Work[] = [
  {
    slug: "brand-identity",
    title: "브랜드 아이덴티티 — Bori",
    summary: "라이프스타일 브랜드의 로고부터 패키지까지 통합 BI 작업",
    description: `감도 높은 생활용품 브랜드 'Bori'의 통합 브랜드 아이덴티티 프로젝트입니다.
브랜드 네이밍 단계부터 참여해 로고, 서체 시스템, 컬러 팔레트, 패키지 디자인,
SNS 가이드라인까지 일관된 톤으로 구성했습니다.

소비자가 제품을 처음 마주치는 순간부터 개봉하는 순간까지
브랜드의 감도가 끊기지 않도록 모든 터치포인트를 세심하게 설계했습니다.

따뜻한 테라코타와 크림 팔레트를 중심으로 손으로 그린 듯한 유기적인 형태를
로고 언어에 담아, 자연과 일상의 조화를 표현했습니다.`,
    thumbnail: "/works/work-1.png",
    image: "/works/work-1.png",
    tags: ["Branding", "Packaging", "Identity"],
    links: [
      { label: "Behance에서 보기", url: "https://www.behance.net" },
    ],
  },
  {
    slug: "editorial-design",
    title: "에디토리얼 디자인 — 살림 계간지",
    summary: "건강식·살림을 주제로 한 계간 매거진 아트 디렉션",
    description: `건강식과 살림을 주제로 한 계간 매거진의 아트 디렉션을 맡았습니다.
각 호마다 다른 색 테마를 유지하면서도 시리즈 전체의 통일감을 살리는 것이
핵심 과제였습니다.

타이포그래피 위계, 여백의 비율, 이미지와 텍스트의 호흡을 조율해
페이지를 넘길 때마다 리듬감이 느껴지도록 디자인했습니다.

인쇄 감도를 살리기 위해 별색 지정과 종이 선정에도 직접 참여했으며,
독자가 잡지를 펼치는 순간 손끝에서도 브랜드 감도가 전달되길 바랐습니다.`,
    thumbnail: "/works/work-2.png",
    image: "/works/work-2.png",
    tags: ["Editorial", "Typography", "Print"],
    links: [
      { label: "Issuu에서 보기", url: "https://issuu.com" },
      { label: "Behance에서 보기", url: "https://www.behance.net" },
    ],
  },
  {
    slug: "ux-design",
    title: "UX 디자인 — 삼성전자 사내 툴",
    summary: "삼성전자 사내 생산성 툴 UX 리뉴얼, 태스크 완료 시간 31% 단축",
    description: `삼성전자 재직 중 주도한 사내 생산성 툴의 UX 리뉴얼 프로젝트입니다.
기존 인터페이스의 사용성 문제를 리서치로 발굴하고,
정보 구조 재설계 → 와이어프레임 → 프로토타입 → 사용성 테스트 전 과정을 이끌었습니다.

개선 후 평균 태스크 완료 시간이 31% 단축되었고,
내부 사용자 만족도 조사에서 상위 5% 평가를 받았습니다.

그래픽 디자이너의 시각으로 UX를 바라보며, 기능의 효율성과 화면의 감도가
동시에 높아질 수 있다는 것을 이 프로젝트에서 증명할 수 있었습니다.`,
    thumbnail: "/works/work-3.png",
    image: "/works/work-3.png",
    tags: ["UX", "Research", "Prototyping"],
    links: [
      { label: "Dribbble에서 보기", url: "https://dribbble.com" },
    ],
  },
];

export function getWork(slug: string): Work | undefined {
  return works.find((w) => w.slug === slug);
}
