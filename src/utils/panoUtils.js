import * as THREE from "three";

export const RADIUS = 50;

export function dirFromYawPitch(yaw, pitch) {
    const x = Math.cos(pitch) * Math.sin(yaw);
    const y = Math.sin(pitch);
    const z = Math.cos(pitch) * Math.cos(yaw);
    return new THREE.Vector3(x, y, z);
}

export function yawPitchFromVec3(v) {
    const n = v.clone().normalize();
    return { yaw: Math.atan2(n.x, n.z), pitch: Math.asin(n.y) };
}

export function idFromFileName(name) {
    return name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
