import wolfImg from "../assets/img/entity/Wolf.png"
import goblinImg from "../assets/img/entity/Goblin.png"
import snakeImg from "../assets/img/entity/Snake.png"

export default function MonsterInMap({ monster }) {

    return (
        <>
            {monster && (
                <div className="tile-unit">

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