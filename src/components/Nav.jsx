import { Link } from "react-router-dom"


const Nav = () => {
  return (
  <>
  <div className="bg-amber-700  text-white p-3 flex justifiy-between">
    <div className="bg-gray-700 p-2 font-bold rounded-2xl">
    Logo
    </div>
    <div className="flex gap-15 ml-200 ">
      <Link to='./' className="bg-gray-700 p-2 font-bold rounded-2xl">HOME</Link>
      <Link to='/intactive' className="bg-gray-700 p-2 font-bold rounded-2xl">Intactive</Link>
      <Link to='/Primitive_Values' className="bg-gray-700 p-2 font-bold rounded-2xl">Primitive_Values</Link>
      <Link to='/Non_Primitive_Values' className="bg-gray-700 p-2 font-bold rounded-2xl">Non_Primitive_Values</Link>

    </div>
  </div>
  
  </>
  )
}

export default Nav