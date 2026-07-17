import { useRef } from "react";
import { useGame } from "../context/GameContext"
import { useEffect } from "react";
import { useState } from "react";
import grassImg from "../assets/img/tyles/grass.png"
import hillImg from "../assets/img/tyles/hill.png"
import waterImg from "../assets/img/tyles/water.png"
import shallowaterImg from "../assets/img/tyles/shallow-water.png"
import deepWaterImg from "../assets/img/tyles/deep-water.png"
import mountainImg from "../assets/img/tyles/mountain.png"
import forestImg from "../assets/img/tyles/forest.png"

const grassElement = new Image();
const hillElement = new Image();
const waterElement = new Image();
const shallowWaterElement = new Image();
const deepWaterElement = new Image();
const mountainElement = new Image();
const highMountainElement = new Image();
const forestElement = new Image();
hillElement.src = hillImg;
grassElement.src = grassImg;
waterElement.src = waterImg;
shallowWaterElement.src = shallowaterImg;
deepWaterElement.src = deepWaterImg;
mountainElement.src = mountainImg;
highMountainElement.src = mountainImg;
forestElement.src = forestImg;


export default function MiniMap() {

    const { gameState, mapRef } = useGame();
    const canvasRef = useRef(null);

    const [viewportState, setViewportState] = useState({
        scrollLeft: 0,
        scrollTop: 0,
        clientWidth: 0,
        clientHeight: 0
    });

    const MINIMAP_TILE_SIZE = 4;
    const MAP_TILE_SIZE = 48;

    const width = gameState.map.width * MINIMAP_TILE_SIZE;
    const height = gameState.map.height * MINIMAP_TILE_SIZE;

    useEffect(() => {
        let cleanupTracking = null;
        let intervalId = null;

        // Funzione che attiva i listener di scorrimento una volta che la mappa è nel DOM
        const setupViewportTracking = (container) => {
            const updateViewport = () => {
                setViewportState({
                    scrollLeft: container.scrollLeft,
                    scrollTop: container.scrollTop,
                    clientWidth: container.clientWidth,
                    clientHeight: container.clientHeight
                });
            };

            updateViewport();

            container.addEventListener('scroll', updateViewport);
            window.addEventListener('resize', updateViewport);

            const resizeObserver = new ResizeObserver(updateViewport);
            resizeObserver.observe(container);

            // Restituisce la funzione di pulizia specifica
            cleanupTracking = () => {
                container.removeEventListener('scroll', updateViewport);
                window.removeEventListener('resize', updateViewport);
                resizeObserver.disconnect();
            };
        };
        if (mapRef.current) {
            setupViewportTracking(mapRef.current);
        } else {
            // 2. Se non è ancora pronto (es. la Sidebar monta prima della Mappa), controlla ogni 100ms
            intervalId = setInterval(() => {
                if (mapRef.current) {
                    clearInterval(intervalId); // Ferma subito il timer
                    setupViewportTracking(mapRef.current); // Attiva i listener reali
                }
            }, 100);
        }

        // Pulizia totale allo smontaggio del componente per evitare memory leak
        return () => {
            if (cleanupTracking) cleanupTracking();
            if (intervalId) clearInterval(intervalId);
        };
    }, [mapRef, gameState]);

    useEffect(() => {
        if (!canvasRef.current || !gameState) return;
        const ctx = canvasRef.current.getContext(`2d`);

        ctx.clearRect(0, 0, width, height);
        const grassPattern = ctx.createPattern(grassElement, 'repeat');
        const hillPattern = ctx.createPattern(hillElement, 'repeat');
        const mountainPattern = ctx.createPattern(mountainElement, 'repeat');
        const higtMountainPattern = ctx.createPattern(highMountainElement, 'repeat');
        const waterPattern = ctx.createPattern(waterElement, 'repeat');
        const shallowWaterPattern = ctx.createPattern(shallowWaterElement, 'repeat');
        const deepWaterPattern = ctx.createPattern(deepWaterElement, 'repeat');
        const forestPattern = ctx.createPattern(forestElement, 'repeat');

        if (grassElement.complete && grassPattern && grassElement.naturalWidth > 0) {
            const matrix = new DOMMatrix();
            const scale = MINIMAP_TILE_SIZE / grassElement.naturalWidth;
            matrix.scaleSelf(scale, scale);
            grassPattern.setTransform(matrix);
        }

        if (hillElement.complete && hillPattern && hillElement.naturalWidth > 0) {
            const matrix = new DOMMatrix();
            const scale = MINIMAP_TILE_SIZE / hillElement.naturalWidth;
            matrix.scaleSelf(scale, scale);
            hillPattern.setTransform(matrix);
        }
        if (mountainElement.complete && mountainPattern && mountainElement.naturalWidth > 0) {
            const matrix = new DOMMatrix();
            const scale = MINIMAP_TILE_SIZE / mountainElement.naturalWidth;
            matrix.scaleSelf(scale, scale);
            mountainPattern.setTransform(matrix);
        }
        if (highMountainElement.complete && higtMountainPattern && highMountainElement.naturalWidth > 0) {
            const matrix = new DOMMatrix();
            const scale = MINIMAP_TILE_SIZE / highMountainElement.naturalWidth;
            matrix.scaleSelf(scale, scale);
            higtMountainPattern.setTransform(matrix);
        }
        if (shallowWaterElement.complete && shallowWaterPattern && shallowWaterElement.naturalWidth > 0) {
            const matrix = new DOMMatrix();
            const scale = MINIMAP_TILE_SIZE / shallowWaterElement.naturalWidth;
            matrix.scaleSelf(scale, scale);
            shallowWaterPattern.setTransform(matrix);
        }
        if (waterElement.complete && waterPattern && waterElement.naturalWidth > 0) {
            const matrix = new DOMMatrix();
            const scale = MINIMAP_TILE_SIZE / waterElement.naturalWidth;
            matrix.scaleSelf(scale, scale);
            waterPattern.setTransform(matrix);
        }
        if (deepWaterElement.complete && deepWaterPattern && deepWaterElement.naturalWidth > 0) {
            const matrix = new DOMMatrix();
            const scale = MINIMAP_TILE_SIZE / deepWaterElement.naturalWidth;
            matrix.scaleSelf(scale, scale);
            deepWaterPattern.setTransform(matrix);
        }
        if (forestElement.complete && forestPattern && forestElement.naturalWidth > 0) {
            const matrix = new DOMMatrix();
            const scale = MINIMAP_TILE_SIZE / forestElement.naturalWidth;
            matrix.scaleSelf(scale, scale);
            forestPattern.setTransform(matrix);
        }

        for (let y = 0; y < gameState.map.height; y++) {
            for (let x = 0; x < gameState.map.width; x++) {

                const tile = gameState.map.tiles?.[y]?.[x];

                let terrainStyle = '#111';

                if (tile && tile.terrain) {
                    switch (tile.terrain) {
                        case 'GRASS':
                            terrainStyle = grassElement.complete ? grassPattern : '#90ee90';
                            break;
                        case 'FOREST':
                            terrainStyle = forestElement.complete ? forestPattern : '#8b4513';
                            break;
                        case 'MOUNTAIN':
                            terrainStyle = mountainElement.complete ? mountainPattern : '#8b4513';
                            break;
                        case 'HIGH_MOUNTAIN':
                            terrainStyle = mountainElement.complete ? mountainPattern : '#8b4513';
                            break;
                        case 'HILL':
                            terrainStyle = hillElement.complete ? hillPattern : '#8b4513';
                            break;
                        case 'SHALLOW_WATER':
                            terrainStyle = shallowWaterElement.complete ? shallowWaterPattern : '#8b4513';
                            break;
                        case 'WATER':
                            terrainStyle = waterElement.complete ? waterPattern : '#8b4513';
                            break;
                        case 'DEEP_WATER':
                            terrainStyle = deepWaterElement.complete ? deepWaterPattern : '#8b4513';
                            break;
                        default:
                            terrainStyle = '#2c3e50';
                    }
                }

                ctx.fillStyle = terrainStyle;
                ctx.fillRect(x * MINIMAP_TILE_SIZE, y * MINIMAP_TILE_SIZE, MINIMAP_TILE_SIZE, MINIMAP_TILE_SIZE);

                const deposit = gameState.map.deposits?.[y]?.[x];
                if (deposit && deposit.resourceType) {
                    let depositColor = null;
                    switch (deposit.resourceType) {
                        case 'BLUE_CRYSTAL':
                            depositColor = '#00ffff'; // Cyan brillante
                            break;
                        case 'RED_CRYSTAL':
                            depositColor = '#ff00ff'; // Magenta (evita confusione con i mostri rossi)
                            break;
                        case 'GREEN_CRYSTAL':
                            depositColor = '#39ff14'; // Verde Neon (si distingue da Grass/Forest)
                            break;
                    }
                    if (depositColor) {
                        ctx.fillStyle = depositColor;
                        ctx.fillRect(x * MINIMAP_TILE_SIZE, y * MINIMAP_TILE_SIZE, MINIMAP_TILE_SIZE, MINIMAP_TILE_SIZE);
                    }
                }
            }
        }

        if (gameState.portal) {
            ctx.fillStyle = '#9b59b6';
            ctx.fillRect(gameState.portal.x * MINIMAP_TILE_SIZE, gameState.portal.y * MINIMAP_TILE_SIZE, MINIMAP_TILE_SIZE, MINIMAP_TILE_SIZE);
        }

        if (gameState.units) {
            ctx.fillStyle = '#3498db';
            gameState.units.forEach(unit => {
                ctx.fillRect(unit.x * MINIMAP_TILE_SIZE, unit.y * MINIMAP_TILE_SIZE, MINIMAP_TILE_SIZE, MINIMAP_TILE_SIZE);
            });
        }

        if (gameState.monsters) {
            ctx.fillStyle = '#e74c3c';
            gameState.monsters.forEach(monster => {
                ctx.fillRect(monster.x * MINIMAP_TILE_SIZE, monster.y * MINIMAP_TILE_SIZE, MINIMAP_TILE_SIZE, MINIMAP_TILE_SIZE);
            });
        }
        if (viewportState.clientWidth > 0 && viewportState.clientHeight > 0) {
            const viewportX = (viewportState.scrollLeft / MAP_TILE_SIZE) * MINIMAP_TILE_SIZE;
            const viewportY = (viewportState.scrollTop / MAP_TILE_SIZE) * MINIMAP_TILE_SIZE;
            const viewportW = (viewportState.clientWidth / MAP_TILE_SIZE) * MINIMAP_TILE_SIZE;
            const viewportH = (viewportState.clientHeight / MAP_TILE_SIZE) * MINIMAP_TILE_SIZE;

            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1;
            ctx.strokeRect(viewportX, viewportY, viewportW, viewportH);
        }

    }, [gameState, width, height, viewportState]);

    const handleMinimapClick = (e) => {
        if (!mapRef.current) return;

        const rect = canvasRef.current.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;

        const gridX = Math.floor(clickX / MINIMAP_TILE_SIZE);
        const gridY = Math.floor(clickY / MINIMAP_TILE_SIZE);

        const pixelX = gridX * MAP_TILE_SIZE;
        const pixelY = gridY * MAP_TILE_SIZE;

        const container = mapRef.current;

        container.scrollLeft = pixelX - container.clientWidth / 2 + MAP_TILE_SIZE / 2;
        container.scrollTop = pixelY - container.clientHeight / 2 + MAP_TILE_SIZE / 2;
    };



    return (
        <div className="miniMap">
            <canvas
                className=""
                ref={canvasRef}
                width={width}
                height={height}
                onClick={handleMinimapClick}
                style={{ cursor: 'crosshair', display: 'block' }}
            />
        </div>
    );
}