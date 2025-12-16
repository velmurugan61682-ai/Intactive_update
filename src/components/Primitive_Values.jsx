import React, { useState } from "react";

const Primitive_Values=()=>{
  // NUMBER
  const [count, setCount]=useState(0);

  const handleClick=() =>{
    setCount((prev)=>prev+1);
  };

  // STRING
  const [name, setName]=useState("");
  const [submittedName, setSubmittedName]=useState("");

  // onChange
  const handleChange =(e)=>{
    setName(e.target.value);
  };

  // onSubmit
  const handleSubmit=(e)=>{
    e.preventDefault();
    setSubmittedName(name);
    setName("");
  };

  // BOOLEAN
  const[isOn,setIsOn] =useState(false);

  return (
    <>
      {/* NUMBER – onClick */}
      <div className="bg-gray-600 text-white font-bold p-4 flex flex-col items-center gap-3">
        <h1>Primitive Values (useState)</h1>

        <h2 className="bg-black px-3 rounded">NUMBER</h2>
        <p>Count: {count}</p>

        <button
          onClick={handleClick}
          className="bg-white text-black px-4 py-2 rounded"
        >
          Increment (onClick)
        </button>
      </div>

      {/* STRING – onChange + onSubmit */}
      <div className="bg-red-500 text-white font-bold p-4 flex flex-col items-center gap-3">
        <h2 className="bg-black px-3 rounded">STRING</h2>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={name}
            onChange={handleChange}
            placeholder="Enter name"
            className="text-black px-2 rounded"
          />

          <button
            type="submit"
            className="bg-white text-black px-3 rounded"
          >
            Submit (onSubmit)
          </button>
        </form>

        <p>Submitted Name: {submittedName}</p>
      </div>

      {/* BOOLEAN – onClick */}
      <div className="bg-black text-white font-bold p-4 flex flex-col items-center gap-3">
        <h2 className="bg-white text-black px-3 rounded">BOOLEAN</h2>

        <p>Status: {isOn ? "ON" : "OFF"}</p>

        <button
          onClick={()=>setIsOn((prev)=>!prev)}
          className="bg-white text-black px-4 py-2 rounded"
        >
          Toggle (onClick)
        </button>
      </div>
    </>
  );
};

export default Primitive_Values;
