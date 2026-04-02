import React from 'react';
import dollerImg from '../assets/dollar 1.png'
import logo from '../assets/logo.png'

const Navbar = ({coin}) => {
    return (
        <div className="navbar bg-base-100 shadow-sm flex px-31">
            <div className="flex-1 ">
                <img className='w-12 h-12' src={logo} alt="" />
            </div>
            <div className="flex space-x-10 text-[18px] ">
                <p className='hover:bg-amber-300 rounded-md p-1 cursor-pointer' >Home</p>
                <p className='hover:bg-amber-300 rounded-md p-1 cursor-pointer'>Fixture</p>
                <p className='hover:bg-amber-300 rounded-md p-1 cursor-pointer'>Teams</p>
                <p className='hover:bg-amber-300 rounded-md p-1 cursor-pointer'>Schedules</p>
                <button className="flex justify-between items-center gap-2 font-bold text-xl">
                  {coin} Coins
                    <img src={dollerImg} alt="" />
                </button>
            </div>
        </div>
    );
};

export default Navbar;