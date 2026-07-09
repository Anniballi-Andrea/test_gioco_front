import { useGame } from "../context/GameContext";

import redCrystalImg from "../assets/img/entity/red_crystal.png"
import bluCrystalImg from "../assets/img/entity/blu_crystal.png"
import greenCrystalImg from "../assets/img/entity/green_crystal.png"
import portalImg from "../assets/img/entity/portal.png"
import UnitInMap from "./UnitInMap";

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
    } = useGame();

    const TERRAIN_LABELS = {
        GRASS: "Prateria",
        FOREST: "Foresta",
        HILL: "Collina",
        MOUNTAIN: "Montagna",
        WATER: "Acqua",
    };

    const unitOnTile = gameState.units.find(u => u.x === x && u.y === y);
    const portalOnTile = gameState.portal?.x == x && gameState.portal?.y == y ? gameState.portal : null;

    const depositOnTile = gameState.map.deposits?.[y]?.[x];
    const isReachable = isTileReachable(x, y);
    const isInMiningRange = isTileInMiningRange(x, y);

    // Costruiamo un testo dinamico per il tooltip nativo del browser
    const terrainLabel = TERRAIN_LABELS[tile.terrain] ?? tile.terrain;
    let tileTooltip = `Coordinate: ${x},${y} (${terrainLabel})`;
    if (depositOnTile) tileTooltip += `\nRisorsa: ${depositOnTile.resourceType.toLowerCase()} (${depositOnTile.amount})`;
    if (unitOnTile) tileTooltip += `\nUnità ID: ${unitOnTile.id} (HP: ${unitOnTile.hp})`;
    if (portalOnTile) tileTooltip += `\nPortale (HP: ${gameState.portal.hp})`;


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
        </div>
    );
}