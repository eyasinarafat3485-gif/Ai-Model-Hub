import React from 'react';
// import bannerBg from '../../assets/bg-shadow.png'
import banner from '../../assets/banner-main.png'

const Banner = () => {
    return (
        <div className='w-[80%] mx-auto bg-red-500 h-full mt-10 mb-10 rounded-3xl'>
            {/* <img className='absolute rounded-3xl mx-auto w-[80%] md:h-[81.5%] h-[70%]' src={bannerBg} alt="" /> */}
            <img className='relative  mx-auto pt-10 ' src={banner} alt="" />

            <div className='mx-auto text-center pt-7 space-y-4'>
            <h1 className='text-4xl font-bold text-white'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
            <p className='text-gray-300 text-xl'>Beyond Boundaries Beyond Limits</p>
            
            <button className="border-[#222222] font-bold border-10 mb-5 outline-2 outline-amber-300 py-3 px-7 bg-amber-300 rounded-2xl hover:scale-105 transition-transform cursor-pointer">Claim Free Credit</button>
            </div>
        </div>
    );
};

export default Banner;