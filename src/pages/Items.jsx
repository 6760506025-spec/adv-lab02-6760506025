import ItemForm from '../components/ItemForm'
import ProjectCard from '../components/ProjectCard'
import { useAppContext } from '../context/AppContext'

export default function Items() {
  console.log('Items render')
  const { items, status, addItem, clearItems } = useAppContext()
  return (
    <section>
      <div className="page-heading"><div><p className="eyebrow">Shared Context</p><h1>Items</h1></div>
        <button className="secondary" onClick={clearItems}>ล้างรายการ</button></div>
      {status === 'error' && <p className="status error" role="alert">เกิดข้อผิดพลาด กรุณาลองใหม่</p>}
      {items.length === 0 ? <p className="status empty">ยังไม่มีรายการ โปรดเพิ่มรายการใหม่</p> :
        <div className="card-grid">{items.map((item) => <ProjectCard key={item.id} {...item} />)}</div>}
      <ItemForm onSubmit={addItem} loading={status === 'loading'} />
    </section>
  )
}
