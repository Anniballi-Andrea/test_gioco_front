import { useGame } from "../context/GameContext";

import redCrystalImg from "../assets/img/entity/red_crystal.png"
import bluCrystalImg from "../assets/img/entity/blu_crystal.png"
import greenCrystalImg from "../assets/img/entity/green_crystal.png"
import warriorImg from "../assets/img/entity/warrior.png"
import wizardImg from "../assets/img/entity/wizard.png"
import archerImg from "../assets/img/entity/archer.png"

const RESOURCE_IMAGES = {
    RED_CRYSTAL: redCrystalImg,
    BLUE_CRYSTAL: bluCrystalImg,
    GREEN_CRYSTAL: greenCrystalImg
};

export default function GameMap() {

    const {
        gameState,
        handleTileClick,
        isTileReachable,
        isTileInMiningRange,
    } = useGame()

    return (
        <div className="col-md-9 text-center">
            <div className="grid">
                {gameState.map.tiles.map((row, y) => (
                    <div key={y} className='grid-row'>
                        {row.map((tile, x) => {
                            const unitOnTile = gameState.units.find(u => u.x === x && u.y === y);

                            const depositOnTile = gameState.map.deposits?.[y]?.[x];
                            const isReachable = isTileReachable(x, y);
                            const isInMiningRange = isTileInMiningRange(x, y);

                            // Costruiamo un testo dinamico per il tooltip nativo del browser
                            let tileTooltip = `Coordinate: ${x},${y} (${tile.terrain})`;
                            if (depositOnTile) tileTooltip += `\nRisorsa: ${depositOnTile.resourceType} (${depositOnTile.amount})`;
                            if (unitOnTile) tileTooltip += `\nUnità ID: ${unitOnTile.id} (HP: ${unitOnTile.hp})`;

                            return (
                                <div
                                    key={`${y}-${x}`}
                                    className={`tile ${tile.terrain.toLowerCase()} ${isReachable ? 'tile-highlight' : ''}${isInMiningRange ? 'tile-mining-highlight' : ''}`}
                                    onClick={() => handleTileClick(x, y, unitOnTile)}
                                    title={tileTooltip} // Tooltip magico che risolve il problema dello spazio per i testi
                                >
                                    {/* Immagine del Cristallo centrata */}
                                    {depositOnTile && (
                                        <div className="tile-deposit">
                                            <img
                                                src={RESOURCE_IMAGES[depositOnTile.resourceType]}
                                                alt={depositOnTile.resourceType}
                                            />
                                        </div>
                                    )}

                                    {/* Icona/Immagine dell'Unità centrata (sovrapposta al cristallo) "👤" "🧙"<img clas src={warriorImg} alt="" />*/}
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
                                </div>
                            );
                        })}
                    </div>
                ))}
            </div>
        </div>
    )
}