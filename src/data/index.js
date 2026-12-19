export const PROFILE = {
  name: "박진영",
  nameEn: "Jinyeong Park",
  role: "Cloud Infrastructure Engineer",
  bio: "시스템의 동작 원리를 이해하고, 직접 검증하며 문제를 해결하는 엔지니어입니다.",
  about: [
    "5년 3개월간 산업용 모니터링 시스템의 하드웨어와 펌웨어를 개발했습니다. 회로 설계부터 펌웨어 구현, 현장 테스트와 유지보수까지 담당했습니다. 현장에서 전력 측정값이 예상과 다르면 외부 장비와의 통신부터 제품 내부의 데이터 처리, 전력 계측 칩의 동작까지 차례로 확인했습니다. 어느 단계에서 값이 달라지는지 찾는 것이 문제 해결의 출발점이었습니다.",
    "전력 데이터를 측정하고 전달하는 제품을 만들면서, 장치가 정확하게 측정한 값도 안정적으로 수집되고 전달되어야 현장에서 활용할 수 있다는 점을 체감했습니다. 데이터가 장치를 떠난 뒤 어떤 경로를 거쳐 사용자에게 도달하는지에 관심을 갖게 되었고, 클라우드 인프라로 직무를 전환했습니다.",
    "이후 구름 클라우드 네이티브 엔지니어링 부트캠프를 우수 수료하고 CKA를 취득했습니다. 팀 프로젝트에서는 애플리케이션 개발부터 AWS 기반 Kubernetes 클러스터 구축, Terraform을 활용한 인프라 자동화까지 경험하며 서비스가 사용자에게 제공되는 전반적인 과정을 이해할 수 있었습니다.",
    "인프라를 구축하고 서비스를 배포하는 경험을 쌓으면서 서비스 운영 과정에 대한 궁금증이 생겼습니다. 여러 마이크로서비스를 거치는 요청이 실패했을 때 원인을 어떻게 파악할 수 있는지, 특정 서비스의 장애가 전체 시스템에 어떤 영향을 미치는지 직접 확인하고 싶었습니다. 이를 위해 개인 프로젝트인 MicroMart를 진행하며 마이크로서비스 환경을 구축하고, 장애를 재현하고 관찰성 데이터를 분석하는 실험을 진행했습니다.",
    "새로운 기술을 학습할 때는 직접 환경을 구축하고 예상했던 동작과 실제 결과를 비교하며 이해하는 과정을 중요하게 생각합니다. 또한 문제를 해결하는 과정에서 세운 가설과 검증 결과, 시행착오를 문서화하여 이후 유사한 문제를 해결하거나 다른 사람과 경험을 공유할 수 있도록 기록하고 있습니다."
  ],
  contact: { email: "hwara1221@gmail.com", location: "부산, 대한민국" },
  highlights: [
    {
      title: "System Engineering",
      description: "5년 3개월간 산업용 시스템의 하드웨어 및 펌웨어 개발",
    },
    {
      title: "Cloud Infrastructure",
      description: "AWS · Kubernetes 기반 인프라 설계 및 구축 자동화",
    },
    {
      title: "Observability & Reliability",
      description: "분산 시스템 관찰성 구축 및 장애 재현·분석",
    },
  ],
  social: [
    { label: "GitHub", href: "https://github.com/Hwara" },
    { label: "Email", href: "mailto:hwara1221@gmail.com" },
  ],
};

export const EXPERIENCES = [
  {
    period: "2019.12 – 2025.03",
    company: "(주)솔루윈스",
    role: "기업부설연구소 주임연구원",
    desc: [
      "산업용 측정/제어 제품의 회로 설계, PCB Artwork, 펌웨어 개발 등 전반적인 프로젝트를 주도",
      "전력 모니터링 장치 등 5개 이상 제품의 개발 실무 담당",
      "STM32 기반 펌웨어 및 RS485 Modbus RTU 통신 구현",
      "공장 테스트베드 설치, 측정·통신 오류 분석과 시스템 유지보수",
    ]
  },
];

export const CERTIFICATE = [
  {
    date: "2025.11",
    organization: "주식회사구름",
    name: "구름톤 딥다이브 클라우드 네이티브 엔지니어링 개발자 과정 4회차",
    state: "우수 수료생 선정"
  },
  {
    date: "2025.08",
    organization: "Linux Foundation",
    name: "Certified Kubernetes Administrator(CKA)",
    state: "최종 합격"
  },
  {
    date: "2022.11",
    organization: "한국산업인력공단",
    name: "정보처리기사",
    state: "최종 합격"
  },
  {
    date: "2019.04",
    organization: "한국산업인력공단",
    name: "2019년 부산 지방기능경기대회",
    state: "우수상"
  },
  {
    date: "2018.10",
    organization: "한국폴리텍이사장",
    name: "제4회 전국 고교생 드론 기술경진대회 드론 자율주행 부문",
    state: "금상"
  },
  {
    date: "2018.09",
    organization: "한국산업인력공단",
    name: "전자기기기능사",
    state: "최종 합격"
  },
  {
    date: "2018.06",
    organization: "한국산업인력공단",
    name: "전기기능사",
    state: "최종 합격"
  },
  {
    date: "2017.07",
    organization: "대한상공회의소",
    name: "컴퓨터활용능력 2급",
    state: "최종 합격"
  },
];

const catalog = [

  {
    id: 0,
    title: "공연 티켓팅 서비스 및 운영 효율화를 위한 백오피스 시스템",
    desc: "4인 팀에서 AWS 인프라를 설계하고 EC2 기반 Kubernetes 클러스터를 구축했습니다. Terraform으로 초기화 순서를 제어하고 ALB 연동 장애를 해결했습니다.",
    tags: ["React", "Spring Boot", "Kubernetes", "Terraform", "AWS Cloud",
      "GitHub Actions", "ArgoCD", "Falco",
      "Docker", "Linux", "Git",],
    category: "Infra",
    year: "2025.08 – 11",
    emoji: "◎",
    github: "https://github.com/Hwara/ddcn41-project",
  },
  {
    id: 1,
    title: "MicroMart",
    desc: "주문·결제 서비스를 Kubernetes에 배포하고 결제 지연과 재고 경합을 재현했습니다. 로그·메트릭·트레이스를 수집하고 GitOps 배포 환경을 구축했습니다.",
    tags: ["FastAPI", "Python",
      "Kubernetes", "Loki", "Grafana", "Tempo", "Prometheus",
      "NATS", "OpenTelemetry", "k6", "Docker",
      "PostgreSQL", "Redis",],
    category: "Infra",
    year: "2026.04 – 05",
    emoji: "◈",
    github: "https://github.com/Hwara/micro-mart",
  },
  {
    id: 2,
    title: "소형 전력 측정 장치",
    desc: "분전반 내 전기 차단기에 부착되는 소형 전력 측정 장치 개발 및 지속적인 개선",
    tags: ["회로설계", "PCB Artwork", "Altium", "STM32", "C", "Python",
      "RS232", "RS485 MODBUS", "SPI"],
    category: "Hardware",
    year: "2020~2025",
    emoji: "⬡",
    github: null,
  },
  {
    id: 3,
    title: "화재 방송시스템 컨트롤 보드",
    desc: "화재가 발생했을 때 원활한 대피방송을 하기 위한 방송시스템을 제어하는 장치 개발",
    tags: ["회로설계", "PCB Artwork", "Altium", "STM32", "C", "RS232"],
    category: "Hardware",
    year: "2021~2023",
    emoji: "◈",
    github: null,
  },
  {
    id: 4,
    title: "산소발생기 제어보드",
    desc: "산소를 발생시키는 장치를 제어하는 장치 개발",
    tags: ["회로설계", "PCB Artwork", "Altium", "STM32", "C", "SPI", "LCD", "IR",],
    category: "Hardware",
    year: "2021~2022",
    emoji: "▦",
    github: null,
  },
  {
    id: 5,
    title: "무선 주파수 신호발생기 제어 프로그램",
    desc: "무선 주파수 신호발생기를 제어하는 윈도우 GUI 프로그램을 C#을 이용하여 개발",
    tags: ["C#", "Ethernet", "USB Serial"],
    category: "Software",
    year: "2023",
    emoji: "◻",
    github: null,
  },
  {
    id: 6,
    title: "RS485 Modbus RTU 기반 제품 검사 프로그램",
    desc: "자사 제품을 테스트하기 위한 Debugging 및 Logging 프로그램 개발",
    tags: ["Python", "RS485 Modbus", "PyQt5", "SQLite3", "MariaDB", "Log"],
    category: "Software",
    year: "2020~2025",
    emoji: "▷",
    github: null,
  },
];

export const COMPETENCIES = [
  {
    "title": "Cloud Infrastructure & IaC",
    "items": [
      "AWS VPC, EC2, IAM, RDS, ElastiCache 기반 클라우드 인프라 설계 및 구축",
      "Terraform 모듈화를 통한 인프라 구성 재사용 및 S3 Backend 기반 상태 관리",
      "리소스 생성 순서와 초기화 의존성 분석 및 NAT 인스턴스 준비 상태 확인 자동화"
    ]
  },
  {
    "title": "Kubernetes & Container",
    "items": [
      "Kubespray 기반 Self-managed Kubernetes 클러스터 구축 및 AWS 서비스 연동",
      "Calico CNI, NGINX Ingress, Gateway API를 활용한 서비스 네트워크 구성",
      "kubelet 및 컨테이너 로그, Linux 네트워크 상태를 활용한 장애 원인 분석과 복구"
    ]
  },
  {
    "title": "CI/CD & Automation",
    "items": [
      "GitHub Actions 기반 테스트, 정적 분석, 보안 검사 및 컨테이너 이미지 빌드 자동화",
      "OIDC 기반 AWS 인증 및 S3·CloudFront 배포 자동화",
      "Kustomize 및 Argo CD 기반 GitOps 배포 환경 구축과 배포 버전 관리"
    ]
  },
  {
    "title": "Observability & Reliability",
    "items": [
      "OpenTelemetry 기반 애플리케이션 계측 및 로그·메트릭·트레이스 수집",
      "Prometheus, Grafana, Loki, Tempo 기반 모니터링 및 알림 환경 구축",
      "k6 부하 테스트와 장애 주입을 통한 응답 지연 및 주문 실패 원인 분석"
    ]
  },
  {
    "title": "Software & System Engineering",
    "items": [
      "C 기반 임베디드 시스템 개발 및 RS485·Modbus RTU 산업용 통신 구현",
      "Python·FastAPI 및 Java 기반 애플리케이션 개발과 마이크로서비스 구성",
      "시스템 구성 요소별 장애 분석, 기술 검증 및 구축·문제 해결 과정 문서화"
    ]
  }
]
const slugs = ['ddcn41','micro-mart','power-monitoring','fire-control','oxygen','rf-generator','modbus-tester']
export const PROJECTS = catalog.map(p => ({...p, slug: slugs[p.id]}))
export const FEATURED = ['micro-mart','ddcn41','power-monitoring'].map(slug => PROJECTS.find(p => p.slug === slug))
