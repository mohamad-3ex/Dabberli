function AdminDashboard() {
  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">لوحة الإدارة</h1>
      {['Users','Requests','Verifications','Site Stats'].map((section)=> (
        <section key={section} className="card">
          <h2 className="font-semibold mb-3">{section}</h2>
          <table className="w-full text-sm">
            <thead><tr><th className="text-right">#</th><th className="text-right">الاسم</th><th className="text-right">الإجراءات</th></tr></thead>
            <tbody>
              {[1,2,3].map((i)=> (
                <tr key={i} className="border-t">
                  <td className="py-2">{i}</td>
                  <td>عنصر {i}</td>
                  <td>
                    <select aria-label="إجراءات" className="rounded-xl border px-2 py-1">
                      <option>Actions</option>
                      <option>View Profile</option>
                      <option>Suspend</option>
                      <option>Message</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
      <div role="dialog" aria-modal className="hidden">
        <div className="card">
          <p>هل أنت متأكد من...</p>
          <div className="mt-3 flex gap-2">
            <button className="button-primary">نعم</button>
            <button className="button-secondary">إلغاء</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard