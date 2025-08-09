function Messages() {
  return (
    <div className="max-w-7xl mx-auto p-6 grid md:grid-cols-[280px_1fr] gap-4">
      <aside className="card h-[70vh] overflow-auto">
        {[1,2,3,4].map((i)=> (
          <div key={i} className="py-2 border-b">محادثة {i}</div>
        ))}
      </aside>
      <section className="card h-[70vh] flex flex-col">
        <div className="flex-1 overflow-auto space-y-2">
          {[1,2,3].map((i)=> (
            <div key={i} className="p-2 bg-gray-100 rounded self-start max-w-sm">رسالة {i}</div>
          ))}
        </div>
        <div className="mt-2 flex gap-2">
          <input className="flex-1 rounded-xl border px-3 py-2" placeholder="اكتب رسالة..." />
          <button className="button-primary">إرسال</button>
        </div>
      </section>
    </div>
  )
}

export default Messages