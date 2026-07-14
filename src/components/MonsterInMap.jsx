import wolfImg from "../assets/img/entity/Wolf2.png"
import goblinImg from "../assets/img/entity/Goblin2.png"
import snakeImg from "../assets/img/entity/Snake2.png"

export default function MonsterInMap({ monster }) {

    return (
        <>
            {monster && (
                <div className="tile-unit">
                    <div className="hp-bar">
                        <div
                            className="hp-bar-fill"
                            style={{
                                width: `${(monster.hp / monster.maxHp) * 100}%`
                            }}
                        />
                    </div>

                    {monster.type === "WOLF" && <img src={wolfImg} alt="👤" />
                    }
                    {monster.type === "GOBLIN" && <img src={goblinImg} alt="🧙" />
                    }
                    {
                        monster.type === "SNAKE" && <img src={snakeImg} alt="" />
                    }
                </div>

            )}
        </>

    )
}