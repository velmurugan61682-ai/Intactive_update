import React, { useState } from 'react'

const Primitive_Values = () => {
    const[count,setcount]=useState(0)
    const handlecount=()=>{
        setcount(count+1)
    }
    const[string,setstring]=useState("vel")
    const handlestring=()=>{
        setstring("murugan")
    }
    const [isOn,setIsOn] = useState(false);
  return (
    <>
    <div className=' bg-gray-600 text-white font-bold h-40 gap-5 flex flex-col items-center'>
        <h1 className='flex-col'>Primitive values in useState()</h1>
        <div className=''>
            <h1 className='bg-black w-20 rounded-2xl p-1'>NUMBER</h1>
            <h1 > count:{count}</h1>
            <button onClick={handlecount} className='bg-white rounded-2xl p-2 text-black'>click increament</button>
        </div>
    </div>
    <div className=' bg-red-500 p-5 text-white font-bold h-40 gap-5 flex flex-col items-center'>
        <div className=''>
            <h1 className='bg-black w-20 rounded-2xl p-3'>strings</h1>
            <h1 > name:{string}</h1>
            <button onClick={handlestring} className='bg-white rounded-2xl p-2 text-black'>click increament</button>
        </div>
    </div>
    <div className=' bg-black p-5 text-white font-bold h-40 gap-5 flex flex-col items-center'>
        <div>
            <h1 className='bg-white w-20 rounded-2xl p-3 text-black'>boolean</h1>
             
            <p> current:{isOn ? "ON" : "OFF"}</p>
            <button onClick={()=>setIsOn(!isOn)} className='bg-white rounded-2xl p-2 text-black'>click increament</button>
        </div>
        
    </div>
    
    
    </>
  )
}

export default Primitive_Values 