import React from 'react';
import Card from '../../Ui/Card'

const AvailablePlayer = ({ players, setCoin, coin, selectedPlayers, setSelectedPlayers}) => {
    // console.log(players, 'players')
    return (
        <div>
            <div className='grid md:grid-cols-3 gap-5'>
            {
                players.map((player, ind) => {
                    // console.log(player)
                    return (
                     <Card key={ind} player={player} setCoin={setCoin} coin={coin} selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers}></Card>
                    );
                })
            };
            </div>

        </div>
    );
};

export default AvailablePlayer;