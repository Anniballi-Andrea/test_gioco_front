import axios from "axios";
import { useState } from "react"



import { useGame } from "../context/GameContext";
import GameMap from "../components/GameMap";
import Sidebar from "../components/Sidebar";




export default function GamePage() {

    const {
        gameState,
        selectedUnit,
        setSelectedUnit,
        currentAction,
        setCurrentAction,
        handleStartGame,
        handleStartMining,
        handleEndTurn } = useGame()

    return (
        <div className="container-fluid p-4">
            <div className="row mb-3">
                <div className="col">
                    <button className='btn btn-primary' onClick={handleStartGame}>
                        {gameState ? "Riavvia Partita" : "Inizia Partita"}
                    </button>
                </div>
            </div>

            {gameState && (
                <div className="row">
                    {/* COLONNA MAPPA (SINISTRA) */}
                    <GameMap />

                    {/* COLONNA OPZIONI / SIDEBAR (DESTRA) */}
                    <Sidebar />
                </div>
            )}
        </div>
    );
}