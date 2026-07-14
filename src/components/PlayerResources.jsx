import redCrystalImg from "../assets/img/entity/red_crystal.png"
import bluCrystalImg from "../assets/img/entity/blu_crystal.png"
import greenCrystalImg from "../assets/img/entity/green_crystal.png"
import { useGame } from "../context/GameContext"

export default function PlayerResources() {

    const {
        gameState,

    } = useGame()

    if (!gameState?.resources) {
        return <div className="text-center mt-3 text-muted"><small>Caricamento risorse...</small></div>;
    }


    return (
        <>
            <div className="d-flex flex-column gap-2 mt-3">
                <div className="d-flex align-items-center gap-3 px-2 py-1">
                    <img src={redCrystalImg} alt="rosso" style={{ width: '24px', height: '24px', objectFit: 'contain' }} />
                    <strong className="fs-5 text-danger">{gameState.resources.RED_CRYSTAL ?? 0}</strong>
                </div>
                <div className="d-flex align-items-center gap-3 px-2 py-1">
                    <img src={bluCrystalImg} alt="blu" style={{ width: '24px', height: '24px', objectFit: 'contain' }} />
                    <strong className="fs-5 text-primary">{gameState.resources.BLUE_CRYSTAL ?? 0}</strong>
                </div>
                <div className="d-flex align-items-center gap-3 px-2 py-1">
                    <img src={greenCrystalImg} alt="verde" style={{ width: '24px', height: '24px', objectFit: 'contain' }} />
                    <strong className="fs-5 text-success">{gameState.resources.GREEN_CRYSTAL ?? 0}</strong>
                </div>
                <div className="d-flex align-items-center gap-3 px-2 py-1">
                    👤
                    <strong className="fs-5 text-success">{gameState.spawnPower ?? 0}/10</strong>
                </div>


            </div>

        </>
    )
}