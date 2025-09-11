import React, { Suspense, useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, Html, useTexture } from "@react-three/drei";
import { a, useTransition } from "@react-spring/three";
import { easings } from "@react-spring/web";
import Hotspot from "./Hotspot";
import { RADIUS, yawPitchFromVec3 } from "../utils/panoUtils";

function PanoLayer({ src, opacity, renderOrder = 0 }) {
    const tex = useTexture(src);
    tex.colorSpace = THREE.SRGBColorSpace;
    return (
        <a.mesh renderOrder={renderOrder}>
            <sphereGeometry args={[RADIUS, 64, 64]} />
            <a.meshBasicMaterial
                map={tex}
                side={THREE.BackSide}
                transparent
                opacity={opacity}
                depthWrite={false}
                depthTest={false}
            />
        </a.mesh>
    );
}

function Experience({ config, setConfig, editor, sceneId, setSceneId }) {
    const { camera } = useThree();
    camera.fov = 70; camera.updateProjectionMatrix();

    // Preload all textures
    const images = useMemo(() => Object.values(config.scenes).map(s => s.image), [config]);
    images.forEach(src => useTexture.preload(src));

    const [active, setActive] = useState(sceneId);
    useEffect(() => setActive(sceneId), [sceneId]);

    const transitions = useTransition(active, {
        keys: k => k || "none",
        from: { opacity: 0 }, enter: { opacity: 1 }, leave: { opacity: 0 },
        config: { duration: 550, easing: easings.easeInOutQuad }
    });

    const current = config.scenes[active];

    return (
        <>
            {transitions((style, id) =>
                id ? (
                    <PanoLayer
                        key={id}
                        src={config.scenes[id].image}
                        opacity={style.opacity}
                        renderOrder={style.opacity.to(o => (o > 0.5 ? 1 : 0))}
                    />
                ) : null
            )}

            {/* right-click to add hotspot when editing */}
            {editor && (
                <mesh
                    onContextMenu={(e) => {
                        e.stopPropagation();
                        e.nativeEvent.preventDefault();
                        if (!config.scenes[active]) return;
                        const { yaw, pitch } = yawPitchFromVec3(e.point);
                        setConfig(old => {
                            const c = structuredClone(old);
                            const list = c.scenes[active].hotspots || [];
                            list.push({ to: "", yaw, pitch, label: "New", color: "dark", arrow: "up" });
                            c.scenes[active].hotspots = list;
                            return c;
                        });
                    }}
                >
                    <sphereGeometry args={[RADIUS, 16, 16]} />
                    <meshBasicMaterial visible={false} side={THREE.BackSide} />
                </mesh>
            )}

            {/* hotspots for current scene; left-click navigates if linked */}
            {current?.hotspots?.map((h, i) => (
                <Hotspot
                    key={i}
                    yaw={h.yaw}
                    pitch={h.pitch}
                    label={h.label}
                    color={h.color}
                    arrow={h.arrow}
                    onNavigate={() => {
                        if (h.to && config.scenes[h.to]) setSceneId(h.to);
                    }}
                />
            ))}

            <OrbitControls
                enablePan={false}
                enableZoom={false}
                rotateSpeed={0.35}
                enableDamping
                dampingFactor={0.05}
            />
        </>
    );
}

export default function PanoCanvas({ config, setConfig, editor, sceneId, setSceneId }) {
    const hasScenes = Object.keys(config.scenes).length > 0;

    return (
        <div
            style={{ position: "relative", background: "#000", width: "100%", height: "100%" }}
            onContextMenu={(e) => e.preventDefault()}
        >
            <Canvas
                camera={{ fov: 70, near: 0.1, far: 1000, position: [0, 0, 0.1] }}
                dpr={[1, 2]}
                gl={{ powerPreference: "high-performance" }}
                style={{ width: "100%", height: "100%" }}
            >
                <Suspense fallback={null}>
                    <Experience
                        config={config}
                        setConfig={setConfig}
                        editor={editor}
                        sceneId={sceneId}
                        setSceneId={setSceneId}
                    />
                </Suspense>
            </Canvas>

            {!hasScenes && (
                <div style={{
                    position: "absolute", inset: 0, display: "grid", placeItems: "center",
                    color: "#fff", pointerEvents: "none"
                }}>
                    <div style={{ opacity: .7, font: "600 14px/1.4 system-ui" }}>
                        Import some 360° images from the panel ➜
                    </div>
                </div>
            )}
        </div>
    );
}
