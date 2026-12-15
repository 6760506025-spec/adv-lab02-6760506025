export function validateItem(values) {
  const errors = {}
  if (!values.title.trim()) errors.title = 'กรุณากรอกชื่อรายการ'
  if (!values.category) errors.category = 'กรุณาเลือกหมวดหมู่'
  if (!values.owner.trim()) errors.owner = 'กรุณากรอกผู้รับผิดชอบ'
  if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = 'รูปแบบอีเมลไม่ถูกต้อง'
  return errors
}
