import { useGame } from "../context/GameContext";

import redCrystalImg from "../assets/img/entity/red_crystal.png"
import bluCrystalImg from "../assets/img/entity/blu_crystal.png"
import greenCrystalImg from "../assets/img/entity/green_crystal2.png"
import portalImg from "../assets/img/entity/portal.png"
import UnitInMap from "./UnitInMap";
import MonsterInMap from "./MonsterInMap";

const RESOURCE_IMAGES = {
    RED_CRYSTAL: redCrystalImg,
    BLUE_CRYSTAL: bluCrystalImg,
    GREEN_CRYSTAL: greenCrystalImg
};


export default function TileOnMap({ tile, x, y }) {

    const {
        gameState,
        handleTileClick,
        isTileReachable,
        isTileInMiningRange,
        isTileInAttackRange,
        spawnUnitType
    } = useGame();

    const TERRAIN_LABELS = {
        GRASS: "Prateria",
        FOREST: "Foresta",
        HILL: "Collina",
        MOUNTAIN: "Montagna",
        WATER: "Acqua",
    };

    const MONSTER = {
        WOLF: "Lupo",
        GOBLIN: "Goblin",
        SNAKE: "Serpente"
    }

    const RESOURCE_LABELS = {
        RED_CRYSTAL: "Cristallo Rosso",
        BLUE_CRYSTAL: "Cristallo Blu",
        GREEN_CRYSTAL: "Cristallo Verde"
    };

    const UNIT = {
        WARRIOR: "Guerriero",
        WIZARD: "Mago",
        ARCHER: "Arciere"
    }

    const unitOnTile = gameState.units.find(u => u.x === x && u.y === y);
    const portalOnTile = gameState.portal?.x == x && gameState.portal?.y == y ? gameState.portal : null;
    const monsterOnTile = gameState.monsters.find(m => m.x === x && m.y === y);



    const depositOnTile = gameState.map.deposits?.[y]?.[x];
    const isReachable = isTileReachable(x, y);
    const isInMiningRange = isTileInMiningRange(x, y);
    const isInAttackRange = isTileInAttackRange(x, y);

    const portal = gameState.portal;
    const isAroundPortal = portal
        ? Math.abs(x - portal.x) <= 1 && Math.abs(y - portal.y) <= 1 && !(portal.x === x && portal.y === y)
        : false;

    const isSpawnValid = spawnUnitType !== null && isAroundPortal && !unitOnTile;

    // Costruiamo un testo dinamico per il tooltip nativo del browser
    const terrainLabel = TERRAIN_LABELS[tile.terrain] ?? tile.terrain;
    const monsterLabel = MONSTER[monsterOnTile?.type] ?? monsterOnTile?.type;
    const depositLabel = RESOURCE_LABELS[depositOnTile?.resourceType] ?? depositOnTile?.resourceType;
    const unitLabel = UNIT[unitOnTile?.type] ?? unitOnTile?.type;

    let tileTooltip = `${terrainLabel}  (${x},${y}) `;
    if (depositOnTile) tileTooltip += `\n ${depositLabel} (${depositOnTile.amount})`;
    if (unitOnTile) tileTooltip += `\n${unitLabel} (HP: ${unitOnTile.hp})`;
    if (portalOnTile) tileTooltip += ` \nPortale (HP: ${gameState.portal.hp})`;
    if (monsterOnTile) tileTooltip += ` \n${monsterLabel} (HP: ${monsterOnTile.hp})`;


    return (
        <div
            key={`${y}-${x}`}
            className={`tile ${tile.terrain.toLowerCase()} ${isReachable ? 'tile-highlight' : ''} ${isInMiningRange ? 'tile-mining-highlight' : ''} ${isSpawnValid ? 'tile-spawn-highlight' : ''} ${isInAttackRange ? 'tile-attack-highlight' : ''}`}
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

            {portalOnTile && (
                <div className="tile-portal">
                    <img
                        src={portalImg}
                        alt="Portale"
                    />
                </div>
            )}

            {/* Icona/Immagine dell'Unità centrata (sovrapposta al cristallo) "👤" "🧙"<img clas src={warriorImg} alt="" />*/}
            <UnitInMap unitOnTile={unitOnTile} />
            <MonsterInMap monster={monsterOnTile} />
        </div>
    );
}