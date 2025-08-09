function Help() {
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">المساعدة</h1>
      <details className="card mb-2"><summary>كيف أبدأ؟</summary><div className="mt-2 text-sm">أنشئ حسابًا ثم ابدأ التصفح.</div></details>
      <details className="card mb-2"><summary>كيف أنشر طلبًا؟</summary><div className="mt-2 text-sm">من صفحة إنشاء طلب.</div></details>
      <form className="card mt-4 space-y-2">
        <input className="w-full rounded-xl border px-3 py-2" placeholder="بريدك الإلكتروني" />
        <textarea className="w-full rounded-xl border px-3 py-2" rows={4} placeholder="نص الرسالة"></textarea>
        <button className="button-primary">أرسل</button>
      </form>
    </div>
  )
}

export default Help