import React from 'react'
import Dashboard from './Dashboard'
import Home from './Home'
import { NavLink,Link } from 'react-router-dom'

function Navbar() {
  return (
    <div>
        <ul>
            <li>
                <NavLink to="/" className={({isActive})=> isActive? "active-link":""}>
                Home
                </NavLink>
            </li>
            <li>
                <NavLink to="/about" className={({isActive})=>isActive?"active-link":""}>
                About
                </NavLink>
            </li>
            <li>
                <NavLink to="/dashboard" className={({isActive})=>isActive?"active-link":""}>
                Dashboard
                </NavLink>
            </li>
        </ul>
    </div>
  )
}

export default Navbar