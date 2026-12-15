export default function ProjectCard({ title, category, owner }) {
  return (
    <article className="card">
      <span className="pill">{category}</span>
      <h3>{title}</h3>
      <p>ผู้รับผิดชอบ: {owner}</p>
    </article>
  )
}
