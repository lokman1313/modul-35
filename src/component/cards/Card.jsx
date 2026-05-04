import React, { use, useState } from 'react';
import SelectedPlayers from './selected/SelectedPlayers';
import AvelablePlayers from './aveilable/AvelablePlayers';

const Card = ({playersData,setCoin,coin}) => {
    const players =use(playersData);

    // button toggol 
    const [btnType,setBtnType]=useState('Available')

    //button toggol with avelable players and selected players
    const [selectedPlayers,setSelectedPlayers]=useState([])
   
    return (
        <div>

           <div className='flex justify-between items-center mb-5'>
            { btnType==="Available" ? <h2 className='text-2xl font-bold'>Available Players</h2> : <h2 className='text-2xl font-bold'>Selected Player ({players.length}/{selectedPlayers.length})</h2>}

            <div>
                <button 
                onClick={()=>setBtnType('Available')}
                className={`btn ${btnType === 'Available' ? 'bg-[#E7FE29]' : 'btn'}  rounded-r-none rounded-l-xl`}>Available</button>
                <button 
                onClick={()=>setBtnType('Selected')}
                className={`btn ${btnType === 'Selected' ? 'bg-[#E7FE29]' : 'btn'}  rounded-l-none rounded-r-xl`} >Selected ({selectedPlayers.length})</button>
            </div> 
           </div>

            {btnType === 'Available' ? <AvelablePlayers players={players} setCoin={setCoin} coin={coin} setSelectedPlayers={setSelectedPlayers} selectedPlayers={selectedPlayers}></AvelablePlayers> : <SelectedPlayers selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers} coin={coin} setCoin={setCoin}></SelectedPlayers>}
        </div>
    );
};

export default Card;