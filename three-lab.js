import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

// ======================================
// 1. LABORATORY CONTAINER
// ======================================

const container = document.getElementById('three-lab');

if (!container) {
    throw new Error('3D laboratory container not found.');
}

// Give the 3D area a visible height.
container.style.width = '100%';
container.style.height = '550px';
container.style.minHeight = '400px';
container.style.overflow = 'hidden';
container.style.background = '#b9d4e5';

// ======================================
// 2. SCENE
// ======================================

const scene = new THREE.Scene();

scene.background = new THREE.Color(0xb9d4e5);
scene.fog = new THREE.Fog(0xb9d4e5, 25, 60);

// ======================================
// 3. CAMERA
// ======================================

const camera = new THREE.PerspectiveCamera(
    55,
    container.clientWidth / container.clientHeight,
    0.1,
    100
);

camera.position.set(10, 8, 13);
camera.lookAt(0, 1.5, 0);

// ======================================
// 4. RENDERER
// ======================================

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

renderer.setSize(
    container.clientWidth,
    container.clientHeight
);

renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

renderer.outputColorSpace = THREE.SRGBColorSpace;

container.appendChild(renderer.domElement);

// ======================================
// 5. LIGHTING
// ======================================

const ambientLight = new THREE.AmbientLight(
    0xffffff,
    1.5
);

scene.add(ambientLight);

const mainLight = new THREE.DirectionalLight(
    0xffffff,
    2
);

mainLight.position.set(5, 12, 8);
mainLight.castShadow = true;

scene.add(mainLight);

const backLight = new THREE.PointLight(
    0xffffff,
    80,
    30
);

backLight.position.set(-5, 7, -4);
scene.add(backLight);

// ======================================
// 6. MATERIALS
// ======================================

const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0xc7cbd0,
    roughness: 0.8
});

const wallMaterial = new THREE.MeshStandardMaterial({
    color: 0xe8edf0,
    roughness: 0.9
});

const tableMaterial = new THREE.MeshStandardMaterial({
    color: 0x79543a,
    roughness: 0.7
});

const metalMaterial = new THREE.MeshStandardMaterial({
    color: 0x777f88,
    metalness: 0.65,
    roughness: 0.35
});

const shelfMaterial = new THREE.MeshStandardMaterial({
    color: 0x60452f,
    roughness: 0.8
});

// ======================================
// 7. HELPER FUNCTION
// ======================================

function createBox(
    width,
    height,
    depth,
    material,
    x,
    y,
    z
) {
    const geometry = new THREE.BoxGeometry(
        width,
        height,
        depth
    );

    const mesh = new THREE.Mesh(
        geometry,
        material
    );

    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    scene.add(mesh);

    return mesh;
}

// ======================================
// 8. LABORATORY FLOOR
// ======================================

createBox(
    24, 0.2, 24,
    floorMaterial,
    0, -0.1, 0
);

// ======================================
// 9. LABORATORY WALLS
// ======================================

// Back wall
createBox(
    24, 8, 0.3,
    wallMaterial,
    0, 4, -12
);

// Left wall
createBox(
    0.3, 8, 24,
    wallMaterial,
    -12, 4, 0
);

// Right wall
createBox(
    0.3, 8, 24,
    wallMaterial,
    12, 4, 0
);

// ======================================
// 10. WINDOWS
// ======================================

const glassMaterial = new THREE.MeshStandardMaterial({
    color: 0x8dc9e8,
    transparent: true,
    opacity: 0.55,
    roughness: 0.2
});

const windowFrameMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.6
});

function createWindow(x, y, z) {
    createBox(
        3, 2.5, 0.12,
        glassMaterial,
        x, y, z
    );

    // Window frame
    createBox(
        0.12, 2.7, 0.2,
        windowFrameMaterial,
        x - 1.5, y, z
    );

    createBox(
        0.12, 2.7, 0.2,
        windowFrameMaterial,
        x + 1.5, y, z
    );

    createBox(
        3.1, 0.12, 0.2,
        windowFrameMaterial,
        x, y + 1.3, z
    );

    createBox(
        3.1, 0.12, 0.2,
        windowFrameMaterial,
        x, y - 1.3, z
    );

    createBox(
        0.08, 2.5, 0.2,
        windowFrameMaterial,
        x, y, z
    );
}

createWindow(-5, 4.5, -11.78);
createWindow(1, 4.5, -11.78);

// ======================================
// 11. LABORATORY TABLES
// ======================================

function createLabTable(x, z) {

    // Tabletop
    createBox(
        6, 0.25, 2,
        tableMaterial,
        x, 1.2, z
    );

    // Four legs
    const legPositions = [
        [-2.7, -0.8],
        [2.7, -0.8],
        [-2.7, 0.8],
        [2.7, 0.8]
    ];

    legPositions.forEach(position => {

        createBox(
            0.2, 1.2, 0.2,
            metalMaterial,
            x + position[0],
            0.6,
            z + position[1]
        );

    });
}

// Main central table
createLabTable(0, 0);

// Left-side table
createLabTable(-6, -5);

// Right-side table
createLabTable(6, -5);

// ======================================
// 12. WALL SHELVES
// ======================================

function createShelf(x, y, z) {

    // Shelf board
    createBox(
        8, 0.2, 1,
        shelfMaterial,
        x, y, z
    );

    // Shelf supports
    createBox(
        0.2, 0.8, 0.2,
        metalMaterial,
        x - 3.5, y - 0.5, z
    );

    createBox(
        0.2, 0.8, 0.2,
        metalMaterial,
        x + 3.5, y - 0.5, z
    );
}

createShelf(0, 3.2, -9.5);
createShelf(0, 5.2, -9.5);

// ======================================
// 13. DECORATIVE REAGENT BOTTLES
// ======================================

const bottleColors = [
    0x2b83c5,
    0x45a36b,
    0xd9b84c,
    0x9b69c5,
    0xd66b55,
    0x4ca9b5
];

function createBottle(x, y, z, color) {

    const bottleMaterial = new THREE.MeshStandardMaterial({
        color: color,
        roughness: 0.3,
        metalness: 0.05
    });

    const bottleGeometry = new THREE.CylinderGeometry(
        0.22, 0.25, 0.75, 24
    );

    const bottle = new THREE.Mesh(
        bottleGeometry,
        bottleMaterial
    );

    bottle.position.set(x, y + 0.38, z);
    bottle.castShadow = true;

    scene.add(bottle);

    // Bottle neck
    const neckGeometry = new THREE.CylinderGeometry(
        0.09, 0.12, 0.22, 20
    );

    const neck = new THREE.Mesh(
        neckGeometry,
        bottleMaterial
    );

    neck.position.set(x, y + 0.85, z);
    scene.add(neck);

    // Bottle cap
    const capGeometry = new THREE.CylinderGeometry(
        0.11, 0.11, 0.12, 20
    );

    const cap = new THREE.Mesh(
        capGeometry,
        metalMaterial
    );

    cap.position.set(x, y + 1.02, z);
    scene.add(cap);
}

// Bottles on the upper shelves
for (let i = 0; i < 6; i++) {

    createBottle(
        -3.2 + i * 1.25,
        3.3,
        -9.5,
        bottleColors[i]
    );

    createBottle(
        -3.2 + i * 1.25,
        5.3,
        -9.5,
        bottleColors[(i + 2) % bottleColors.length]
    );
}

// ======================================
// 14. EQUIPMENT MATERIALS
// ======================================

const equipmentGlass = new THREE.MeshPhysicalMaterial({
    color: 0xdcecf5,
    transparent: true,
    opacity: 0.42,
    roughness: 0.08,
    metalness: 0,
    side: THREE.DoubleSide,
    depthWrite: false
});

const equipmentMaterial = new THREE.MeshStandardMaterial({
    color: 0xc5cbd0,
    metalness: 0.7,
    roughness: 0.3
});

// ======================================
// 15. EQUIPMENT TRACKING
// ======================================

let equipmentCounter = 0;

const placedEquipment = new Map();

// ======================================
// 16. CREATE LIQUID
// ======================================

function addSolutionLiquid(group, equipmentName, solution) {

    let liquidColor = 0x9dcce5;

    if (solution === 'Methylene Blue') {
        liquidColor = 0x1769d2;
    }

    if (solution === 'Distilled Water') {
        liquidColor = 0xbde9f5;
    }

    const liquidMaterial = new THREE.MeshPhysicalMaterial({
        color: liquidColor,
        transparent: true,
        opacity: 0.85,
        roughness: 0.15,
        side: THREE.DoubleSide
    });

    let geometry;
    let yPosition;

    if (equipmentName === 'Beaker') {

        geometry = new THREE.CylinderGeometry(
            0.31, 0.29, 0.18, 32
        );

        yPosition = 0.24;

    } else if (equipmentName === 'Test Tube') {

        geometry = new THREE.CylinderGeometry(
            0.10, 0.10, 0.35, 24
        );

        yPosition = 0.32;

    } else {

        geometry = new THREE.CylinderGeometry(
            0.23, 0.28, 0.16, 32
        );

        yPosition = 0.15;
    }

    const liquid = new THREE.Mesh(
        geometry,
        liquidMaterial
    );

    liquid.name = 'solution-liquid';
    liquid.position.y = yPosition;

    group.add(liquid);
}

// ======================================
// 17. CREATE 3D EQUIPMENT
// ======================================

function add3DEquipment(name, solution = null) {

    const group = new THREE.Group();

    group.userData.equipmentName = name;

    // ------------------------------
    // BEAKER
    // ------------------------------

    if (name === 'Beaker') {

        const body = new THREE.Mesh(
            new THREE.CylinderGeometry(
                0.38, 0.32, 0.85, 32, 1, true
            ),
            equipmentGlass
        );

        body.position.y = 0.48;
        group.add(body);

        const bottom = new THREE.Mesh(
            new THREE.CylinderGeometry(
                0.32, 0.32, 0.06, 32
            ),
            equipmentGlass
        );

        bottom.position.y = 0.06;
        group.add(bottom);

    }

    // ------------------------------
    // TEST TUBE
    // ------------------------------

    else if (name === 'Test Tube') {

        const body = new THREE.Mesh(
            new THREE.CylinderGeometry(
                0.14, 0.14, 0.95, 24, 1, true
            ),
            equipmentGlass
        );

        body.position.y = 0.55;
        group.add(body);

        const bottom = new THREE.Mesh(
            new THREE.SphereGeometry(
                0.14, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2
            ),
            equipmentGlass
        );

        bottom.position.y = 0.075;
        group.add(bottom);
    }

    // ------------------------------
    // ERLENMEYER FLASK
    // ------------------------------

    else if (name === 'Flask') {

        const body = new THREE.Mesh(
            new THREE.CylinderGeometry(
                0.12, 0.45, 0.85, 32, 1, true
            ),
            equipmentGlass
        );

        body.position.y = 0.47;
        group.add(body);

        const neck = new THREE.Mesh(
            new THREE.CylinderGeometry(
                0.12, 0.12, 0.45, 24, 1, true
            ),
            equipmentGlass
        );

        neck.position.y = 1.12;
        group.add(neck);

        const bottom = new THREE.Mesh(
            new THREE.SphereGeometry(
                0.40, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2
            ),
            equipmentGlass
        );

        bottom.position.y = 0.06;
        group.add(bottom);
    }

    else {
        console.warn('Unknown equipment:', name);
        return null;
    }

    // Equipment position on the central table
    const id = ++equipmentCounter;

    group.position.set(
        -1.8 + ((id - 1) % 4) * 1.15,
        1.33,
        0
    );

    group.userData.id = id;
    group.userData.solution = solution;

    if (solution) {
        addSolutionLiquid(group, name, solution);
    }

    scene.add(group);

    placedEquipment.set(id, group);

    return id;
}

// ======================================
// 18. UPDATE EQUIPMENT SOLUTION
// ======================================

function update3DEquipmentSolution(id, solution) {

    const group = placedEquipment.get(id);

    if (!group) {
        console.warn('Equipment not found:', id);
        return;
    }

    // Remove previous liquid
    const oldLiquid = group.getObjectByName(
        'solution-liquid'
    );

    if (oldLiquid) {

        oldLiquid.geometry.dispose();
        oldLiquid.material.dispose();

        group.remove(oldLiquid);
    }

    // Add new liquid
    if (solution) {

        addSolutionLiquid(
            group,
            group.userData.equipmentName,
            solution
        );
    }

    group.userData.solution = solution;
}

// ======================================
// 19. REMOVE EQUIPMENT
// ======================================

function remove3DEquipment(id) {

    const group = placedEquipment.get(id);

    if (!group) {
        return;
    }

    group.traverse(object => {

        if (object.isMesh) {

            object.geometry.dispose();

            if (Array.isArray(object.material)) {
                object.material.forEach(material => {
                    material.dispose();
                });
            } else if (object.material) {
                object.material.dispose();
            }
        }
    });

    scene.remove(group);

    placedEquipment.delete(id);
}

// ======================================
// 20. CONNECT WITH SCRIPT.JS
// ======================================

window.add3DEquipment = add3DEquipment;

window.update3DEquipmentSolution =
    update3DEquipmentSolution;

window.remove3DEquipment = remove3DEquipment;

// ======================================
// 21. RESPONSIVE RESIZING
// ======================================

function resizeLaboratory() {

    const width = container.clientWidth;
    const height = container.clientHeight;

    if (width === 0 || height === 0) {
        return;
    }

    camera.aspect = width / height;

    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
}

window.addEventListener(
    'resize',
    resizeLaboratory
);

// ======================================
// 22. ANIMATION
// ======================================

function animate() {

    requestAnimationFrame(animate);

    renderer.render(scene, camera);
}

resizeLaboratory();
animate();

console.log('Virtual Chemistry Laboratory loaded successfully!');

