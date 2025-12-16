import React, { useState } from "react";

const Non_Primitive_Values=()=>{
  // object
  const [user,setUser]=useState({
    name: "Vel",
    role: "Frontend Developer",
    age: 22,
  });

  // array
  const [items,setItems]=useState(["Apple","Banana"]);
  const [newItem,setNewItem]=useState("");

  // array of objects
  const [users,setUsers] = useState([
    { id: 1, name: "Vel", role: "Frontend Developer", age: 22 },
    { id: 2, name: "Arun", role: "Backend Developer", age: 24 },
  ]);

  // onClick example
  const increaseUserAge=()=>{
    setUser({ ...user, age: user.age + 1 });
  };

  // onChange example
  const handleChange=(e)=> {
    setNewItem(e.target.value);
  };

  // onSubmit example
  const handleSubmit=(e)=>{
    e.preventDefault();
    if(newItem.trim() === "") return;
    setItems([...items, newItem]);
    setNewItem("");
  };

  // array of objects onClick
  const increaseAge=(id)=>{
    const updatedUsers = users.map((u) =>
      u.id === id ? { ...u,age:u.age+1 } : u
    );
    setUsers(updatedUsers);
  };

  return (
    <>
      {/* OBJECT */}
      <div className="bg-gray-600 text-white font-bold gap-5 flex flex-col items-center p-5">
        <h1>Non-Primitive Value – Object</h1>
        <h2>Name: {user.name}</h2>
        <h2>Role: {user.role}</h2>
        <h2>Age: {user.age}</h2>

        <button
          className="bg-red-400 p-2 rounded-3xl"
          onClick={increaseUserAge}
        >
          Age Increment (onClick)
        </button>
      </div>

      {/* ARRAY */}
      <div className="bg-red-500 text-white font-bold gap-5 flex flex-col items-center p-5">
        <h1>Array</h1>

        <ul>
          {items.map((item, i) => (
            <li key={i}>List: {item}</li>
          ))}
        </ul>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={newItem}
            onChange={handleChange}
            className="text-black p-1 rounded"
            placeholder="Add item"
          />

          <button
            type="submit"
            className="bg-amber-500 p-2 rounded text-black"
          >
            Add Item (onSubmit)
          </button>
        </form>
      </div>

      {/* ARRAY OF OBJECTS */}
      <div className="bg-black flex justify-center items-center p-5">
        <div className="p-6">
          <h1 className="text-xl text-amber-100 font-bold text-center">
            Array of Objects
          </h1>

          {users.map((u) => (
            <div key={u.id} className="text-white mt-4 border p-3 rounded">
              <h2>{u.name}</h2>
              <p className="text-amber-700">{u.role}</p>
              <p>Age: {u.age}</p>

              <button
                onClick={() => increaseAge(u.id)}
                className="mt-2 bg-green-500 px-3 py-1 rounded"
              >
                Increase Age (onClick)
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Non_Primitive_Values;
