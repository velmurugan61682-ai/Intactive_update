import { Link } from "react-router-dom"


const Nav = () => {
  return (
  <>
  <div className="bg-amber-700  text-white p-3 flex justifiy-between">
    <div className="bg-gray-700 p-2 font-bold rounded-2xl">
    Logo
    </div>
    <div className="flex gap-40 ml-280 ">
      <Link to='./' className="bg-gray-700 p-2 font-bold rounded-2xl">HOME</Link>
      <Link to='/intactive' className="bg-gray-700 p-2 font-bold rounded-2xl">Intactive</Link>

    </div>
  </div>
  
  </>
  )
}

export default Nav