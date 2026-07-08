
import warriorImg from "../assets/img/entity/warrior.png"
import wizardImg from "../assets/img/entity/wizard.png"
import archerImg from "../assets/img/entity/archer.png"

export default function UnitInMap({ unitOnTile }) {

    return (
        <>
            {unitOnTile && (
                <div className="tile-unit">

                    {unitOnTile.type === "WARRIOR" && <img clas src={warriorImg} alt="👤" />
                    }
                    {unitOnTile.type === "WIZARD" && <img clas src={wizardImg} alt="🧙" />
                    }
                    {
                        unitOnTile.type === "ARCHER" && <img clas src={archerImg} alt="" />
                    }
                </div>

            )}
        </>

    )
}