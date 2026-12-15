import { NavLink } from 'react-router-dom'

export default function Header() {
  console.log('Header render')
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <NavLink className="brand" to="/">ADV LAB02</NavLink>
        <nav aria-label="เมนูหลัก">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/items">Items</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </div>
    </header>
  )
}
