
import React from 'react'
import ThemeSwap from './ThemeSwap'
import { Menu, Search, Bell } from 'lucide-react'
import { NavLink } from 'react-router'

const NavBar = () => {
  return (
    <div className="navbar bg-[#102B50] text-white shadow-lg px-4 md:px-8">

      <div className="navbar-start">
        <div className="dropdown">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle text-white hover:bg-blue-500/20"
          >
            <Menu size={23} />
          </div>

          <ul
            tabIndex={-1}
            className="menu menu-sm dropdown-content bg-[#183B65] text-white rounded-xl z-50 mt-3 w-52 p-2 shadow-xl"
          >
            <li><NavLink to="/">Homepage</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/register">Register</NavLink></li>
            <li><NavLink to="/login">Login</NavLink></li>
          </ul>
        </div>
      </div>

      <div className="navbar-center">
        <a className="btn btn-ghost text-lg md:text-xl font-bold text-white hover:bg-transparent">
          Welcome
        </a>
      </div>

      <div className="navbar-end gap-1">
        <button className="btn btn-ghost btn-circle text-white hover:bg-blue-500/20">
          <Search size={21} />
        </button>

        <button className="btn btn-ghost btn-circle text-white hover:bg-blue-500/20">
          <div className="indicator">
            <Bell size={21} />
            <span className="badge badge-xs badge-info indicator-item"></span>
          </div>
        </button>

        <ThemeSwap />
      </div>

    </div>
  )
}

export default NavBar
