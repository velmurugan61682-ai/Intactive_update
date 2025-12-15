import React from 'react';

const Intactive = () => {

  const handleClick=()=>{
    alert("button clicked");
  };

  const handleSubmit=(e)=> {
    e.preventDefault();
    alert("form submitted");
  };

  const handleChange=()=>{
    console.log("inputChanged");
  };

  const handleMouseOver=()=>{
    console.log("mouseover");
  };

  const handleMouseDown=()=>{
    console.log("mousedown");
  };

  const handleMouseEnter=()=>{
    console.log("mouseenter");
  };

  return (
    <div className=' bg-fuchsia-700 flex flex-col items-center justify-center gap-6' >

    <h1> Click Event </h1>
      <div className="p-4 bg-white rounded shadow">
        <button
          onClick={handleClick}
          className="px-6 py-2 bg-blue-600 text-white rounded"
        >
          Click Event
        </button>
      </div >
       <div className='bg-red-600'>
      <h1>Mouse Over </h1>
      <div
        onMouseOver={handleMouseOver}
        className="p-4 w-56 h-20 bg-green-500 text-white flex items-center justify-center rounded"
      >
        Mouse Over
      </div>
      </div>
<h1> Mouse Enter</h1>
      <div
        onMouseEnter={handleMouseEnter}
        className="p-4 w-56 h-20 bg-purple-500 text-white flex items-center justify-center rounded"
      >
        Mouse Enter
      </div>

    <h1> Mouse Down</h1>
      <div
        onMouseDown={handleMouseDown}
        className="p-4 w-56 h-20 bg-red-500 text-white flex items-center justify-center rounded cursor-pointer"
      >
        Mouse Down
      </div>

      <h1> Form Events</h1>
      <div className="p-4 bg-white rounded shadow">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-100">
          <input
            type="text"
            placeholder="Type here"
            onChange={handleChange}
            className="border p-2 rounded"
          /><button
            type="submit"
            className="bg-black text-white px-4 py-2 rounded"
          >
            Submit
          </button>

          
        </form>
      </div>

    </div>
  );
};

export default Intactive;
