import { useRef } from "react";
import { useGame } from "../context/GameContext";

import TileOnMap from "./TileOnMap";

const DRAG_THRESHOLD = 6;

export default function GameMap() {

    const {
        gameState,
        mapRef
    } = useGame()

    const isDragging = useRef(false);
    const startX = useRef(0);
    const startY = useRef(0);
    const scrollLeft = useRef(0);
    const scrollTop = useRef(0);

    const hasDragged = useRef(false);

    function handleMouseDown(e) {
        isDragging.current = true;
        hasDragged.current = false;

        startX.current = e.clientX;
        startY.current = e.clientY;

        scrollLeft.current = mapRef.current.scrollLeft;
        scrollTop.current = mapRef.current.scrollTop;
    }

    function handleMouseMove(e) {
        if (!isDragging.current) return;

        const dx = e.clientX - startX.current;
        const dy = e.clientY - startY.current;

        if (!hasDragged.current) {
            if (Math.abs(dx) > DRAG_THRESHOLD || Math.abs(dy) > DRAG_THRESHOLD) {
                hasDragged.current = true;
            }
        }

        mapRef.current.scrollLeft = scrollLeft.current - dx;
        mapRef.current.scrollTop = scrollTop.current - dy;
    }

    function handleMouseUp() {
        isDragging.current = false;
    }

    function handleClickCapture(e) {
        if (hasDragged.current) {

            e.stopPropagation();
            e.preventDefault();
            hasDragged.current = false;
        }
    }



    return (
        <div className="col-md-9 text-center" style={{ position: 'relative' }}>
            <div
                ref={mapRef}
                className="map-container"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onClickCapture={handleClickCapture}>
                <div className="grid">
                    {gameState.map.tiles.map((row, y) => (
                        <div key={y} className='grid-row'>
                            {row.map((tile, x) => (
                                <TileOnMap key={`${y}-${x}`} tile={tile} x={x} row={row} y={y} />
                            ))}
                        </div>
                    ))}
                </div>
            </div>

        </div>
    )
}