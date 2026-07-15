
import redCrystalImg from "../assets/img/entity/red_crystal.png"
import bluCrystalImg from "../assets/img/entity/blu_crystal.png"
import greenCrystalImg from "../assets/img/entity/green_crystal.png"
import ButtonSpawnUnit from "./ButtonSpawnUnit";
import warriorImg from "../assets/img/entity/warrior.png"
import wizardImg from "../assets/img/entity/wizard.png"
import archerImg from "../assets/img/entity/archer.png"
import expolerImg from "../assets/img/entity/explorer.png"
import { useGame } from "../context/GameContext";


export default function UnitRecruitmentPanel() {


    const { isPortalSelected, setIsPortalSelected } = useGame();

    if (!isPortalSelected) {
        return null;
    }

    return (
        <>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="mb-0">Unità Disponibili</h5>
                <button
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => setIsPortalSelected(false)}
                >
                    Chiudi
                </button>
            </div>
            <div className="row row-cols-3">
                <div className="col">
                    <ButtonSpawnUnit current={"WARRIOR"} cost={25} color={"danger"} img={redCrystalImg} unit={warriorImg} resource={"RED_CRYSTAL"} />
                </div>
                <div className="col">
                    <ButtonSpawnUnit current={'WIZARD'} cost={30} color={"primary"} img={bluCrystalImg} unit={wizardImg} resource={"BLUE_CRYSTAL"} />
                </div>
                <div className="col">
                    <ButtonSpawnUnit current={'ARCHER'} cost={15} color={"success"} img={greenCrystalImg} unit={archerImg} resource={"GREEN_CRYSTAL"} />
                </div>
                <div className="col">
                    <ButtonSpawnUnit current={'EXPLORER'} cost={5} color={"danger"} img={redCrystalImg} unit={expolerImg} resource={"RED_CRYSTAL"} />
                </div>

            </div>



        </>
    )
}