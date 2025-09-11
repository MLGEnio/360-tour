import React from "react";
import {idFromFileName} from "../utils/panoUtils";

const PANEL_W = 360;

const buttonStyle = {
    padding: "8px 16px",
    borderRadius: "8px",
    border: "1px solid #374151",
    background: "linear-gradient(135deg, #1f2937 0%, #111827 100%)",
    color: "#f3f4f6",
    fontSize: "13px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.2s ease",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.3)",
}

const inputStyle = {
    padding: "6px 2px",
    borderRadius: "6px",
    border: "1px solid #374151",
    background: "#111827",
    color: "#f3f4f6",
    fontSize: "13px",
    width: "100%",
    transition: "border-color 0.2s ease",
}

const selectStyle = {
    ...inputStyle,
    cursor: "pointer",
}

const cardStyle = {
    padding: "16px",
    background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
    border: "1px solid #334155",
    borderRadius: "12px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.3), 0 1px 3px rgba(0, 0, 0, 0.2)",
    marginBottom: "16px",
}

const hotspotCardStyle = {
    marginTop: "12px",
    padding: "14px",
    background: "linear-gradient(135deg, #0b1220 0%, #1e293b 100%)",
    border: "1px solid #475569",
    borderRadius: "10px",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.4)",
}


export default function RightPanel({config, setConfig, sceneId, setSceneId}) {
    const scenes = Object.keys(config.scenes);
    const scene = config.scenes[sceneId];

    const updateHotspot = (i, patch) => {
        setConfig(old => {
            const c = structuredClone(old);
            Object.assign(c.scenes[sceneId].hotspots[i], patch);
            return c;
        });
    };

    const deleteHotspot = (i) => {
        setConfig(old => {
            const c = structuredClone(old);
            c.scenes[sceneId].hotspots.splice(i, 1);
            return c;
        });
    };

    const onImportImages = (files) => {
        setConfig(old => {
            const c = structuredClone(old);
            for (const f of Array.from(files)) {
                const id = idFromFileName(f.name);
                const url = URL.createObjectURL(f); // session-only (good for editor)
                if (!c.scenes[id]) c.scenes[id] = {image: url, hotspots: []};
                else c.scenes[id].image = url;
            }
            if (!c.startScene) c.startScene = Object.keys(c.scenes)[0] || "";
            return c;
        });
        if (!sceneId && files[0]) setSceneId(idFromFileName(files[0].name));
    };

    const exportJSON = () => {
        const blob = new Blob([JSON.stringify(config, null, 2)], {type: "application/json"});
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "tour.json";
        a.click();
        URL.revokeObjectURL(url);
    };

    const importJSON = async (file) => {
        try {
            const obj = JSON.parse(await file.text());
            setConfig(obj);
            setSceneId(obj.startScene || Object.keys(obj.scenes)[0] || "");
        } catch {
            alert("Invalid JSON");
        }
    };

    return (
        <div
            style={{
                display: "flex",
                height: "100vh",
                background: "#020617",
                fontFamily: "system-ui, -apple-system, sans-serif",
            }}
        >
            <div
                style={{
                    height: "100%",
                    width: PANEL_W,
                    background: "linear-gradient(180deg, #0b1220 0%, #1e293b 100%)",
                    color: "#f1f5f9",
                    borderLeft: "1px solid #334155",
                    padding: "20px",
                    overflowY: "auto",
                    fontSize: "13px",
                    lineHeight: "1.5",
                    boxShadow: "-4px 0 20px rgba(0, 0, 0, 0.3)",
                }}
            >
                {/* Header */}
                <div
                    style={{
                        marginBottom: "24px",
                        paddingBottom: "16px",
                        borderBottom: "1px solid #334155",
                    }}
                >
                    <h2
                        style={{
                            margin: "0 0 16px 0",
                            fontSize: "18px",
                            fontWeight: "600",
                            color: "#f8fafc",
                            textShadow: "0 1px 2px rgba(0, 0, 0, 0.5)",
                        }}
                    >
                        Control Panel
                    </h2>
                </div>

                {/* Scenes Section */}
                <div style={cardStyle}>
                    <div
                        style={{
                            fontWeight: "600",
                            marginBottom: "16px",
                            fontSize: "15px",
                            color: "#f8fafc",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                        }}
                    >
                        🎬 Scenes
                    </div>

                    <div style={{marginBottom: "16px"}}>
                        <label
                            style={{
                                display: "block",
                                marginBottom: "8px",
                                fontSize: "12px",
                                color: "#cbd5e1",
                                fontWeight: "500",
                            }}
                        >
                            Import Images
                        </label>
                        <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={(e) => onImportImages(e.target.files)}
                            style={{
                                ...inputStyle,
                                padding: "8px",
                                cursor: "pointer",
                            }}
                        />
                    </div>

                    <div style={{display: "flex", alignItems: "center", gap: "10px"}}>
                        <label
                            style={{
                                fontSize: "12px",
                                color: "#cbd5e1",
                                fontWeight: "500",
                                minWidth: "45px",
                            }}
                        >
                            Active:
                        </label>
                        <select value={sceneId} onChange={(e) => setSceneId(e.target.value)}
                                style={{...selectStyle, flex: 1}}>
                            {scenes.map((k) => (
                                <option key={k} value={k}>
                                    {k}
                                </option>
                            ))}
                        </select>
                        <button
                            onClick={() => setConfig((o) => ({...o, startScene: sceneId}))}
                            style={{
                                ...buttonStyle,
                                padding: "6px 12px",
                                fontSize: "11px",
                                background: "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
                                borderColor: "#991b1b",
                            }}
                        >
                            Set Default
                        </button>
                    </div>
                </div>

                {/* Hotspots Section */}
                <div style={cardStyle}>
                    <div
                        style={{
                            fontWeight: "600",
                            marginBottom: "8px",
                            fontSize: "15px",
                            color: "#f8fafc",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                        }}
                    >
            <span style={{display: "flex", alignItems: "center", gap: "8px"}}>
              📍 Hotspots ({scene?.hotspots?.length || 0})
            </span>
                    </div>
                    <div
                        style={{
                            fontSize: "11px",
                            color: "#94a3b8",
                            marginBottom: "16px",
                            fontStyle: "italic",
                        }}
                    >
                        Right-click in panorama to add new hotspots
                    </div>

                    {scene?.hotspots?.map((h, i) => (
                        <div key={i} style={hotspotCardStyle}>
                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "1fr 1fr",
                                    gap: "12px",
                                    marginBottom: "12px",
                                }}
                            >
                                <label style={{display: "flex", flexDirection: "column", gap: "4px"}}>
                                    <span style={{
                                        fontSize: "11px",
                                        color: "#cbd5e1",
                                        fontWeight: "500"
                                    }}>Left/Right</span>
                                    <input
                                        type="number"
                                        step="0.001"
                                        value={h.yaw}
                                        onChange={(e) => updateHotspot(i, {yaw: Number.parseFloat(e.target.value)})}
                                        style={inputStyle}
                                    />
                                </label>

                                <label style={{display: "flex", flexDirection: "column", gap: "4px"}}>
                                    <span style={{fontSize: "11px", color: "#cbd5e1", fontWeight: "500"}}>Up/Down</span>
                                    <input
                                        type="number"
                                        step="0.001"
                                        value={h.pitch}
                                        onChange={(e) => updateHotspot(i, {pitch: Number.parseFloat(e.target.value)})}
                                        style={inputStyle}
                                    />
                                </label>

                                <label style={{display: "flex", flexDirection: "column", gap: "4px"}}>
                                    <span style={{fontSize: "11px", color: "#cbd5e1", fontWeight: "500"}}>Label</span>
                                    <input
                                        value={h.label || ""}
                                        onChange={(e) => updateHotspot(i, {label: e.target.value})}
                                        style={inputStyle}
                                        placeholder="Enter label..."
                                    />
                                </label>

                                <label style={{display: "flex", flexDirection: "column", gap: "4px"}}>
                                    <span style={{
                                        fontSize: "11px",
                                        color: "#cbd5e1",
                                        fontWeight: "500"
                                    }}>Target Scene</span>
                                    <select
                                        value={h.to || ""}
                                        onChange={(e) => updateHotspot(i, {to: e.target.value})}
                                        style={selectStyle}
                                    >
                                        <option value="">— Select Scene —</option>
                                        {scenes.map((s) => (
                                            <option key={s} value={s}>
                                                {s}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                            </div>

                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "1fr 1fr 1fr",
                                    gap: "10px",
                                    marginBottom: "12px",
                                }}
                            >
                                <label style={{display: "flex", flexDirection: "column", gap: "4px"}}>
                                    <span style={{fontSize: "11px", color: "#cbd5e1", fontWeight: "500"}}>Color</span>
                                    <select
                                        value={h.color || "dark"}
                                        onChange={(e) => updateHotspot(i, {color: e.target.value})}
                                        style={selectStyle}
                                    >
                                        <option value="dark">Dark</option>
                                        <option value="light">Light</option>
                                    </select>
                                </label>

                                <label style={{display: "flex", flexDirection: "column", gap: "4px"}}>
                                    <span style={{fontSize: "11px", color: "#cbd5e1", fontWeight: "500"}}>Arrow</span>
                                    <select
                                        value={h.arrow || "up"}
                                        onChange={(e) => updateHotspot(i, {arrow: e.target.value})}
                                        style={selectStyle}
                                    >
                                        <option value="up">Up</option>
                                        <option value="right">Right</option>
                                        <option value="down">Down</option>
                                        <option value="left">Left</option>
                                    </select>
                                </label>

                                <div style={{display: "flex", alignItems: "end"}}>
                                    <button
                                        style={{
                                            ...buttonStyle,
                                            background: "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
                                            borderColor: "#991b1b",
                                            width: "100%",
                                            fontSize: "11px",
                                        }}
                                        onClick={() => deleteHotspot(i)}
                                    >
                                        🗑️ Delete
                                    </button>
                                </div>
                            </div>

                            {/* Range Sliders */}
                            <div
                                style={{
                                    padding: "12px",
                                    background: "rgba(15, 23, 42, 0.5)",
                                    borderRadius: "8px",
                                    border: "1px solid #475569",
                                }}
                            >
                                <label style={{display: "block", marginBottom: "8px"}}>
                  <span
                      style={{
                          fontSize: "11px",
                          color: "#cbd5e1",
                          fontWeight: "500",
                          display: "block",
                          marginBottom: "4px",
                      }}
                  >
                    Left/Right Slider
                  </span>
                    <input
                        type="range"
                        min={-Math.PI}
                        max={Math.PI}
                        step="0.001"
                        value={h.yaw}
                        onChange={(e) => updateHotspot(i, {yaw: Number.parseFloat(e.target.value)})}
                        style={{
                            width: "100%",
                            height: "6px",
                            borderRadius: "3px",
                            background: "#374151",
                            outline: "none",
                            cursor: "pointer",
                        }}
                    />
                </label>

                <label style={{display: "block"}}>
                  <span
                      style={{
                          fontSize: "11px",
                          color: "#cbd5e1",
                          fontWeight: "500",
                          display: "block",
                          marginBottom: "4px",
                      }}
                  >
                    Up/Down Slider
                  </span>
                                    <input
                                        type="range"
                                        min={-0.8}
                                        max={0.8}
                                        step="0.001"
                                        value={h.pitch}
                                        onChange={(e) => updateHotspot(i, {pitch: Number.parseFloat(e.target.value)})}
                                        style={{
                                            width: "100%",
                                            height: "6px",
                                            borderRadius: "3px",
                                            background: "#374151",
                                            outline: "none",
                                            cursor: "pointer",
                                        }}
                                    />
                                </label>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
