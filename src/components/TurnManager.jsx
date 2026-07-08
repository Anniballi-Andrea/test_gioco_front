import { useGame } from "../context/GameContext"

export default function TurnManager() {

    const {
        gameState,
        handleEndTurn } = useGame()

    return (
        <div className="d-flex justify-content-between align-items-center mb-2">
            <span><strong>Turno attuale:</strong> {gameState.currentTurn}</span>
            <button
                className="btn btn-sm btn-danger"
                onClick={handleEndTurn}>
                Termina Turno
            </button>
        </div>
    )
}