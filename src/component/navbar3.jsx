import React from 'react'
import { Link } from 'react-router-dom';

function Navbar3() {
  return (
<div className="flex items-center justify-between px-6 py-8 bg-[#FCE4EC]">

<div className="flex items-center gap-3 px-3">
  <Link 
    to="/dashboard" 
    className="flex items-center gap-2 px-2 py-1 rounded hover:bg-[#F8BBD0]"
  >
    <img src="/arrow.png" alt="Back" className="w-6" />
    <h2>Back</h2>
  </Link>

  <h2 className="font-semibold">Create New Quiz</h2>
</div>


      <button className="flex items-center gap-2 px-3 py-1 rounded bg-[#F8BBD0]">
        <img src="/save.png" alt="Save" className="w-5" />
        <span>Save</span>
      </button>

    </div>
  );
}

export default Navbar3;

