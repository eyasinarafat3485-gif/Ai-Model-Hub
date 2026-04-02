import React from 'react';
// import Players from '../Players/Players';
import {MdDelete} from "react-icons/md"
import { FaUser } from 'react-icons/fa';

const SelectedPlayers = ({selectedPlayers, setSelectedPlayers, setCoin, coin}) => {
    console.log(selectedPlayers, "selectedPlayers")

    const handleDeletedPlayer= (player)=>{
        console.log(selectedPlayers, "selectedPlayers")
        const filteredPlayers= selectedPlayers.filter(selectedPlayer => selectedPlayer.playerName !==player.playerName)
        console.log(filteredPlayers)
        setSelectedPlayers(filteredPlayers)
        setCoin(coin + player.price)
    }

    return (
        <div>
            <div className='space-y-5'>
            {selectedPlayers.length === 0 ?
            <div className='h-70 flex items-center justify-center flex-col gap-5'>
                <h2 className='font-semibold text-xl'>No players selected yet</h2>
                <p>Go to Available tab to select player</p>
            </div> 
            : selectedPlayers.map((player, ind)=>{
                    return (
                    <div key={ind} className='flex items-center gap-6 justify-between p-7 rounded-2xl border'> 
                    <div className='flex items-center gap-6'>
                        <img className='h-20 w-auto rounded-md' src={player.playerImage} alt="" />
                        <div>
                            <h2 className='flex items-center gap-2 font-semibold text-2xl'><FaUser />{player.playerName}</h2>
                            <p>{player.playerType}</p>
                        </div>

                    </div>
                    <button className='btn text-red-500' onClick={()=>handleDeletedPlayer(player)}>
                       <MdDelete></MdDelete>
                    </button>
                    </div>
                    )
                })
            }
        </div>
        </div>
    );
};

export default SelectedPlayers;