import React, { useMemo } from "react";
import { Html } from "@react-three/drei";
import { dirFromYawPitch, RADIUS } from "../utils/panoUtils";

// Simple arrow (CSS triangle)
function Arrow({ color = "white", dir = "up", size = 16 }) {
    const base = {
        width: 0, height: 0,
        borderLeft: `${size * 0.7}px solid transparent`,
        borderRight: `${size * 0.7}px solid transparent`,
        borderBottom: `${size}px solid ${color}`,
    };
    const rot = { up: 0, right: 90, down: 180, left: -90 }[dir] || 0;
    return <div style={{ ...base, transform: `rotate(${rot}deg)` }} />;
}

export default function Hotspot({
                                    yaw, pitch, label,
                                    color = "dark", arrow = "up",
                                    onNavigate
                                }) {
    const pos = useMemo(
        () => dirFromYawPitch(yaw, pitch).multiplyScalar(RADIUS - 0.6),
        [yaw, pitch]
    );
    const bg = color === "light" ? "rgba(255,255,255,0.8)" : "rgba(40,40,40,0.68)";
    const arrowColor = color === "light" ? "rgba(30,30,30,0.95)" : "rgba(255,255,255,0.95)";
    const labelColor = color === "light" ? "#111" : "#fff";

    return (
        <sprite position={pos} scale={[2.7, 2.7, 1]}
                onClick={(e) => { e.stopPropagation(); onNavigate?.(); }}>
            {/* invisible material to keep sprite pickable */}
            <spriteMaterial color="white" transparent opacity={0} depthTest depthWrite={false} />
            <Html center style={{ pointerEvents: "auto", userSelect: "none" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                    {label && (
                        <div
                            onClick={(e) => { e.stopPropagation(); onNavigate?.(); }}
                            style={{
                                color: labelColor, fontWeight: 800, fontSize: 16, marginBottom: 8,
                                letterSpacing: "0.5px",
                                textShadow: color === "light"
                                    ? "0 1px 2px rgba(0,0,0,0.25)"
                                    : "0 1px 2px rgba(255,255,255,0.35)"
                            }}
                        >
                            {label}
                        </div>
                    )}
                    <div
                        onClick={(e) => { e.stopPropagation(); onNavigate?.(); }}
                        style={{
                            width: 56, height: 56, borderRadius: "50%", background: bg,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            cursor: "pointer", boxShadow: "0 3px 10px rgba(0,0,0,0.45)",
                            border: "1px solid rgba(255,255,255,0.22)"
                        }}
                    >
                        <Arrow color={arrowColor} dir={arrow} size={16} />
                    </div>
                </div>
            </Html>
        </sprite>
    );
}
