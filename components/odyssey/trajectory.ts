import * as THREE from 'three';
import { ODYSSEY_MILESTONES } from './types';

// Trajectory spline points: Origin (Photo hero) + 6 milestones + subtle extension toward horizon
export const TRAJECTORY_POINTS: [number, number, number][] = [
	[0, 0, 0], // Origin: Krish Hero Subject
	...ODYSSEY_MILESTONES.map((m) => m.position),
	[0, 7, -260], // Horizon continuation
];

export function createTrajectoryCurve(): THREE.CatmullRomCurve3 {
	const vectors = TRAJECTORY_POINTS.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
	return new THREE.CatmullRomCurve3(vectors, false, 'centripetal', 0.5);
}
