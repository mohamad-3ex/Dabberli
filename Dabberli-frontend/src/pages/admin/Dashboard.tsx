// Added based on conversation requirement
export default function Dashboard() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">لوحة الإدارة</h1>
      <div className="card">
        <h2 className="mb-2 font-semibold">طلبات التحقق</h2>
        <ul className="space-y-2">
          <li className="flex items-center justify-between">
            <span>مزود: أحمد — مهنة: طبيب (حساسة)</span>
            <div className="flex gap-2">
              <button className="btn-primary">قبول</button>
              <button className="rounded-2xl bg-red-500 px-4 py-2 text-white shadow-md">رفض</button>
            </div>
          </li>
        </ul>
      </div>
    </div>
  )
}