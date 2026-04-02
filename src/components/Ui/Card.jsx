import React, { useState } from 'react';
import { FaUser, FaFlag } from 'react-icons/fa';
import { toast } from 'react-toastify';


const Card = ({ player, setCoin, coin, selectedPlayers, setSelectedPlayers }) => {
    const [isSelected, setIsSelected]= useState(false);

    const handleChoosePlayer= ()=>{
         let newCoin= coin- player.price;
        if(newCoin >=0){
            setCoin(coin-player.price); 
        }
        else{
            toast.error("Not enough coin to purchase this player")
            return;
        }
       
        toast.success(`${player.playerName} is selected`)
        setIsSelected(true);
        setSelectedPlayers([...selectedPlayers, player])

       
         
    }

    return (
        <div className="card bg-base-100 shadow-sm">
            <figure>
                <img className='p-5 rounded-md max-h-70 min-h-70 max-w-70'
                    src={player?.playerImage}
                    alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title"><FaUser />{player.playerName}</h2>

                <div className='flex justify-between items-center'>
                    <div className='flex items-center gap-3'>
                        <FaFlag />
                        <p>{player.playerCountry}</p>
                    </div>
                    <button className='btn'>{player.playerType}</button>
                </div>
                <div className="divider"></div>

                <h2 className='font-bold'>Rating({player.rating})</h2>
                <div className='flex font-bold justify-between'>
                    <p>{player.battingStyle}</p>
                    <p className='text-right'>{player.bowlingStyle}</p>
                </div>

                <div className="card-actions justify-between items-center">
                    <p className='font-semibold'>${player.price}</p>
                    <button className="btn " onClick={handleChoosePlayer} disabled={isSelected ? true : false}>{isSelected === true ? "Selected" : "Choose Player"}</button>
                </div>
            </div>
        </div>
    );
};

export default Card;