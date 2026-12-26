import GuidePage, { guideMetadata } from '@/components/GuidePage'
import { guide } from './content'

export const metadata = guideMetadata(guide)
export const revalidate = 3600

export default function EveningPouchesPage() {
  return <GuidePage guide={guide} />
}
