import axios from "axios";
import { useState } from "react";

export default function MapPage() {

    const [gameStart, setGameStart] = useState(null);
    const [selectedUnit, setSelectedUnit] = useState(null);
    const [currentAction, setCurrentAction] = useState(null);
    const [mapGrid, setMapGrid] = useState(null);

    const API_URL = "http://localhost:8080/api/game/"

    function getMap() {
        axios
            .get("http://localhost:8080/api/getmap")
            .then((response) => {
                const data = response.data;
                setMapGrid(data);
            })
            .catch((err) => console.error("errore", err));
    }


    return (
        <>
            <div className="container">
                <div>
                    <button
                        className='btn btn-primary'
                        onClick={getMap}
                    >Genera Mappa</button>
                </div>
                <div className="row ">
                    <div className="col-12">
                        <div className="grid">
                            {
                                mapGrid && mapGrid.tiles.map((row, y) => (

                                    <div key={y} className='grid-row'>
                                        {row.map((tile, x) => (
                                            <div key={`${y}-${x}`} className={`tile ${tile.terrain.toLowerCase()}`}>

                                            </div>
                                        ))}

                                    </div>

                                ))

                            }

                        </div>
                    </div>
                </div>

            </div>

        </>
    )
}
