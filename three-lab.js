import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const container = document.getElementById('three-lab');

if (!container) {
    throw new Error('3D laboratory container not found.');
}

// SCENE
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xdce8ed);
scene.fog = new THREE.Fog(0xdce8ed, 18, 45);

// CAMERA
const camera = new THREE.PerspectiveCamera(
    60,
    container.clientWidth / container.clientHeight,
    0.1,
    100
);

camera.position.set(0, 5, 12);
camera.lookAt(0, 2, 0);

// RENDERER
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

// LIGHTING
const ambientLight = new THREE.HemisphereLight(0xffffff, 0x657080, 2);
scene.add(ambientLight);

const mainLight = new THREE.DirectionalLight(0xffffff, 2);
mainLight.position.set(5, 10, 7);
mainLight.castShadow = true;
scene.add(mainLight);

// MATERIALS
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

// BOX CREATION
function createBox(width, height, depth, x, y, z, material) {
    const geometry = new THREE.BoxGeometry(width, height, depth);
    const mesh = new THREE.Mesh(geometry, material);

    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    scene.add(mesh);
    return mesh;
}

// LABORATORY FLOOR
createBox(24, 0.3, 20, 0, -0.15, 0, floorMaterial);

// BACK WALL
createBox(24, 8, 0.3, 0, 4, -10, wallMaterial);

// SIDE WALLS
createBox(0.3, 8, 20, -12, 4, 0, wallMaterial);
createBox(0.3, 8, 20, 12, 4, 0, wallMaterial);

// MAIN LABORATORY BENCH
createBox(11, 0.25, 2.5, 0, 2, -2, benchMaterial);
createBox(0.3, 2, 0.3, -5, 1, -2, metalMaterial);
createBox(0.3, 2, 0.3, 5, 1, -2, metalMaterial);

// SIDE LABORATORY BENCHES
createBox(7, 0.25, 1.8, -7, 2, 4, benchMaterial);
createBox(7, 0.25, 1.8, 7, 2, 4, benchMaterial);

// STORAGE SHELF
for (let i = 0; i < 3; i++) {
    createBox(
        7, 0.12, 1,
        0, 2.2 + i * 1.2, -8.8,
        benchMaterial
    );
}

// SHELF SUPPORTS
for (const x of [-3.3, 3.3]) {
    createBox(0.15, 4, 0.15, x, 3.5, -8.8, metalMaterial);
}

// DECORATIVE LABORATORY BOTTLES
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

// WINDOWS
const windowMaterial = new THREE.MeshStandardMaterial({
    color: 0x9fd6ed,
    transparent: true,
    opacity: 0.65
});

for (const x of [-7, 0, 7]) {
    createBox(2.5, 2.2, 0.08, x, 5, -9.78, windowMaterial);
}

// EQUIPMENT MANAGEMENT
let equipmentCounter = 0;
const placedEquipment = new Map();

const benchTopY = 2.125;
const benchZ = -2;

// GLASS MATERIAL
function makeGlassMaterial() {
    return new THREE.MeshPhysicalMaterial({
        color: 0xeafaff,
        transparent: true,
        opacity: 0.32,
        roughness: 0.08,
        transmission: 0.15,
        side: THREE.DoubleSide,
        depthWrite: false
    });
}

// ADD SOLUTION LIQUID
function addSolutionLiquid(group, equipmentName, solution) {

    let radius = 0.30;
    let height = 0.16;
    let positionY = 0.17;

    if (equipmentName === "Test Tube") {
        radius = 0.12;
        height = 0.25;
        positionY = 0.31;
    }

    if (equipmentName === "Flask") {
        radius = 0.25;
        height = 0.16;
        positionY = 0.12;
    }

    let liquidColor = 0xeafaff;
    let opacity = 0.35;

    if (solution === "Methylene Blue") {
        liquidColor = 0x1769d2;
        opacity = 0.8;
    }

    const liquid = new THREE.Mesh(
        new THREE.CylinderGeometry(radius, radius, height, 32),
        new THREE.MeshPhysicalMaterial({
            color: liquidColor,
            transparent: true,
            opacity: opacity,
            roughness: 0.2,
            side: THREE.DoubleSide
        })
    );

    liquid.name = "solution-liquid";
    liquid.position.y = positionY;

    group.add(liquid);
}

// ADD EQUIPMENT
function add3DEquipment(name, solution = null) {

    const id = "equipment-" + (++equipmentCounter);
    const group = new THREE.Group();

    const glass = makeGlassMaterial();

    // BEAKER
    if (name === "Beaker") {

        const body = new THREE.Mesh(
            new THREE.CylinderGeometry(0.45, 0.38, 0.9, 32, 1, true),
            glass
        );

        body.position.y = 0.45;
        group.add(body);

        const bottom = new THREE.Mesh(
            new THREE.CylinderGeometry(0.38, 0.38, 0.025, 32),
            glass
        );

        bottom.position.y = 0.012;
        group.add(bottom);

        const rim = new THREE.Mesh(
            new THREE.TorusGeometry(0.45, 0.018, 8, 32),
            glass
        );

        rim.rotation.x = Math.PI / 2;
        rim.position.y = 0.9;
        group.add(rim);
    }

    // TEST TUBE
    else if (name === "Test Tube") {

        const body = new THREE.Mesh(
            new THREE.CylinderGeometry(0.16, 0.16, 0.72, 24, 1, true),
            glass
        );

        body.position.y = 0.54;
        group.add(body);

        const bottom = new THREE.Mesh(
            new THREE.SphereGeometry(
                0.16, 24, 16, 0, Math.PI * 2,
                Math.PI / 2, Math.PI
            ),
            glass
        );

        bottom.position.y = 0.18;
        group.add(bottom);

        const rim = new THREE.Mesh(
            new THREE.TorusGeometry(0.16, 0.012, 8, 24),
            glass
        );

        rim.rotation.x = Math.PI / 2;
        rim.position.y = 0.9;
        group.add(rim);
    }

    // ERLENMEYER FLASK
    else if (name === "Flask") {

        const points = [
            new THREE.Vector2(0.02, 0),
            new THREE.Vector2(0.32, 0.04),
            new THREE.Vector2(0.43, 0.18),
            new THREE.Vector2(0.30, 0.45),
            new THREE.Vector2(0.14, 0.68),
            new THREE.Vector2(0.14, 1.0)
        ];

        const body = new THREE.Mesh(
            new THREE.LatheGeometry(points, 32),
            glass
        );

        group.add(body);

        const rim = new THREE.Mesh(
            new THREE.TorusGeometry(0.14, 0.015, 8, 24),
            glass
        );

        rim.rotation.x = Math.PI / 2;
        rim.position.y = 1.0;
        group.add(rim);
    }

    else {
        console.warn("Unknown equipment:", name);
        return null;
    }

    // ADD SELECTED SOLUTION
    if (solution) {
        addSolutionLiquid(group, name, solution);
    }

    // EQUIPMENT POSITION
    const slot = placedEquipment.size;

    group.position.set(
        -3.8 + (slot % 7) * 1.2,
        benchTopY,
        benchZ
    );

    group.userData.id = id;
    group.userData.name = name;
    group.userData.solution = solution;

    group.traverse(object => {
        if (object.isMesh) {
            object.castShadow = true;
            object.receiveShadow = true;
        }
    });

    scene.add(group);
    placedEquipment.set(id, group);

    return id;
}

// CHANGE OR EMPTY SOLUTION
function update3DEquipmentSolution(id, solution) {

    const group = placedEquipment.get(id);

    if (!group) return false;

    const oldLiquid = group.getObjectByName("solution-liquid");

    if (oldLiquid) {
        group.remove(oldLiquid);
        oldLiquid.geometry.dispose();
        oldLiquid.material.dispose();
    }

    if (solution) {
        addSolutionLiquid(group, group.userData.name, solution);
    }

    group.userData.solution = solution;

    return true;
}

// REMOVE EQUIPMENT
function remove3DEquipment(id) {

    const group = placedEquipment.get(id);

    if (!group) return;

    scene.remove(group);

    group.traverse(object => {
        if (object.isMesh) {
            object.geometry.dispose();

            if (Array.isArray(object.material)) {
                object.material.forEach(material => material.dispose());
            } else {
                object.material.dispose();
            }
        }
    });

    placedEquipment.delete(id);
}

// MAKE FUNCTIONS AVAILABLE TO SCRIPT.JS
window.add3DEquipment = add3DEquipment;
window.remove3DEquipment = remove3DEquipment;
window.update3DEquipmentSolution = update3DEquipmentSolution;

// ANIMATION
function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}

animate();

// RESPONSIVE RESIZING
window.addEventListener('resize', () => {

    const width = container.clientWidth;
    const height = container.clientHeight;

    if (width === 0 || height === 0) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
});

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const container = document.getElementById('three-lab');

if (!container) {
    throw new Error('3D laboratory container not found.');
}

// SCENE
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xdce8ed);
scene.fog = new THREE.Fog(0xdce8ed, 18, 45);

// CAMERA
const camera = new THREE.PerspectiveCamera(
    60,
    container.clientWidth / container.clientHeight,
    0.1,
    100
);

camera.position.set(0, 5, 12);
camera.lookAt(0, 2, 0);

// RENDERER
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

// LIGHTING
const ambientLight = new THREE.HemisphereLight(0xffffff, 0x657080, 2);
scene.add(ambientLight);

const mainLight = new THREE.DirectionalLight(0xffffff, 2);
mainLight.position.set(5, 10, 7);
mainLight.castShadow = true;
scene.add(mainLight);

// MATERIALS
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

// BOX CREATION
function createBox(width, height, depth, x, y, z, material) {
    const geometry = new THREE.BoxGeometry(width, height, depth);
    const mesh = new THREE.Mesh(geometry, material);

    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    scene.add(mesh);
    return mesh;
}

// LABORATORY FLOOR
createBox(24, 0.3, 20, 0, -0.15, 0, floorMaterial);

// BACK WALL
createBox(24, 8, 0.3, 0, 4, -10, wallMaterial);

// SIDE WALLS
createBox(0.3, 8, 20, -12, 4, 0, wallMaterial);
createBox(0.3, 8, 20, 12, 4, 0, wallMaterial);

// MAIN LABORATORY BENCH
createBox(11, 0.25, 2.5, 0, 2, -2, benchMaterial);
createBox(0.3, 2, 0.3, -5, 1, -2, metalMaterial);
createBox(0.3, 2, 0.3, 5, 1, -2, metalMaterial);

// SIDE LABORATORY BENCHES
createBox(7, 0.25, 1.8, -7, 2, 4, benchMaterial);
createBox(7, 0.25, 1.8, 7, 2, 4, benchMaterial);

// STORAGE SHELF
for (let i = 0; i < 3; i++) {
    createBox(
        7, 0.12, 1,
        0, 2.2 + i * 1.2, -8.8,
        benchMaterial
    );
}

// SHELF SUPPORTS
for (const x of [-3.3, 3.3]) {
    createBox(0.15, 4, 0.15, x, 3.5, -8.8, metalMaterial);
}

// DECORATIVE LABORATORY BOTTLES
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

// WINDOWS
const windowMaterial = new THREE.MeshStandardMaterial({
    color: 0x9fd6ed,
    transparent: true,
    opacity: 0.65
});

for (const x of [-7, 0, 7]) {
    createBox(2.5, 2.2, 0.08, x, 5, -9.78, windowMaterial);
}

// EQUIPMENT MANAGEMENT
let equipmentCounter = 0;
const placedEquipment = new Map();

const benchTopY = 2.125;
const benchZ = -2;

// GLASS MATERIAL
function makeGlassMaterial() {
    return new THREE.MeshPhysicalMaterial({
        color: 0xeafaff,
        transparent: true,
        opacity: 0.32,
        roughness: 0.08,
        transmission: 0.15,
        side: THREE.DoubleSide,
        depthWrite: false
    });
}

// ADD SOLUTION LIQUID
function addSolutionLiquid(group, equipmentName, solution) {

    let radius = 0.30;
    let height = 0.16;
    let positionY = 0.17;

    if (equipmentName === "Test Tube") {
        radius = 0.12;
        height = 0.25;
        positionY = 0.31;
    }

    if (equipmentName === "Flask") {
        radius = 0.25;
        height = 0.16;
        positionY = 0.12;
    }

    let liquidColor = 0xeafaff;
    let opacity = 0.35;

    if (solution === "Methylene Blue") {
        liquidColor = 0x1769d2;
        opacity = 0.8;
    }

    const liquid = new THREE.Mesh(
        new THREE.CylinderGeometry(radius, radius, height, 32),
        new THREE.MeshPhysicalMaterial({
            color: liquidColor,
            transparent: true,
            opacity: opacity,
            roughness: 0.2,
            side: THREE.DoubleSide
        })
    );

    liquid.name = "solution-liquid";
    liquid.position.y = positionY;

    group.add(liquid);
}

// ADD EQUIPMENT
function add3DEquipment(name, solution = null) {

    const id = "equipment-" + (++equipmentCounter);
    const group = new THREE.Group();

    const glass = makeGlassMaterial();

    // BEAKER
    if (name === "Beaker") {

        const body = new THREE.Mesh(
            new THREE.CylinderGeometry(0.45, 0.38, 0.9, 32, 1, true),
            glass
        );

        body.position.y = 0.45;
        group.add(body);

        const bottom = new THREE.Mesh(
            new THREE.CylinderGeometry(0.38, 0.38, 0.025, 32),
            glass
        );

        bottom.position.y = 0.012;
        group.add(bottom);

        const rim = new THREE.Mesh(
            new THREE.TorusGeometry(0.45, 0.018, 8, 32),
            glass
        );

        rim.rotation.x = Math.PI / 2;
        rim.position.y = 0.9;
        group.add(rim);
    }

    // TEST TUBE
    else if (name === "Test Tube") {

        const body = new THREE.Mesh(
            new THREE.CylinderGeometry(0.16, 0.16, 0.72, 24, 1, true),
            glass
        );

        body.position.y = 0.54;
        group.add(body);

        const bottom = new THREE.Mesh(
            new THREE.SphereGeometry(
                0.16, 24, 16, 0, Math.PI * 2,
                Math.PI / 2, Math.PI
            ),
            glass
        );

        bottom.position.y = 0.18;
        group.add(bottom);

        const rim = new THREE.Mesh(
            new THREE.TorusGeometry(0.16, 0.012, 8, 24),
            glass
        );

        rim.rotation.x = Math.PI / 2;
        rim.position.y = 0.9;
        group.add(rim);
    }

    // ERLENMEYER FLASK
    else if (name === "Flask") {

        const points = [
            new THREE.Vector2(0.02, 0),
            new THREE.Vector2(0.32, 0.04),
            new THREE.Vector2(0.43, 0.18),
            new THREE.Vector2(0.30, 0.45),
            new THREE.Vector2(0.14, 0.68),
            new THREE.Vector2(0.14, 1.0)
        ];

        const body = new THREE.Mesh(
            new THREE.LatheGeometry(points, 32),
            glass
        );

        group.add(body);

        const rim = new THREE.Mesh(
            new THREE.TorusGeometry(0.14, 0.015, 8, 24),
            glass
        );

        rim.rotation.x = Math.PI / 2;
        rim.position.y = 1.0;
        group.add(rim);
    }

    else {
        console.warn("Unknown equipment:", name);
        return null;
    }

    // ADD SELECTED SOLUTION
    if (solution) {
        addSolutionLiquid(group, name, solution);
    }

    // EQUIPMENT POSITION
    const slot = placedEquipment.size;

    group.position.set(
        -3.8 + (slot % 7) * 1.2,
        benchTopY,
        benchZ
    );

    group.userData.id = id;
    group.userData.name = name;
    group.userData.solution = solution;

    group.traverse(object => {
        if (object.isMesh) {
            object.castShadow = true;
            object.receiveShadow = true;
        }
    });

    scene.add(group);
    placedEquipment.set(id, group);

    return id;
}

// CHANGE OR EMPTY SOLUTION
function update3DEquipmentSolution(id, solution) {

    const group = placedEquipment.get(id);

    if (!group) return false;

    const oldLiquid = group.getObjectByName("solution-liquid");

    if (oldLiquid) {
        group.remove(oldLiquid);
        oldLiquid.geometry.dispose();
        oldLiquid.material.dispose();
    }

    if (solution) {
        addSolutionLiquid(group, group.userData.name, solution);
    }

    group.userData.solution = solution;

    return true;
}

// REMOVE EQUIPMENT
function remove3DEquipment(id) {

    const group = placedEquipment.get(id);

    if (!group) return;

    scene.remove(group);

    group.traverse(object => {
        if (object.isMesh) {
            object.geometry.dispose();

            if (Array.isArray(object.material)) {
                object.material.forEach(material => material.dispose());
            } else {
                object.material.dispose();
            }
        }
    });

    placedEquipment.delete(id);
}

// MAKE FUNCTIONS AVAILABLE TO SCRIPT.JS
window.add3DEquipment = add3DEquipment;
window.remove3DEquipment = remove3DEquipment;
window.update3DEquipmentSolution = update3DEquipmentSolution;

// ANIMATION
function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}

animate();

// RESPONSIVE RESIZING
window.addEventListener('resize', () => {

    const width = container.clientWidth;
    const height = container.clientHeight;

    if (width === 0 || height === 0) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
});
