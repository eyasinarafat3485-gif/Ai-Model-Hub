import React, { use, useState } from 'react';
import AvailablePlayer from './AvailablePlayer/AvailablePlayer';
import SelectedPlayers from '../SelectedPlayers/SelectedPlayers';


const Players = ({ playersPromise, setCoin, coin }) => {
    // console.log(playersPromise);
    const players = use(playersPromise);
    // console.log(players);
    const [selectedType, setselectedType] = useState("available")
    // console.log(selectedType);
    const [selectedPlayers, setSelectedPlayers]= useState([])
    return (
        <div className='w-[88%] mx-auto '>

            <div className='flex justify-between gap-4 items-center mb-10'>
                {selectedType === "available" ? <h2 className='font-bold text-3xl'>Available Players</h2> : <h2 className='font-bold text-3xl'>Selected Players ({selectedPlayers.length}/{players.length})</h2>}
                <div>
                    <button onClick={() => setselectedType("available")} className={`btn ${selectedType === "available" ? "bg-amber-300" : ""} rounded-r-none rounded-l-lg`}>Available</button>

                    <button onClick={() => setselectedType("selected")} className={`btn ${selectedType === "selected" ? "bg-amber-300" : ""} rounded-l-none rounded-r-lg`}>Selected({selectedPlayers.length})</button>
                </div>
            </div>

            {selectedType === "available" ? (<AvailablePlayer players={players} setCoin={setCoin} coin={coin} setSelectedPlayers={setSelectedPlayers} selectedPlayers={selectedPlayers}></AvailablePlayer>) 
            : (<SelectedPlayers selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers} coin={coin} setCoin={setCoin}></SelectedPlayers>)}
        </div>
    );
};

export default Players;