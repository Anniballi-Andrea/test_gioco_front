import { useGame } from "../context/GameContext";

export default function ButtonSpawnUnit({ current, cost, color, img, unit, resource }) {

    const {
        gameState,
        setSelectedUnit,
        spawnUnitType,
        startSpawn
    } = useGame()

    return (
        <button
            className={`btn w-100 my-1 ${spawnUnitType === `${current}` ? 'btn-warning' : 'btn-outline-dark'}`}
            disabled={gameState.resources[resource] < cost}
            onClick={() => {
                startSpawn(current);
                setSelectedUnit(null);
            }}
        >
            <div className="d-flex  align-items-center">
                <div >
                    <img className="unit_icon" src={unit} alt="" />
                </div>
                <div>
                    <span className={`badge bg-${color} ms-2 d-flex align-items-center gap-1`}>{`${cost}`}
                        <img src={img} alt="" />
                    </span>
                </div>

            </div>


        </button>
    )
}