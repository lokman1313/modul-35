import React from 'react';
import Player from './Player';


const AvelablePlayers = ({players,setCoin,coin,selectedPlayers,setSelectedPlayers}) => {
    // console.log(players,'players')
    return (
       
        <div className='grid md:grid-cols-3 gap-3 '>

    {
        players.map(player =>{
            return     <Player key={player.id} player={player} setCoin={setCoin} coin={coin} setSelectedPlayers={setSelectedPlayers} selectedPlayers={selectedPlayers}></Player>
        })
    }
    
        </div>
        
    );
};

export default AvelablePlayers;