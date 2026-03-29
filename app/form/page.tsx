import { FormDemo } from "./form-demo";

export default function FormPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(251,146,60,0.22),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(245,158,11,0.18),transparent_32%),linear-gradient(180deg,#fff7ed_0%,#fffbeb_42%,#ffffff_100%)] text-zinc-950">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center gap-8 px-6 py-16 sm:px-10">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-orange-500">
            Form Demo
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Route /form สำหรับทดลองฟอร์มพร้อมตรวจข้อมูลด้วย zod
          </h1>
          <p className="text-base leading-7 text-zinc-600 sm:text-lg">
            หน้านี้มีฟิลด์ name, price และ description พร้อม validation และแสดงผลค่าที่กรอกหลัง submit สำเร็จ
          </p>
        </div>

        <FormDemo />
      </section>
    </main>
  );
}