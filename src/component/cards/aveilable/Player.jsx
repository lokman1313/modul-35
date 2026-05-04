import React, { useState } from 'react';
import { FaFlag, FaUser } from 'react-icons/fa';
import { toast } from 'react-toastify';



const Player = ({player,setCoin,coin,setSelectedPlayers,selectedPlayers}) => {

  const handelPlayers=()=>{
    const newCoin=coin-player.price;
    
    if(newCoin >=0){
      setCoin(coin - player.price);
    }
    else{
      toast.warning('Not Enough Coin');
      return ;
    }
    toast.success(`You Successfully Select ${player.name}`)
    setIsSellected(true);

    setSelectedPlayers([...selectedPlayers,player])
  }
  
  const [isSellected,setIsSellected]=useState(false);
    return (
        <div className="card bg-base-100 w-100 shadow-sm mx-auto">
  <figure>
    <img
      src={player.image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title"><FaUser></FaUser> {player.name}</h2>
    <div className='flex justify-between items-center'>
        <div className='flex justify-between items-center gap-6'>
        <FaFlag></FaFlag> <p>{player.country}</p>
        </div>
        <button className='btn'>{player.type}</button>
    </div>
     <div className="divider"></div>
    <p className='font-bold'>Rating : {player.rating}</p>
    <div className="flex justify-between items-center font-bold">
        <p>{player.battingStyle}</p>
        <p className='text-right'>{player.bowlingStyle}</p>
    </div>
    <div className="flex justify-between items-center gap-4">
        <h2 className='font-semibold'>Price : ${player.price}</h2>
      <button 
      onClick={handelPlayers}
      disabled={isSellected ? true : false}
      className="btn">{isSellected === true ? 'Sellected' : 'Choose Player'}
      </button>
    </div>
  </div>
</div>
    );
};

export default Player;