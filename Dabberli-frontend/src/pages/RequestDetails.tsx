// Added based on conversation requirement
import { useParams } from 'react-router-dom'
import GradientButton from '@/components/GradientButton'

export default function RequestDetails() {
  const { id } = useParams()
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">تفاصيل الطلب #{id}</h1>
      <p>وصف تفصيلي للطلب ومتطلباته ووقت التسليم.</p>
      <GradientButton>تقديم عرض</GradientButton>
    </div>
  )
}