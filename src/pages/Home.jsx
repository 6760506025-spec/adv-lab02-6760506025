import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="hero">
      <p className="eyebrow">React + Vite Project</p>
      <h1>เว็บแนะนำโครงการ ADV LAB02</h1>
      <p>ตัวอย่าง Component Architecture, Router, Context, Custom Hook, Form Validation และ Vitest</p>
      <Link className="button-link" to="/items">ดูรายการโครงการ</Link>
    </section>
  )
}
