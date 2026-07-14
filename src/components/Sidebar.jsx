
import MiniMap from "./MiniMap";
import PlayerResources from "./PlayerResources";
import TurnManager from "./TurnManager";
import UntiCard from "./UnitCard";
import UnitRecruitmentPanel from "./UnitRecruitmentPanel";

export default function Sidebar() {



    return (

        <div className="col-md-3 bg-light p-3 border rounded">
            <h4>Pannello di Gioco</h4>
            <MiniMap />
            <TurnManager />
            <PlayerResources />
            <hr />
            <UnitRecruitmentPanel />
            <UntiCard />
        </div>
    )
}