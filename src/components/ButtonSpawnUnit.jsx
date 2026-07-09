import { useGame } from "../context/GameContext";

export default function ButtonSpawnUnit({ current, cost, color, img, label, resource }) {

    const {
        gameState,
        setSelectedUnit,
        currentAction,
        setCurrentAction,
    } = useGame()

    return (
        <button
            className={`btn w-100 my-1 ${currentAction === `${current}` ? 'btn-warning' : 'btn-outline-dark'}`}
            disabled={gameState.resources[resource] < cost}
            onClick={() => {
                setCurrentAction(current);
                setSelectedUnit(null); // Pulisce la selezione se decido di spawnare
            }}
        >
            <div className="d-flex justify-content-between align-items-center">
                <div>
                    Posiziona {label}
                </div>
                <span className={`badge bg-${color} ms-2 d-flex align-items-center gap-1`}>{`${cost}`}
                    <img src={img} alt="" />
                </span>
            </div>


        </button>
    )
}