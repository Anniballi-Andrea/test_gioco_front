import axios from "axios";
import { useState } from "react"

import redCrystalImg from "../assets/img/entity/red_crystal.png"
import bluCrystalImg from "../assets/img/entity/blu_crystal.png"
import greenCrystalImg from "../assets/img/entity/green_crystal.png"


const RESOURCE_IMAGES = {
    RED_CRYSTAL: redCrystalImg,
    BLUE_CRYSTAL: bluCrystalImg,
    GREEN_CRYSTAL: greenCrystalImg
};

export default function GamePage() {

    const [gameState, setGameState] = useState(null);
    const [selectedUnit, setSelectedUnit] = useState(null);
    const [currentAction, setCurrentAction] = useState(null);

    const api = "http://localhost:8080/api/game"

    function handleStartGame() {
        axios
            .post(`${api}/start`)
            .then(res => {
                setGameState(res.data);
                setSelectedUnit(null);
                setCurrentAction(null);
            })
            .catch(err => console.error("errore di avvio", err));
    }

    function handleTileClick(x, y, unitOnTile) {
        if (currentAction === 'MINING') {
            if (isTileInMiningRange(x, y) && hasValidDeposit(x, y)) {
                axios
                    .post(`${api}/extract`, { unitId: selectedUnit.id, targetX: x, targetY: y })
                    .then(res => {
                        setGameState(res.data);
                        setSelectedUnit(null);
                        setCurrentAction(null);
                    })
                    .catch(err => alert("Impossibile estrarre."));
            } else {
                alert("Questa casella non contiene un deposito valido o è fuori portata.")
                setCurrentAction(null);
            }
            return;
        }

        if (currentAction === `SPAWN_WARRIOR`) {
            axios
                .post(`${api}/units`, { type: `WARRIOR`, x, y })
                .then(res => {
                    setGameState(res.data);
                    setCurrentAction(null);
                })
                .catch(err => alert("Impossibile spwnare l'unità qui", err));
            return;
        }
        if (unitOnTile) {
            setSelectedUnit(unitOnTile);
            return;
        }

        if (selectedUnit && !unitOnTile) {
            if (selectedUnit.remainingMovement <= 0) {
                alert("Movimento terminato");
                setSelectedUnit(null);
                return;
            }

            const dx = x - selectedUnit.x;
            const dy = y - selectedUnit.y;
            const distance = (dx * dx) + (dy * dy);
            const maxMovement = selectedUnit.remainingMovement * selectedUnit.remainingMovement;

            if (distance <= maxMovement) {
                axios
                    .post(`${api}/move`, { unitId: selectedUnit.id, x, y })
                    .then(res => {
                        setGameState(res.data);
                        setSelectedUnit(null);
                    })
                    .catch(err => alert("Movimento rifiutato dal server."));
            } else {
                alert("Casella fuori dalla portata.");
            }


        }
    }



    function isTileReachable(x, y) {
        if (!selectedUnit || selectedUnit.remainingMovement <= 0 || currentAction === 'MINING') return false;

        const dx = x - selectedUnit.x;
        const dy = y - selectedUnit.y;

        const distanceSquared = (dx * dx) + (dy * dy);
        const maxMovementSquadred = selectedUnit.remainingMovement * selectedUnit.remainingMovement;

        return distanceSquared <= maxMovementSquadred

    }

    function handleStartMining() {
        if (!selectedUnit) return;

        if (selectedUnit.hasExtracted || selectedUnit.hasAttacked) {
            alert("L'unità sta già eseguendo un azione in questo turno")
            return;
        }
        setCurrentAction('MINING');
    }

    function isTileInMiningRange(x, y) {
        if (!selectedUnit || currentAction !== 'MINING') return false;

        // Distanza massima di 1 casella in ogni direzione (orizzontale, verticale, diagonale)
        const dx = Math.abs(x - selectedUnit.x);
        const dy = Math.abs(y - selectedUnit.y);

        return dx <= 1 && dy <= 1;
    }
    function hasValidDeposit(x, y) {
        const deposit = gameState?.map?.deposits?.[y]?.[x];
        return deposit !== null && deposit !== undefined && deposit.amount > 0;
    }


    function handleEndTurn() {
        axios.post(`${api}/end-turn`)
            .then(res => {
                setGameState(res.data);
                setSelectedUnit(null);
                setCurrentAction(null);
            })
            .catch(err => console.error("errore durante il cambio turno", err));
    }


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
                    <div className="col-md-9 text-center">
                        <div className="grid">
                            {gameState.map.tiles.map((row, y) => (
                                <div key={y} className='grid-row'>
                                    {row.map((tile, x) => {
                                        const unitOnTile = gameState.units.find(u => u.x === x && u.y === y);
                                        const depositOnTile = gameState.map.deposits?.[y]?.[x];
                                        const isReachable = isTileReachable(x, y);
                                        const isInMiningRange = isTileInMiningRange(x, y);

                                        // Costruiamo un testo dinamico per il tooltip nativo del browser
                                        let tileTooltip = `Coordinate: ${x},${y} (${tile.terrain})`;
                                        if (depositOnTile) tileTooltip += `\nRisorsa: ${depositOnTile.resourceType} (${depositOnTile.amount})`;
                                        if (unitOnTile) tileTooltip += `\nUnità ID: ${unitOnTile.id} (HP: ${unitOnTile.hp})`;

                                        return (
                                            <div
                                                key={`${y}-${x}`}
                                                className={`tile ${tile.terrain.toLowerCase()} ${isReachable ? 'tile-highlight' : ''}${isInMiningRange ? 'tile-mining-highlight' : ''}`}
                                                onClick={() => handleTileClick(x, y, unitOnTile)}
                                                title={tileTooltip} // Tooltip magico che risolve il problema dello spazio per i testi
                                            >
                                                {/* Immagine del Cristallo centrata */}
                                                {depositOnTile && (
                                                    <div className="tile-deposit">
                                                        <img
                                                            src={RESOURCE_IMAGES[depositOnTile.resourceType]}
                                                            alt={depositOnTile.resourceType}
                                                        />
                                                    </div>
                                                )}

                                                {/* Icona/Immagine dell'Unità centrata (sovrapposta al cristallo) */}
                                                {unitOnTile && (
                                                    <div className="tile-unit">
                                                        👤
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            ))}
                        </div>
                    </div>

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
                            disabled={gameState.resources.RED_CRYSTAL < 50}
                            onClick={() => {
                                setCurrentAction('SPAWN_WARRIOR');
                                setSelectedUnit(null); // Pulisce la selezione se decido di spawnare
                            }}
                        >
                            Posiziona Guerriero
                            <span className="badge bg-danger ms-2">Costo: 50 🔴</span>
                        </button>
                        {gameState.resources.RED_CRYSTAL < 50 && (
                            <div className="text-danger small text-center mt-1">
                                ⚠️ Risorse insufficienti
                            </div>
                        )}

                        {selectedUnit && (
                            <div className="mt-4 p-2 bg-white border rounded">
                                <h5>Statistiche Unità</h5>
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