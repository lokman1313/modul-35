import React from 'react';
import Currency from '../../assets/Currency.png'
const Navbar = ({coin}) => {
    return (
        <div className="navbar bg-base-100 shadow-sm">
  <div className="flex-1">
    <a className="btn btn-ghost text-xl">daisyUI</a>
  </div>
  <div className="flex-none">
    <button className='btn flex justify-between items-center gap-2 text-lg font-bold'>
      {coin} Coin
      <img src={Currency} alt="" /></button>
  </div>
</div>
    );
};

export default Navbar;