import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const container = document.getElementById('three-lab');

if (!container) {
    throw new Error('3D laboratory container not found.');
}

// Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xdce8ed);
scene.fog = new THREE.Fog(0xdce8ed, 18, 45);

// Camera
const camera = new THREE.PerspectiveCamera(
    60,
    container.clientWidth / container.clientHeight,
    0.1,
    100
);

camera.position.set(0, 5, 12);
camera.lookAt(0, 2, 0);

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.HemisphereLight(0xffffff, 0x657080, 2);
scene.add(ambientLight);

const mainLight = new THREE.DirectionalLight(0xffffff, 2);
mainLight.position.set(5, 10, 7);
mainLight.castShadow = true;
scene.add(mainLight);

// Materials
const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0xb9c6c9,
    roughness: 0.8
});

const wallMaterial = new THREE.MeshStandardMaterial({
    color: 0xe8edf0
});

const benchMaterial = new THREE.MeshStandardMaterial({
    color: 0x795b46
});

const metalMaterial = new THREE.MeshStandardMaterial({
    color: 0x9ba8ae,
    metalness: 0.6,
    roughness: 0.35
});

// Helper to create boxes
function createBox(width, height, depth, x, y, z, material) {
    const geometry = new THREE.BoxGeometry(width, height, depth);
    const mesh = new THREE.Mesh(geometry, material);

    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    scene.add(mesh);
    return mesh;
}

// Laboratory floor
createBox(24, 0.3, 20, 0, -0.15, 0, floorMaterial);

// Back wall
createBox(24, 8, 0.3, 0, 4, -10, wallMaterial);

// Side walls
createBox(0.3, 8, 20, -12, 4, 0, wallMaterial);
createBox(0.3, 8, 20, 12, 4, 0, wallMaterial);

// Main laboratory bench
createBox(11, 0.25, 2.5, 0, 2, -2, benchMaterial);
createBox(0.3, 2, 0.3, -5, 1, -2, metalMaterial);
createBox(0.3, 2, 0.3, 5, 1, -2, metalMaterial);

// Side laboratory benches
createBox(7, 0.25, 1.8, -7, 2, 4, benchMaterial);
createBox(7, 0.25, 1.8, 7, 2, 4, benchMaterial);

// Storage shelf
for (let i = 0; i < 3; i++) {
    createBox(
        7, 0.12, 1,
        0, 2.2 + i * 1.2, -8.8,
        benchMaterial
    );
}

// Shelf supports
for (const x of [-3.3, 3.3]) {
    createBox(0.15, 4, 0.15, x, 3.5, -8.8, metalMaterial);
}

// Decorative laboratory bottles
const bottleColors = [0x72b7cf, 0x8bbf91, 0xc7a2d8, 0xd8b36a];

for (let i = 0; i < 8; i++) {
    const bottle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.25, 0.8, 24),
        new THREE.MeshStandardMaterial({
            color: bottleColors[i % bottleColors.length],
            roughness: 0.3
        })
    );

    bottle.position.set(-2.8 + i * 0.8, 2.7, -8.8);
    bottle.castShadow = true;
    scene.add(bottle);

    const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.13, 0.13, 0.12, 20),
        metalMaterial
    );

    cap.position.set(-2.8 + i * 0.8, 3.16, -8.8);
    scene.add(cap);
}

// Simple window panels
const windowMaterial = new THREE.MeshStandardMaterial({
    color: 0x9fd6ed,
    transparent: true,
    opacity: 0.65
});

for (const x of [-7, 0, 7]) {
    createBox(2.5, 2.2, 0.08, x, 5, -9.78, windowMaterial);
}

// Animation and rendering
function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}

animate();

// Responsive resizing
window.addEventListener('resize', () => {
    const width = container.clientWidth;
    const height = container.clientHeight;

    if (width === 0 || height === 0) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
});
