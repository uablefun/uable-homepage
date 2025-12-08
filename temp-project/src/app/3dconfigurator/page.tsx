import { Metadata } from 'next'
import { ConfiguratorPageClient } from './three-d-configurator-page-client'

export const metadata: Metadata = {
  title: '3D Configurator - Uable Corporation',
  description: '제품을 실감나는 3D 환경에서 직접 구성하고 결과를 확인하는 3D Configurator 체험 페이지입니다.',
  keywords: '3D Configurator, 제품 구성, WebGL, 인터랙티브, 3D 시각화, Uable, 유에이블',
  openGraph: {
    title: '3D Configurator - Uable Corporation',
    description: '제품을 실감나는 3D 환경에서 직접 구성하고 결과를 확인하는 3D Configurator 체험 페이지입니다.',
    type: 'website',
    url: 'https://uable.co.kr/3dconfigurator',
  },
}

export default function ConfiguratorPage() {
  return <ConfiguratorPageClient />
}
