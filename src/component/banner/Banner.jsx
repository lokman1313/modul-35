import React from 'react';
import bgImage from '../../assets/bg-shadow.png';
import logo from '../../assets/banner-main.png'
const Banner = () => {
    return (
        <div
          className="bg-neutral hero rounded-2xl my-10"
          style={{
            backgroundImage: `url(${bgImage})`
          }}
        >
          {/* <div className="hero-overlay"></div>  */}
          <div className=" text-neutral-content ">
            <div className="flex flex-col items-center justify-center text-center space-y-5 p-5">
              <img className='w-65 py-8' src={logo} alt="" />
              <h1 className='text-4xl font-bold'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
              <p className='text-2xl'>Beyond Boundaries Beyond Limits</p>
              <button className="btn btn-primary">Claim Free Credit</button>
            </div>
          </div>
        </div>
    );
};

export default Banner;