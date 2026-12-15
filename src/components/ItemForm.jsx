import useForm from '../hooks/useForm'
import { validateItem } from '../utils/validation'

const initialValues = { title: '', category: '', owner: '', email: '' }

export default function ItemForm({ onSubmit, loading }) {
  console.log('ItemForm render')
  const { values, errors, handleChange, handleSubmit } = useForm(
    initialValues,
    validateItem,
    onSubmit,
  )

  return (
    <form className="item-form" onSubmit={handleSubmit} noValidate>
      <h2>เพิ่มรายการใหม่</h2>
      <label>ชื่อรายการ<input name="title" value={values.title} onChange={handleChange} /></label>
      {errors.title && <small role="alert">{errors.title}</small>}
      <label>หมวดหมู่<select name="category" value={values.category} onChange={handleChange}>
        <option value="">เลือกหมวดหมู่</option><option>React</option><option>Hooks</option><option>UX</option>
      </select></label>
      {errors.category && <small role="alert">{errors.category}</small>}
      <label>ผู้รับผิดชอบ<input name="owner" value={values.owner} onChange={handleChange} /></label>
      {errors.owner && <small role="alert">{errors.owner}</small>}
      <label>อีเมล<input name="email" type="email" value={values.email} onChange={handleChange} /></label>
      {errors.email && <small role="alert">{errors.email}</small>}
      <button disabled={loading} type="submit">{loading ? 'กำลังบันทึก…' : 'บันทึกรายการ'}</button>
    </form>
  )
}
