function Contact() {
  return (
    <div className="max-w-3xl mx-auto p-6 space-y-3">
      <h1 className="text-2xl font-bold">اتصل بنا</h1>
      <form className="card space-y-3">
        <input className="w-full rounded-xl border px-3 py-2" placeholder="الاسم" />
        <input className="w-full rounded-xl border px-3 py-2" placeholder="البريد" />
        <input className="w-full rounded-xl border px-3 py-2" placeholder="الهاتف (اختياري)" />
        <input className="w-full rounded-xl border px-3 py-2" placeholder="الموضوع" />
        <textarea className="w-full rounded-xl border px-3 py-2" rows={5} placeholder="نص الرسالة" />
        <button className="button-primary">أرسل رسالتك</button>
      </form>
    </div>
  )
}

export default Contact