import GuidePage, { guideMetadata } from '@/components/GuidePage'
import { guide } from './content'

export const metadata = guideMetadata(guide)
export const revalidate = 3600

export default function CalmPouchesForWorkPage() {
  return <GuidePage guide={guide} />
}
