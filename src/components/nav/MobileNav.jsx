import React, { useState } from 'react';
import { FaBars, FaTimes, FaShoppingBasket, FaUser, FaBox } from 'react-icons/fa';
import logo from '../../assets/images/home/logo.png';
import { useNavigate } from 'react-router-dom';

function MobileNav() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="w-full  fixed top-0 left-0 z-20 ">
        {/* Navbar header */}
      <div className="flex justify-between items-center px-4 py-3 ">
        {/* Logo */}
        <img
          src={logo}
          alt="logo"
          className="w-28 cursor-pointer p-2 backdrop-blur-lg rounded-xl "
          onClick={() => navigate('/')}
        />

        {/* Menu toggle button */}
        <button onClick={() => setOpen(!open)} className="text-3xl p-2 bg-white/25 backdrop-blur-xl rounded-lg">
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Dropdown menu */}
      {open && (
         <div
        className={`absolute top-[1.3rem]  right-[4rem] h-auto w-[35%]  backdrop-blur-md shadow-lg rounded-xl transform transition-transform duration-300 ease-in-out ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <ul className="flex flex-col items-center px-6 py-6 space-y-5 text-lg font-semibold">
          <li onClick={() => { navigate('/collections'); setOpen(false); }} className="cursor-pointer">Collections</li>
          <li onClick={() => { navigate('/blog'); setOpen(false); }} className="cursor-pointer">Blog</li>
          <li onClick={() => { navigate('/support'); setOpen(false); }} className="cursor-pointer">Support</li>
          <li className="flex gap-6 text-xl pt-4">
            <FaUser onClick={() => { navigate('/address'); setOpen(false); }} className="cursor-pointer" />
            <FaShoppingBasket onClick={() => { navigate('/cart'); setOpen(false); }} className="cursor-pointer" />
            <FaBox onClick={() => { navigate('/orders'); setOpen(false); }} className="cursor-pointer" />
          </li>
        </ul>
      </div>
      )}
    </div>
  );
}

export default MobileNav;
