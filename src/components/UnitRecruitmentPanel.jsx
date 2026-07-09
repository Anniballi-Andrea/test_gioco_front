
import redCrystalImg from "../assets/img/entity/red_crystal.png"
import bluCrystalImg from "../assets/img/entity/blu_crystal.png"
import greenCrystalImg from "../assets/img/entity/green_crystal.png"
import ButtonSpawnUnit from "./ButtonSpawnUnit";


export default function UnitRecruitmentPanel() {

    return (
        <>
            <h5>Unità Disponibili</h5>
            <ButtonSpawnUnit current={"SPAWN_WARRIOR"} cost={25} color={"danger"} img={redCrystalImg} label={"Guerriero"} resource={"RED_CRYSTAL"} />
            <ButtonSpawnUnit current={'SPAWN_WIZARD'} cost={30} color={"primary"} img={bluCrystalImg} label={"Mago"} resource={"BLUE_CRYSTAL"} />
            <ButtonSpawnUnit current={'SPAWN_ARCHER'} cost={15} color={"success"} img={greenCrystalImg} label={"Arcere"} resource={"GREEN_CRYSTAL"} />
        </>
    )
}