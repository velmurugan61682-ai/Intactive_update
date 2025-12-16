import React, { useState } from 'react'

const Non_Primitive_Values=()=>{
    const [user,setUser] = useState({
    name:"Vel",
    role:"Frontend Developer",
    age:22,
  });
   const [items,setItems]=useState(["Apple","Banana"]);
   const [users, setUsers] = useState([
    { id: 1, name: "Vel", role: "Frontend Developer", age: 22 },
    { id: 2, name: "Arun", role: "Backend Developer", age: 24 },
  ]);
  
  const increaseAge =(id)=>{
    const updatedUsers = users.map((user)=>
      user.id === id
        ? { ...user,age:user.age+1 }
        : user
    );
    setUsers(updatedUsers);
  };

  return (
    <>
    <div className='bg-gray-600 text-white font-bold h-50 gap-5 flex flex-col items-center'>
        <h1>non-primitive value</h1>
        <div>
        <p className='bg-fuchsia-400 w-20 rounded p-2 text-black'>object</p>
            <h1>name: {user.name}</h1>
            <h1>role: {user.role}</h1>
            <h1>age: {user.age}</h1>
            <button className='bg-red-400 p-2 rounded-3xl' onClick={()=>setUser({ ...user,age:user.age+1})}>age increacment</button>

        </div>
    </div>
        <div className='bg-red-500 text-white font-bold h-100 gap-5 flex flex-col items-center'>

        <h1>array</h1>
        <div>
            
             <ul>
        {items.map((item,i) => (
          <li key={i}>list:{item}</li>
        ))}
      </ul>

      <button  className='bg-amber-500 p-2 rounded-3xl text-black' onClick={() =>
        setItems([...items,"Orange"])
      }>
        Add Item
      </button>

        </div>
    </div>
      <div className=" bg-black flex justify-center items-center">
      <div className="bg-black p-6 w-200">
        <h1 className="text-xl text-amber-100 font-bold text-center">
          Array of Objects
        </h1>

        {users.map((user) => (
          <div
            key={user.id} className='text-white'
            
          >
            <h2 className="font-semibold">{user.name}</h2>
            <p className="text-sm text-amber-700">{user.role}</p>
            <p>Age: {user.age}</p>

            <button
              onClick={() => increaseAge(user.id)}
              className="mt-2 bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
            >
              Increase Age
            </button>
          </div>
        ))}
      </div>
    </div>
  


    
    </>
  )
}

export default Non_Primitive_Values