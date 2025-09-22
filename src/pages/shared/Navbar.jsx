import React, { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import AuthContext from "../../context/AuthContex/AuthContext";
import jobIcon from "../../assets/lottie/job2.png";

const Navbar = () => {
  const { user, signOutUser } = useContext(AuthContext);

  const handleSignOut = () => {
    signOutUser()
      .then(() => {
        console.log("successful sign out");
      })
      .catch((error) => {
        console.log(error, "failed to signout");
      });
  };

  const links = (
    <div >
      <li className="space-x-3">
        <NavLink className='btn' to="/">Home</NavLink>
        <NavLink className='btn' to="/myApplications">My Applications</NavLink>
        <NavLink className='btn' to="/addJob">Add Job</NavLink>
        <NavLink className='btn' to="/myPostedJobs">My Posted Jobs</NavLink>
        

      </li>

      
    </div>
  );
  return (
    <div className="navbar bg-base-100">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <a className="btn btn-ghost text-xl">
          <img className="bg-blue-300 w-10 h-10 rounded-lg" src={jobIcon} alt="" />
          JOB PORTAL
        </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className=" ">{links}</ul>
      </div>
      <div className="navbar-end">
        {user ? (
          <>
            <button onClick={handleSignOut} className="btn">
              Log Out
            </button>
          </>
        ) : (
          <>
            <Link to="/register">Register</Link>
            <Link to="/signIn">
              {" "}
              <button className="btn">Sign In</button>
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
