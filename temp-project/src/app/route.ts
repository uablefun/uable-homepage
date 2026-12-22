import { readFileSync } from 'fs'
import { join } from 'path'

// 첫 화면은 src/home/index.html 한 장이다. 빌드할 때 한 번 읽어 정적 페이지로 내보낸다.
export const dynamic = 'force-static'

export function GET() {
  const html = readFileSync(join(process.cwd(), 'src/home/index.html'), 'utf8')
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })
}
