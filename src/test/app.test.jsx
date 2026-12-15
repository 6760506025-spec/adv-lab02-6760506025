import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { AppProvider } from '../context/AppContext'
import App from '../App'

function renderApp(route = '/') {
  return render(<MemoryRouter initialEntries={[route]}><AppProvider><App /></AppProvider></MemoryRouter>)
}

test('แสดงหน้า Home และชื่อโครงการ', () => {
  renderApp()
  expect(screen.getByRole('heading', { name: /เว็บแนะนำโครงการ/ })).toBeInTheDocument()
})

test('เปิดหน้า Items ผ่าน route ได้', () => {
  renderApp('/items')
  expect(screen.getByRole('heading', { name: 'Items' })).toBeInTheDocument()
})

test('เปิดหน้า About ผ่าน route ได้', () => {
  renderApp('/about')
  expect(screen.getByRole('heading', { name: 'เกี่ยวกับโครงการ' })).toBeInTheDocument()
})

test('แสดง validation เมื่อส่งฟอร์มว่าง', async () => {
  renderApp('/items')
  await userEvent.click(screen.getByRole('button', { name: 'บันทึกรายการ' }))
  expect(await screen.findAllByRole('alert')).toHaveLength(4)
})

test('เพิ่มรายการที่กรอกถูกต้องได้', async () => {
  renderApp('/items')
  await userEvent.type(screen.getByLabelText('ชื่อรายการ'), 'Router Demo')
  await userEvent.selectOptions(screen.getByLabelText('หมวดหมู่'), 'React')
  await userEvent.type(screen.getByLabelText('ผู้รับผิดชอบ'), 'บาฮารี')
  await userEvent.type(screen.getByLabelText('อีเมล'), 'student@example.com')
  await userEvent.click(screen.getByRole('button', { name: 'บันทึกรายการ' }))
  expect(await screen.findByText('Router Demo')).toBeInTheDocument()
})

test('แสดง Empty state หลังล้างรายการ', async () => {
  renderApp('/items')
  await userEvent.click(screen.getByRole('button', { name: 'ล้างรายการ' }))
  expect(screen.getByText(/ยังไม่มีรายการ/)).toBeInTheDocument()
})

test('แสดง Error state เมื่อใช้ชื่อ error', async () => {
  renderApp('/items')
  await userEvent.type(screen.getByLabelText('ชื่อรายการ'), 'error')
  await userEvent.selectOptions(screen.getByLabelText('หมวดหมู่'), 'UX')
  await userEvent.type(screen.getByLabelText('ผู้รับผิดชอบ'), 'บาฮารี')
  await userEvent.type(screen.getByLabelText('อีเมล'), 'student@example.com')
  await userEvent.click(screen.getByRole('button', { name: 'บันทึกรายการ' }))
  expect(await screen.findByText(/เกิดข้อผิดพลาด/)).toBeInTheDocument()
})
