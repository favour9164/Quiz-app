import React from 'react';
import Navbar from '../navbar';
import { NavLink } from 'react-router-dom';

function Navbar2() {
  return (
    <div className="flex items-center justify-between px-6 py-2 bg-[#FCE4EC]">
      {/* Left side – your main Navbar */}
      <div>
        <Navbar />
      </div>

      {/* Right side – your NavLinks */}
      <div className="flex gap-6">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
          isActive ? 'text-blue-700 font-semibold' : 'text-[#001F3F]'
        }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/appquiz"
           className={({ isActive }) =>
          isActive ? 'text-blue-700 font-semibold' : 'text-[#001F3F]'
        }
        >
          Layout
        </NavLink>
      </div>
    </div>
  );
}

export default Navbar2;
