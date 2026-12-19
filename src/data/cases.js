const gh = 'https://github.com/Hwara/'
const micro = gh + 'micro-mart'
const infra = gh + 'ddcn41-infra-v3'
const base = infra + '/blob/5000c654737e0bdf02bffe1e184e57d16286c6cb/kubespray/jy/'
export const evidence = {
  stock: ['재고 경합 실험 결과 및 분석 기록', micro+'/issues/43'],
  size: ['이미지 크기 측정 결과 및 변경 코드 확인', micro+'/pull/52'],
  nat: ['NAT 초기화 완료 대기 로직 확인',base+'terraform/modules/ec2/main.tf#L75-L100'],
  alb: ['ALB와 NGINX Ingress 연동 설정 확인',base+'k8s/aws-kubernetes-cluster/ingress/alb-to-nginx-ingress.yaml']
}
export const resources = {
  'micro-mart': [
    ['Source Code','MicroMart 전체 소스 코드',micro],
    ['Testing','k6 부하 테스트 시나리오 구현',micro+'/pull/42'],
    ['Observability','장애 알림 및 Alertmanager 구성',micro+'/pull/48'],
    ['GitOps','Argo CD 기반 배포 환경 구현',micro+'/pull/50'],
    ['Troubleshooting','동시 주문에 따른 재고 경합 분석',evidence.stock[1]],
    ['Optimization','컨테이너 이미지 최적화 및 측정 결과',evidence.size[1]]
  ],
  ddcn41: [
    ['Project','전체 프로젝트 및 단계별 개발 과정',gh+'ddcn41-project'],
    ['Infrastructure','Terraform 및 Kubernetes 인프라 저장소',infra],
    ['Infrastructure as Code','Terraform 모듈 구성 및 리소스 정의',base+'terraform/main.tf'],
    ['Automation','NAT 인스턴스 초기화 스크립트',base+'terraform/modules/ec2/user-data/nat-instance.sh'],
    ['Backend','Spring Boot 백엔드 서비스',gh+'ddcn41-backend-v3'],
    ['Frontend','React 기반 사용자 및 관리자 페이지',gh+'ddcn41-frontend-v3']
  ]
}

// Text remains plain text. No HTML is injected into the page.
function blocks(lines) {
  const result = []
  for (const line of lines.filter(Boolean)) {
    const type = '|-#+!>@&'.includes(line[0]) ? line[0] : 'p'
    const value = type === 'p' ? line : line.slice(1).trim()
    const prev = result.at(-1)
    if ((type === '|' || type === '-') && prev?.type === type) prev.values.push(value)
    else result.push({ type, values:[value] })
  }
  return result
}
export function readCase(text) {
  const [head,...parts] = text.replaceAll('\r','').trim().split('\n## ')
  const [subtitle,...meta] = head.split('\n')
  return {subtitle, meta:blocks(meta), sections:parts.map(part=>{
    const [tag,...body] = part.split('\n')
    const [id,...name] = tag.split(' ')
    return {id, title:name.join(' '), body:blocks(body)}
  })}
}
const files = import.meta.glob('./projects/*.txt',{query:'?raw',import:'default',eager:true})
export const cases = Object.fromEntries(Object.entries(files).map(([file,text])=>
  [file.split('/').pop().slice(0,-4),readCase(text)]))
