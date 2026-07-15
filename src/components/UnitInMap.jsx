
import warriorImg from "../assets/img/entity/warrior.png"
import wizardImg from "../assets/img/entity/wizard.png"
import archerImg from "../assets/img/entity/archer.png"
import expolerImg from "../assets/img/entity/explorer.png"

export default function UnitInMap({ unitOnTile }) {

    const canMove = unitOnTile?.remainingMovement > 0;
    const canAct = unitOnTile && !unitOnTile.hasAttacked;

    return (
        <>
            {unitOnTile && (
                <div className="tile-unit">
                    <div className="unit-status">

                        {canMove && (
                            <div
                                className="status-dot movement"
                                title="Movimento disponibile"
                            />
                        )}

                        {canAct && (
                            <div
                                className="status-dot action"
                                title="Azione disponibile"
                            />
                        )}

                    </div>
                    <div className="hp-bar">
                        <div
                            className="hp-bar-fill"
                            style={{
                                width: `${(unitOnTile.hp / unitOnTile.maxHp) * 100}%`
                            }}
                        />
                    </div>

                    {unitOnTile.type === "WARRIOR" && <img src={warriorImg} alt="👤" />
                    }
                    {unitOnTile.type === "WIZARD" && <img src={wizardImg} alt="🧙" />
                    }
                    {
                        unitOnTile.type === "ARCHER" && <img src={archerImg} alt="" />
                    }
                    {
                        unitOnTile.type === "EXPLORER" && <img src={expolerImg} alt="" />
                    }
                </div>

            )}
        </>

    )
}