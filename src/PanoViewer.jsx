import React, { useEffect, useState } from "react";
import PanoCanvas from "./components/PanoCanvas";
import RightPanel from "./components/RightPanel";

const PANEL_W = 360;

export default function PanoViewer() {
    const [config, setConfig] = useState({ startScene: "", scenes: {} });
    const [editor, setEditor] = useState(true);
    const [sceneId, setSceneId] = useState("");

    // choose active scene when images are imported
    useEffect(() => {
        if (!sceneId) {
            const start = config.startScene && config.scenes[config.startScene] ? config.startScene : null;
            const first = Object.keys(config.scenes)[0] || "";
            if (start || first) setSceneId(start || first);
        }
    }, [config, sceneId]);

    const hasScenes = Object.keys(config.scenes).length > 0;

    return (
        <div style={{ display: "grid", gridTemplateColumns: `1fr ${PANEL_W}px`, height: "100vh" }}>
            <div style={{ position: "relative" }}>
                <PanoCanvas
                    config={config}
                    setConfig={setConfig}
                    editor={editor}
                    sceneId={sceneId}
                    setSceneId={setSceneId}
                />
            </div>

            <RightPanel
                config={config}
                setConfig={setConfig}
                sceneId={sceneId}
                setSceneId={setSceneId}
            />
        </div>
    );
}
