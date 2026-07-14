import axios from "axios";
import { useEffect } from "react";
import { useRef } from "react";
import { useState } from "react";
import { useContext } from "react";
import { createContext } from "react";

const GameContext = createContext();

export function GameProvider({ children }) {
    const [gameState, setGameState] = useState(null);
    const [selectedUnit, setSelectedUnit] = useState(null);
    const [currentAction, setCurrentAction] = useState(null);
    const [mapOnPortal, setMapOnPortal] = useState(false);
    const [spawnUnitType, setSpawnUnitType] = useState(null);

    const [isPortalSelected, setIsPortalSelected] = useState(false);

    const api = "http://localhost:8080/api/game"

    function handleStartGame() {
        axios
            .post(`${api}/start`)
            .then(res => {

                setGameState(res.data);
                setSelectedUnit(null);
                setCurrentAction(null);
                setMapOnPortal(true);
            })
            .catch(err => console.error("errore di avvio", err));
    }

    function startSpawn(unitType) {

        setSpawnUnitType(unitType);
    }

    function spawnUnit(unitType, x, y) {
        axios
            .post(`${api}/units`, {
                type: unitType,
                x,
                y
            })
            .then(res => {
                setGameState(res.data);
                setSpawnUnitType(null);
                setCurrentAction(null);

            })
            .catch(err => {
                alert(err.response.data);
                setSpawnUnitType(null);
                setCurrentAction(null);
                setIsPortalSelected(false);
            });

    }

    function executeMining(x, y) {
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
            alert("Questa casella non contiene un deposito valido o è fuori portata.");
            setCurrentAction(null);
        }
    }

    function executeAttack(x, y) {
        const targetMonster = gameState?.monsters?.find(m => m.x === x && m.y === y);

        if (targetMonster && isTileInAttackRange(x, y)) {
            axios
                .post(`${api}/attack`, {
                    unitId: selectedUnit.id,
                    monsterId: targetMonster.id
                })
                .then(res => {
                    setGameState(res.data);
                    setSelectedUnit(null);
                    setCurrentAction(null);
                })
                .catch(err => {
                    alert(err.response?.data || "Impossibile attaccare.");
                    setCurrentAction(null);
                });
        } else {
            alert("Nessun mostro presente in questa casella o fuori portata.");
            setCurrentAction(null);
        }
    }

    function executeMovement(x, y) {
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


    function handleTileClick(x, y, unitOnTile) {


        if (spawnUnitType !== null) {
            spawnUnit(spawnUnitType, x, y);
            return;
        }

        if (currentAction === 'MINING') {
            executeMining(x, y);
            return;
        }

        if (currentAction === 'ATTACK') {
            executeAttack(x, y);
            return;
        }

        if (unitOnTile) {
            setSelectedUnit(unitOnTile);
            setIsPortalSelected(false);
            return;
        }

        const isPortal = gameState?.portal && x === gameState.portal.x && y === gameState.portal.y;
        if (isPortal) {
            setIsPortalSelected(true);
            setSelectedUnit(null); // Pulisce l'unità selezionata per evitare sovrapposizioni grafiche
            setCurrentAction(null);
            return;
        }

        if (selectedUnit && !unitOnTile) {
            executeMovement(x, y);
            return;
        }

        setIsPortalSelected(false);
    }

    function isTileReachable(x, y) {
        if (!selectedUnit || selectedUnit.remainingMovement <= 0 || currentAction !== null) return false;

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

    function handleStartAttack() {
        if (!selectedUnit) return;

        if (selectedUnit.hasAttacked || selectedUnit.hasExtracted) {
            alert("L'unità ha già eseguito un'azione in questo turno.");
            return;
        }
        setCurrentAction('ATTACK');
    }

    function isTileInAttackRange(x, y) {
        if (!selectedUnit || currentAction !== 'ATTACK') return false;


        const dx = Math.abs(x - selectedUnit.x);
        const dy = Math.abs(y - selectedUnit.y);

        const targetRange = selectedUnit.attackRange ?? selectedUnit.attack_range ?? selectedUnit.range ?? 0;

        return Math.max(dx, dy) <= targetRange;
    }

    function isTileInMiningRange(x, y) {
        if (!selectedUnit || currentAction !== 'MINING') return false;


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

    const mapRef = useRef(null)

    useEffect(() => {
        if (!mapRef.current) return;
        if (!gameState.portal) return;

        const TILE_SIZE = 48;
        const container = mapRef.current;

        const portalPixelX = gameState.portal.x * TILE_SIZE;
        const portalPixelY = gameState.portal.y * TILE_SIZE;

        container.scrollLeft =
            portalPixelX - container.clientWidth / 2 + TILE_SIZE / 2;

        container.scrollTop =
            portalPixelY - container.clientHeight / 2 + TILE_SIZE / 2;

        setMapOnPortal(false)
    }, [mapOnPortal]);

    return (
        <GameContext.Provider
            value={{
                gameState,
                setGameState,
                selectedUnit,
                setSelectedUnit,
                currentAction,
                setCurrentAction,
                handleStartGame,
                handleTileClick,
                isTileReachable,
                handleStartMining,
                isTileInMiningRange,
                handleEndTurn,
                mapRef,
                setMapOnPortal,
                startSpawn,
                setSpawnUnitType,
                spawnUnitType,
                handleStartAttack,
                isTileInAttackRange,
                isPortalSelected,
                setIsPortalSelected,
            }}
        >
            {children}
        </GameContext.Provider>
    );

}

export function useGame() {
    return useContext(GameContext);
}