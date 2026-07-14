import { useGame } from "../context/GameContext"

export default function UntiCard() {
    const {
        selectedUnit,
        setSelectedUnit,
        currentAction,
        handleStartMining,
        handleStartAttack
    } = useGame()


    const UNIT_LABELS = {
        WARRIOR: "Guerriero",
        WIZARD: "Mago",
        ARCHER: "Arcere"

    }
    const unitLabel = selectedUnit ? UNIT_LABELS[selectedUnit.type] ?? selectedUnit.type : "";


    return (
        <>
            {selectedUnit && (
                <div className="mt-4 p-2 bg-white border rounded">
                    <h5>Statistiche Unità</h5>
                    <div className="row row-cols-3">
                        <div className="col">
                            <p className="mb-1"><strong>{unitLabel}</strong></p>
                        </div>
                        <div className="col">
                            <p className="mb-1"><strong>HP:</strong> {selectedUnit.hp} / {selectedUnit.maxHp}</p>
                        </div>
                        <div className="col">
                            <p className="mb-1"><strong>Movimento:</strong> {`${selectedUnit.remainingMovement}/${selectedUnit.movement}`}</p>

                        </div>
                        <div className="col">
                            <p className="mb-1"><strong>Difesa:</strong> {selectedUnit.defense} </p>
                        </div>
                        <div className="col">
                            <p className="mb-1"><strong>Attacco:</strong> {selectedUnit.attack} </p>
                        </div>
                        <div className="col">
                            <p className="mb-1"><strong>Range:</strong> {selectedUnit.attackRange} </p>
                        </div>
                    </div>






                    {
                        console.log(selectedUnit)
                    }

                    <button
                        className={`btn w-100 mt-2 ${currentAction === 'MINING' ? 'btn-warning' : 'btn-outline-primary'}`}
                        disabled={selectedUnit.hasExtracted || selectedUnit.hasAttacked}
                        onClick={handleStartMining}
                    >
                        {currentAction === 'MINING' ? 'Seleziona Deposito...' : '⛏️ Estrai Risorsa'}
                    </button>

                    <button
                        className={`btn w-100 mt-2 ${currentAction === 'ATTACK' ? 'btn-danger' : 'btn-outline-danger'}`}
                        disabled={selectedUnit.hasExtracted || selectedUnit.hasAttacked}
                        onClick={handleStartAttack}
                    >
                        {currentAction === 'ATTACK' ? 'Seleziona Bersaglio...' : '⚔️ Attacca Mostro'}
                    </button>



                    <button className="btn btn-sm btn-secondary w-100 mt-2" onClick={() => setSelectedUnit(null)}>
                        Deseleziona
                    </button>
                </div>
            )}
        </>
    )
}