import axios from "axios";
import { useState } from "react"



import { useGame } from "../context/GameContext";
import GameMap from "../components/GameMap";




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
                    <div className="col-md-3 bg-light p-3 border rounded">
                        <h4>Pannello di Gioco</h4>
                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <span><strong>Turno attuale:</strong> {gameState.currentTurn}</span>
                            <button
                                className="btn btn-sm btn-danger"
                                onClick={handleEndTurn}>
                                Termina Turno
                            </button>
                        </div>
                        <div className="text-center">
                            <strong>Cristalli</strong>
                        </div>
                        <div className="row row-cols-3 text-center g-1 mb-3">
                            <div className="col py-2 bg-danger bg-opacity-10 border border-danger-subtle rounded-start">
                                <small className="d-block text-danger fw-bold"><img src={redCrystalImg} alt="rosso" /></small>
                                <strong>{gameState.resources.RED_CRYSTAL ?? 0}</strong>

                            </div>
                            <div className="col py-2 bg-primary bg-opacity-10 border border-primary-subtle">
                                <small className="d-block text-primary fw-bold"><img src={bluCrystalImg} alt="blu" /></small>
                                <strong>{gameState.resources.BLUE_CRYSTAL ?? 0}</strong>

                            </div>
                            <div className="col py-2 bg-success bg-opacity-10 border border-success-subtle rounded-end">
                                <small className="d-block text-success fw-bold"><img src={greenCrystalImg} alt="rosso" /></small>
                                <strong>{gameState.resources.GREEN_CRYSTAL ?? 0}</strong>

                            </div>

                        </div>
                        <hr />

                        <h5>Unità Disponibili</h5>
                        <button
                            className={`btn w-100 ${currentAction === 'SPAWN_WARRIOR' ? 'btn-warning' : 'btn-outline-dark'}`}
                            disabled={gameState.resources.RED_CRYSTAL < 25}
                            onClick={() => {
                                setCurrentAction('SPAWN_WARRIOR');
                                setSelectedUnit(null); // Pulisce la selezione se decido di spawnare
                            }}
                        >
                            Posiziona Guerriero
                            <span className="badge bg-danger ms-2">Costo: 25 <img src={redCrystalImg} alt="🔴" /></span>
                        </button>

                        <button
                            className={`btn w-100 mt-2 ${currentAction === 'SPAWN_WIZARD' ? 'btn-warning' : 'btn-outline-dark'}`}
                            disabled={gameState.resources.BLUE_CRYSTAL < 30}
                            onClick={() => {
                                setCurrentAction('SPAWN_WIZARD');
                                setSelectedUnit(null); // Pulisce la selezione se decido di spawnare
                            }}
                        >
                            Posiziona Mago
                            <span className="badge bg-primary ms-2">Costo: 30 <img src={bluCrystalImg} alt="🔵" /></span>
                        </button>


                        <button
                            className={`btn w-100 mt-2 ${currentAction === 'SPAWN_ARCHER' ? 'btn-warning' : 'btn-outline-dark'}`}
                            disabled={gameState.resources.GREEN_CRYSTAL < 15}
                            onClick={() => {
                                setCurrentAction('SPAWN_ARCHER');
                                setSelectedUnit(null); // Pulisce la selezione se decido di spawnare
                            }}
                        >
                            Posiziona Arcere
                            <span className="badge bg-success ms-2">Costo: 30 <img src={bluCrystalImg} alt="" /></span>
                        </button>


                        {selectedUnit && (
                            <div className="mt-4 p-2 bg-white border rounded">
                                <h5>Statistiche Unità</h5>
                                <p className="mb-1"><strong>{selectedUnit.unitType}</strong></p>
                                <p className="mb-1"><strong>HP:</strong> {selectedUnit.hp} / {selectedUnit.maxHp}</p>
                                <p className="mb-1"><strong>Attacco:</strong> {selectedUnit.attack} </p>
                                <p className="mb-1"><strong>Difesa:</strong> {selectedUnit.defense} </p>
                                <p className="mb-1"><strong>Movimento Max:</strong> {selectedUnit.movement}</p>

                                <button
                                    className={`btn w-100 mt-2 ${currentAction === 'MINING' ? 'btn-warning' : 'btn-outline-primary'}`}
                                    disabled={selectedUnit.hasExtracted || selectedUnit.hasAttacked}
                                    onClick={handleStartMining}
                                >
                                    {currentAction === 'MINING' ? 'Seleziona Deposito...' : '⛏️ Estrai Risorsa'}
                                </button>

                                <button className="btn btn-sm btn-secondary w-100 mt-2" onClick={() => setSelectedUnit(null)}>
                                    Deseleziona
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}