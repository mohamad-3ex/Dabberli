function Notifications() {
  return (
    <div className="max-w-2xl mx-auto p-6 space-y-3">
      <h1 className="text-2xl font-bold">الإشعارات</h1>
      {[1,2,3].map((i)=> (
        <div key={i} className="card">إشعار رقم {i}</div>
      ))}
    </div>
  )
}

export default Notifications