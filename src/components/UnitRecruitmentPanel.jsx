import { useGame } from "../context/GameContext";

import redCrystalImg from "../assets/img/entity/red_crystal.png"
import bluCrystalImg from "../assets/img/entity/blu_crystal.png"
import greenCrystalImg from "../assets/img/entity/green_crystal.png"


export default function UnitRecruitmentPanel() {

    const {
        gameState,
        setSelectedUnit,
        currentAction,
        setCurrentAction,
    } = useGame()

    return (
        <>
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
                <span className="badge bg-success ms-2">Costo: 30 <img src={greenCrystalImg} alt="" /></span>
            </button>
        </>
    )
}