import { Link } from "react-router";
import './App.css';

function HomePage(){
  return(
    <>
      <h1 style={{ backgroundColor: 'red', color: 'white', fontSize: '32px' }}>Home Page</h1>
      <Link to='/login' className="first">Login</Link>
      <Link to='/register'>Register</Link>
    </>
  )
}; 

export default HomePage; 