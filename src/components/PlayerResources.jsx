import redCrystalImg from "../assets/img/entity/red_crystal.png"
import bluCrystalImg from "../assets/img/entity/blu_crystal.png"
import greenCrystalImg from "../assets/img/entity/green_crystal.png"
import { useGame } from "../context/GameContext"

export default function PlayerResources() {

    const {
        gameState,
        setMapOnPortal
    } = useGame()


    return (
        <>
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
            <div>
                <button className="btn btn-warning" onClick={() => setMapOnPortal(true)}>Portal</button>
            </div>
        </>
    )
}