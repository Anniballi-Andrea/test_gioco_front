
import { useGame } from "../context/GameContext";
import MiniMap from "./MiniMap";
import PlayerResources from "./PlayerResources";
import TurnManager from "./TurnManager";
import UntiCard from "./UnitCard";
import UnitRecruitmentPanel from "./UnitRecruitmentPanel";

export default function Sidebar() {
    const {
        setMapOnPortal
    } = useGame()


    return (

        <div className="col-md-3 bg-light p-3 border rounded">
            <div className="d-flex justify-content-between">
                <h4>Pannello di Gioco</h4>
                <div>
                    <button className="btn btn-warning" onClick={() => setMapOnPortal(true)}>Portal</button>
                </div>
            </div>
            <div className="d-flex">
                <MiniMap />
                <PlayerResources />
            </div>

            <TurnManager />

            <hr />
            <UnitRecruitmentPanel />
            <UntiCard />
        </div>
    )
}