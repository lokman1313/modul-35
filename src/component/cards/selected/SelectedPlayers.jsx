import React from 'react';
import { FaUser } from 'react-icons/fa';
import { MdDelete } from 'react-icons/md';

const SelectedPlayers = ({selectedPlayers,setSelectedPlayers,coin,setCoin}) => {
    console.log(selectedPlayers)
    const handelDeletePlayer=(player)=>{
        console.log(selectedPlayers)
        const filterSelectPlayers= selectedPlayers.filter((selectPlayer)=> selectPlayer.name !== player.name)
        console.log(filterSelectPlayers)
        setSelectedPlayers(filterSelectPlayers)
        setCoin(coin + player.price);
    }
    return (
        <div >
            { selectedPlayers.length === 0 ? 
            <div className='text-center sm:py-30 py-10'>
                <h2 className='text-2xl font-bold'>No player selected Yet</h2>
                <p className='text-xl font-semibold'>Go to Avelable Players</p>
            </div>
            
            :
                selectedPlayers.map(player => {
                    return <div key={player.id} className='flex justify-between items-center p-8 border rounded-xl my-4'>
                        <div className='flex items-center gap-3'>
                            <img className='w-20' src={player.image} alt={player.name} />
                            <div >
                                <h3 className='flex items-center gap-2 font-bold text-lg'><FaUser></FaUser>{player.name}</h3>
                                <p>{player.type}</p>
                            </div>
                        </div>
                        <button onClick={()=>handelDeletePlayer(player)} className='btn text-red-500'> <MdDelete></MdDelete> </button>
                    </div>
                })
            }
        </div>
    );
};

export default SelectedPlayers;