import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

// ============================================================
// VIRTUAL CHEMISTRY LAB - COMPLETE THREE.JS SCENE
// ============================================================

const container = document.getElementById('three-lab');

if (!container) {
    throw new Error('3D laboratory container not found.');
}

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xb9d3df);
scene.fog = new THREE.Fog(0xb9d3df, 28, 65);

const camera = new THREE.PerspectiveCamera(
    60,
    container.clientWidth / container.clientHeight,
    0.1,
    1000
);

camera.position.set(0, 5.5, 17);
camera.lookAt(0, 3, -2);

const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false
});

renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

container.innerHTML = '';
container.appendChild(renderer.domElement);

// ============================================================
// LIGHTING
// ============================================================

const ambientLight = new THREE.AmbientLight(0xffffff, 1.7);
scene.add(ambientLight);

const mainLight = new THREE.DirectionalLight(0xffffff, 2.2);
mainLight.position.set(5, 12, 8);
mainLight.castShadow = true;
scene.add(mainLight);

const backLight = new THREE.PointLight(0xd9efff, 45, 35);
backLight.position.set(-8, 7, -8);
scene.add(backLight);

// ============================================================
// MATERIALS
// ============================================================

const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0xcbd3d7,
    roughness: 0.85
});

const wallMaterial = new THREE.MeshStandardMaterial({
    color: 0xe7edf0,
    roughness: 0.9
});

const tableMaterial = new THREE.MeshStandardMaterial({
    color: 0x725b48,
    roughness: 0.65
});

const metalMaterial = new THREE.MeshStandardMaterial({
    color: 0x777f86,
    metalness: 0.65,
    roughness: 0.35
});

const equipmentGlass = new THREE.MeshPhysicalMaterial({
    color: 0xdff7ff,
    transparent: true,
    opacity: 0.3,
    roughness: 0.08,
    metalness: 0,
    transmission: 0.35,
    thickness: 0.2,
    side: THREE.DoubleSide
});

const whiteMaterial = new THREE.MeshStandardMaterial({
    color: 0xf5f5f0,
    roughness: 0.8
});

// ============================================================
// HELPER FUNCTION
// ============================================================

function addBox(
    width,
    height,
    depth,
    x,
    y,
    z,
    material,
    castShadow = true,
    receiveShadow = true
) {
    const geometry = new THREE.BoxGeometry(width, height, depth);
    const mesh = new THREE.Mesh(geometry, material);

    mesh.position.set(x, y, z);
    mesh.castShadow = castShadow;
    mesh.receiveShadow = receiveShadow;

    scene.add(mesh);
    return mesh;
}

// ============================================================
// LABORATORY ROOM
// ============================================================

// Floor
addBox(30, 0.3, 34, 0, -0.15, -3, floorMaterial);

// Back wall
addBox(30, 12, 0.35, 0, 6, -20, wallMaterial);

// Left wall
addBox(0.35, 12, 34, -15, 6, -3, wallMaterial);

// Right wall
addBox(0.35, 12, 34, 15, 6, -3, wallMaterial);

// Ceiling
addBox(30, 0.3, 34, 0, 12, -3, whiteMaterial, false, false);

// ============================================================
// WINDOWS
// ============================================================

const windowGlass = new THREE.MeshStandardMaterial({
    color: 0x9bd7ef,
    transparent: true,
    opacity: 0.55,
    roughness: 0.15
});

function createWindow(x, y, z, width, height) {
    addBox(
        width,
        height,
        0.12,
        x,
        y,
        z,
        windowGlass,
        false,
        false
    );

    const frameMaterial = metalMaterial;

    addBox(width + 0.15, 0.12, 0.18, x, y + height / 2, z, frameMaterial);
    addBox(width + 0.15, 0.12, 0.18, x, y - height / 2, z, frameMaterial);
    addBox(0.12, height, 0.18, x - width / 2, y, z, frameMaterial);
    addBox(0.12, height, 0.18, x + width / 2, y, z, frameMaterial);

    addBox(0.07, height, 0.2, x, y, z, frameMaterial, false, false);
}

createWindow(-8, 7, -19.75, 4, 3.5);
createWindow(0, 7, -19.75, 4, 3.5);
createWindow(8, 7, -19.75, 4, 3.5);

// ============================================================
// LABORATORY TABLES
// ============================================================

function createLabTable(x, z, width = 7) {
    const topY = 2.2;

    addBox(
        width,
        0.25,
        2.2,
        x,
        topY,
        z,
        tableMaterial
    );

    const legPositions = [
        [-width / 2 + 0.2, -0.8],
        [width / 2 - 0.2, -0.8],
        [-width / 2 + 0.2, 0.8],
        [width / 2 - 0.2, 0.8]
    ];

    legPositions.forEach(([dx, dz]) => {
        addBox(
            0.18,
            2.1,
            0.18,
            x + dx,
            1.05,
            z + dz,
            metalMaterial
        );
    });

    addBox(
        width - 0.4,
        0.12,
        1.8,
        x,
        0.55,
        z,
        metalMaterial
    );
}

createLabTable(-7, 2, 7);
createLabTable(0, -3, 7);
createLabTable(7, 2, 7);

// ============================================================
// WALL SHELVES
// ============================================================

function createWallShelf(x, y, z, width = 5) {
    addBox(
        width,
        0.18,
        0.8,
        x,
        y,
        z,
        tableMaterial
    );

    addBox(
        width,
        0.12,
        0.12,
        x,
        y - 0.18,
        z - 0.32,
        metalMaterial
    );
}

createWallShelf(-8, 4.2, -18.9, 5);
createWallShelf(-8, 6.2, -18.9, 5);
createWallShelf(0, 4.2, -18.9, 5);
createWallShelf(0, 6.2, -18.9, 5);
// ============================================================
// CHEMICAL LIBRARY - 45 CHEMICALS
// ============================================================

const chemicalCategories = [
    {
        name: 'ACIDS',
        color: 0xe57373,
        chemicals: [
            { name: 'Hydrochloric Acid', formula: 'HCl' },
            { name: 'Sulfuric Acid', formula: 'H2SO4' },
            { name: 'Nitric Acid', formula: 'HNO3' },
            { name: 'Acetic Acid', formula: 'CH3COOH' },
            { name: 'Citric Acid', formula: 'C6H8O7' },
            { name: 'Phosphoric Acid', formula: 'H3PO4' },
            { name: 'Oxalic Acid', formula: 'H2C2O4' },
            { name: 'Boric Acid', formula: 'H3BO3' }
        ]
    },
    {
        name: 'BASES',
        color: 0x64b5f6,
        chemicals: [
            { name: 'Sodium Hydroxide', formula: 'NaOH' },
            { name: 'Potassium Hydroxide', formula: 'KOH' },
            { name: 'Calcium Hydroxide', formula: 'Ca(OH)2' },
            { name: 'Ammonia Solution', formula: 'NH3(aq)' }
        ]
    },
    {
        name: 'SALTS',
        color: 0x81c784,
        chemicals: [
            { name: 'Sodium Chloride', formula: 'NaCl' },
            { name: 'Potassium Chloride', formula: 'KCl' },
            { name: 'Copper Sulfate Pentahydrate', formula: 'CuSO4.5H2O' },
            { name: 'Ferrous Sulfate Heptahydrate', formula: 'FeSO4.7H2O' },
            { name: 'Magnesium Sulfate Heptahydrate', formula: 'MgSO4.7H2O' },
            { name: 'Sodium Carbonate', formula: 'Na2CO3' },
            { name: 'Sodium Bicarbonate', formula: 'NaHCO3' },
            { name: 'Calcium Carbonate', formula: 'CaCO3' },
            { name: 'Potassium Permanganate', formula: 'KMnO4' },
            { name: 'Potassium Nitrate', formula: 'KNO3' },
            { name: 'Ammonium Chloride', formula: 'NH4Cl' },
            { name: 'Potash Alum', formula: 'KAl(SO4)2.12H2O' },
            { name: 'Sodium Thiosulfate Pentahydrate', formula: 'Na2S2O3.5H2O' },
            { name: 'Sodium Acetate', formula: 'CH3COONa' }
        ]
    },
    {
        name: 'INDICATORS',
        color: 0xba68c8,
        chemicals: [
            { name: 'Methylene Blue', formula: 'C16H18ClN3S' },
            { name: 'Phenolphthalein', formula: 'C20H14O4' },
            { name: 'Methyl Orange', formula: 'C14H14N3NaO3S' },
            { name: 'Bromothymol Blue', formula: 'C27H28Br2O5S' },
            { name: 'Litmus', formula: 'Mixture' },
            { name: 'Universal Indicator', formula: 'Mixture' },
            { name: 'Turmeric Indicator', formula: 'C21H20O6' },
            { name: 'Red Cabbage Indicator', formula: 'Anthocyanin mixture' }
        ]
    },
    {
        name: 'ORGANIC COMPOUNDS',
        color: 0xffb74d,
        chemicals: [
            { name: 'Glucose', formula: 'C6H12O6' },
            { name: 'Sucrose', formula: 'C12H22O11' },
            { name: 'Starch', formula: '(C6H10O5)n' },
            { name: 'Urea', formula: 'CO(NH2)2' },
            { name: 'Glycerol', formula: 'C3H8O3' },
            { name: 'Hydrogen Peroxide', formula: 'H2O2' }
        ]
    },
    {
        name: 'ANALYTICAL REAGENTS',
        color: 0x4db6ac,
        chemicals: [
            { name: 'Silver Nitrate', formula: 'AgNO3' },
            { name: 'Iodine Solution', formula: 'I2 + KI' },
            { name: 'Sodium Phosphate', formula: 'Na3PO4' },
            { name: 'Phosphate Buffer', formula: 'Mixture' },
            { name: 'Acetate Buffer', formula: 'Mixture' }
        ]
    }
];

// ============================================================
// CUPBOARD STRUCTURE
// ============================================================

const cupboardX = 7.6;
const cupboardZ = -10.85;

const cupboardMaterial = new THREE.MeshStandardMaterial({
    color: 0x80664f,
    roughness: 0.7
});

const cupboardBackMaterial = new THREE.MeshStandardMaterial({
    color: 0x9c826b,
    roughness: 0.8
});

const bottleMaterials = [
    new THREE.MeshStandardMaterial({
        color: 0x9cdbf2,
        roughness: 0.25
    }),
    new THREE.MeshStandardMaterial({
        color: 0xa5d6a7,
        roughness: 0.25
    }),
    new THREE.MeshStandardMaterial({
        color: 0xf5d58b,
        roughness: 0.25
    }),
    new THREE.MeshStandardMaterial({
        color: 0xd1b0e8,
        roughness: 0.25
    }),
    new THREE.MeshStandardMaterial({
        color: 0xf0b7a8,
        roughness: 0.25
    }),
    new THREE.MeshStandardMaterial({
        color: 0x9dd6ce,
        roughness: 0.25
    })
];

function createCupboard() {
    // Back panel
    addBox(
        8.2,
        7.4,
        0.3,
        cupboardX,
        3.85,
        cupboardZ - 0.45,
        cupboardBackMaterial
    );

    // Side panels
    addBox(
        0.25,
        7.4,
        1.2,
        cupboardX - 4.1,
        3.85,
        cupboardZ,
        cupboardMaterial
    );

    addBox(
        0.25,
        7.4,
        1.2,
        cupboardX + 4.1,
        3.85,
        cupboardZ,
        cupboardMaterial
    );

    // Top and bottom
    addBox(
        8.4,
        0.25,
        1.2,
        cupboardX,
        7.55,
        cupboardZ,
        cupboardMaterial
    );

    addBox(
        8.4,
        0.25,
        1.2,
        cupboardX,
        0.15,
        cupboardZ,
        cupboardMaterial
    );

    // Six shelves
    for (let i = 1; i <= 6; i++) {
        addBox(
            8.1,
            0.16,
            1.15,
            cupboardX,
            i * 1.05,
            cupboardZ,
            cupboardMaterial
        );
    }
}

createCupboard();

// ============================================================
// CUPBOARD CATEGORY LABELS
// ============================================================

function createTextSprite(text, options = {}) {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 256;

    const context = canvas.getContext('2d');

    context.fillStyle = options.background || '#263746';
    context.fillRect(0, 0, canvas.width, canvas.height);

    context.font = options.font || 'bold 76px Arial';
    context.fillStyle = options.color || '#ffffff';
    context.textAlign = 'center';
    context.textBaseline = 'middle';

    context.fillText(text, canvas.width / 2, canvas.height / 2);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;

    const material = new THREE.SpriteMaterial({
        map: texture,
        transparent: true
    });

    const sprite = new THREE.Sprite(material);
    sprite.scale.set(
        options.width || 2.6,
        options.height || 0.55,
        1
    );

    return sprite;
}

function createCupboardLabel(text, y, color) {
    const label = createTextSprite(text, {
        background: '#263746',
        color: '#ffffff',
        font: 'bold 76px Arial',
        width: 3.3,
        height: 0.48
    });

    label.position.set(
        cupboardX - 2.25,
        y,
        cupboardZ + 0.62
    );

    scene.add(label);
}

// ============================================================
// CHEMICAL BOTTLE LABELS
// ============================================================

function createChemicalBottleLabel(chemical) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;

    const context = canvas.getContext('2d');

    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, 512, 256);

    context.strokeStyle = '#263746';
    context.lineWidth = 10;
    context.strokeRect(5, 5, 502, 246);

    context.fillStyle = '#182a36';
    context.textAlign = 'center';
    context.textBaseline = 'middle';

    const name = chemical.name;
    const words = name.split(' ');
    let firstLine = '';
    let secondLine = '';

    words.forEach(word => {
        if ((firstLine + ' ' + word).trim().length <= 19) {
            firstLine = (firstLine + ' ' + word).trim();
        } else {
            secondLine = (secondLine + ' ' + word).trim();
        }
    });

    context.font = 'bold 35px Arial';
    context.fillText(firstLine, 256, secondLine ? 75 : 95);

    if (secondLine) {
        context.font = 'bold 30px Arial';
        context.fillText(secondLine, 256, 115);
    }

    context.font = '26px Arial';
    context.fillText(chemical.formula, 256, 190);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;

    const material = new THREE.SpriteMaterial({
        map: texture,
        transparent: false
    });

    const sprite = new THREE.Sprite(material);
    sprite.scale.set(0.72, 0.36, 1);
    sprite.position.set(0, 0.28, 0.23);

    return sprite;
}
// ============================================================
// CHEMICAL BOTTLES
// ============================================================

const chemicalBottleGroups = [];

function createChemicalBottle(chemical, categoryIndex, chemicalIndex, total) {
    const group = new THREE.Group();

    const bodyGeometry = new THREE.CylinderGeometry(
        0.19,
        0.19,
        0.62,
        24
    );

    const bodyMaterial = bottleMaterials[categoryIndex];

    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 0.36;
    body.castShadow = true;
    body.receiveShadow = true;

    group.add(body);

    // Bottle neck
    const neckGeometry = new THREE.CylinderGeometry(
        0.09,
        0.13,
        0.16,
        20
    );

    const neck = new THREE.Mesh(neckGeometry, bodyMaterial);
    neck.position.y = 0.75;
    group.add(neck);

    // Bottle cap
    const capGeometry = new THREE.CylinderGeometry(
        0.105,
        0.105,
        0.13,
        20
    );

    const capMaterial = new THREE.MeshStandardMaterial({
        color: 0x343b42,
        roughness: 0.45
    });

    const cap = new THREE.Mesh(capGeometry, capMaterial);
    cap.position.y = 0.89;
    group.add(cap);

    // Name and formula label
    const label = createChemicalBottleLabel(chemical);
    group.add(label);

    // Position bottles across their shelf
    const spacing = 7.2 / Math.max(total, 1);
    const startX = cupboardX - ((total - 1) * spacing) / 2;

    const shelfY = 1.05 + categoryIndex * 1.05;

    group.position.set(
        startX + chemicalIndex * spacing,
        shelfY,
        cupboardZ + 0.12
    );

    group.userData.chemical = {
        name: chemical.name,
        formula: chemical.formula,
        category: chemicalCategories[categoryIndex].name
    };

    // Make every bottle part selectable
    group.traverse(child => {
        child.userData.chemical = group.userData.chemical;
    });

    scene.add(group);
    chemicalBottleGroups.push(group);
}

function createChemicalLibrary() {
    chemicalCategories.forEach((category, categoryIndex) => {
        const shelfY = 1.05 + categoryIndex * 1.05;

        createCupboardLabel(
            category.name,
            shelfY + 0.35,
            category.color
        );

        category.chemicals.forEach((chemical, chemicalIndex) => {
            createChemicalBottle(
                chemical,
                categoryIndex,
                chemicalIndex,
                category.chemicals.length
            );
        });
    });
}

createChemicalLibrary();

// ============================================================
// DECORATIVE LABORATORY BOTTLES
// ============================================================

function createDecorativeBottle(x, y, z, color) {
    const material = new THREE.MeshStandardMaterial({
        color,
        transparent: true,
        opacity: 0.82,
        roughness: 0.2
    });

    const bottle = new THREE.Group();

    const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.22, 0.75, 20),
        material
    );

    body.position.y = 0.38;
    bottle.add(body);

    const neck = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.13, 0.2, 16),
        material
    );

    neck.position.y = 0.85;
    bottle.add(neck);

    const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 0.1, 0.12, 16),
        metalMaterial
    );

    cap.position.y = 1.0;
    bottle.add(cap);

    bottle.position.set(x, y, z);
    scene.add(bottle);
}

createDecorativeBottle(-9.5, 2.35, 2, 0x4a90c2);
createDecorativeBottle(-8.5, 2.35, 2, 0x70b98a);
createDecorativeBottle(-7.5, 2.35, 2, 0xd49b58);

createDecorativeBottle(5.5, 2.35, 2, 0x8c78c7);
createDecorativeBottle(6.5, 2.35, 2, 0x5aafbd);
createDecorativeBottle(7.5, 2.35, 2, 0xc87b7b);

// ============================================================
// CHEMICAL BOTTLE SELECTION
// ============================================================

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

function selectBottle(event) {
    const rect = renderer.domElement.getBoundingClientRect();

    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);

    const intersections = raycaster.intersectObjects(
        chemicalBottleGroups,
        true
    );

    if (intersections.length === 0) {
        return;
    }

    let selectedObject = intersections[0].object;
    let chemical = null;

    while (selectedObject) {
        if (selectedObject.userData.chemical) {
            chemical = selectedObject.userData.chemical;
            break;
        }

        selectedObject = selectedObject.parent;
    }

    if (!chemical) {
        return;
    }

    if (typeof window.selectChemicalFromCupboard === 'function') {
        window.selectChemicalFromCupboard(chemical);
    } else {
        alert(
            chemical.name +
            '\nFormula: ' + chemical.formula +
            '\nCategory: ' + chemical.category
        );
    }
}

renderer.domElement.addEventListener('pointerdown', selectBottle);

// ============================================================
// EQUIPMENT STORAGE
// ============================================================

const placedEquipment = new Map();
let equipmentCounter = 0;

const equipmentPositions = [
    [-7, 2.42, 2],
    [-5, 2.42, 2],
    [-3, 2.42, 2],
    [-1, 2.42, -3],
    [1, 2.42, -3],
    [3, 2.42, -3],
    [5, 2.42, 2],
    [7, 2.42, 2]
];

// ============================================================
// LIQUID MATERIALS
// ============================================================

function getLiquidColor(solution) {
    if (!solution) {
        return 0x9edcf2;
    }

    const name = String(solution).toLowerCase();

    if (name.includes('methylene blue')) {
        return 0x0756d8;
    }

    if (name.includes('distilled water')) {
        return 0xc8efff;
    }

    if (name.includes('copper sulfate')) {
        return 0x2877d7;
    }

    if (name.includes('potassium permanganate')) {
        return 0x8124a8;
    }

    if (name.includes('iodine')) {
        return 0x8b5b20;
    }

    if (name.includes('phenolphthalein')) {
        return 0xf4a4d4;
    }

    if (name.includes('methyl orange')) {
        return 0xf18b27;
    }

    return 0x9edcf2;
}

// ============================================================
// CREATE LIQUID INSIDE EQUIPMENT
// ============================================================

function createLiquidMesh(equipment, solution) {
    const color = getLiquidColor(solution);

    const liquidMaterial = new THREE.MeshPhysicalMaterial({
        color,
        transparent: true,
        opacity: 0.78,
        roughness: 0.2,
        side: THREE.DoubleSide
    });

    let liquidGeometry;

    if (equipment.userData.equipmentType === 'Beaker') {
        liquidGeometry = new THREE.CylinderGeometry(
            0.37,
            0.37,
            0.38,
            32
        );
    } else if (equipment.userData.equipmentType === 'Test Tube') {
        liquidGeometry = new THREE.CylinderGeometry(
            0.105,
            0.105,
            0.55,
            24
        );
    } else {
        liquidGeometry = new THREE.SphereGeometry(
            0.46,
            32,
            24,
            0,
            Math.PI * 2,
            0,
            Math.PI * 0.65
        );
    }

    const liquid = new THREE.Mesh(
        liquidGeometry,
        liquidMaterial
    );

    liquid.userData.isLiquid = true;
    liquid.userData.solution = solution;

    if (equipment.userData.equipmentType === 'Beaker') {
        liquid.position.y = 0.28;
    } else if (equipment.userData.equipmentType === 'Test Tube') {
        liquid.position.y = 0.38;
    } else {
        liquid.position.y = 0.05;
    }

    equipment.add(liquid);
    equipment.userData.liquid = liquid;

    return liquid;
}
// ============================================================
// BEAKER
// ============================================================

function createBeaker() {
    const group = new THREE.Group();

    const wallGeometry = new THREE.CylinderGeometry(
        0.42,
        0.42,
        1.15,
        32,
        1,
        true
    );

    const walls = new THREE.Mesh(wallGeometry, equipmentGlass);
    walls.position.y = 0.62;
    group.add(walls);

    const bottom = new THREE.Mesh(
        new THREE.CylinderGeometry(
            0.42,
            0.42,
            0.06,
            32
        ),
        equipmentGlass
    );

    bottom.position.y = 0.045;
    group.add(bottom);

    const rim = new THREE.Mesh(
        new THREE.TorusGeometry(0.42, 0.035, 12, 32),
        equipmentGlass
    );

    rim.rotation.x = Math.PI / 2;
    rim.position.y = 1.2;
    group.add(rim);

    return group;
}

// ============================================================
// TEST TUBE
// ============================================================

function createTestTube() {
    const group = new THREE.Group();

    const tubeBody = new THREE.Mesh(
        new THREE.CylinderGeometry(
            0.14,
            0.14,
            1.15,
            24,
            1,
            true
        ),
        equipmentGlass
    );

    tubeBody.position.y = 0.65;
    group.add(tubeBody);

    const roundedBottom = new THREE.Mesh(
        new THREE.SphereGeometry(
            0.14,
            24,
            16
        ),
        equipmentGlass
    );

    roundedBottom.scale.y = 0.7;
    roundedBottom.position.y = 0.08;
    group.add(roundedBottom);

    const rim = new THREE.Mesh(
        new THREE.TorusGeometry(0.14, 0.018, 10, 24),
        equipmentGlass
    );

    rim.rotation.x = Math.PI / 2;
    rim.position.y = 1.23;
    group.add(rim);

    return group;
}

// ============================================================
// CONICAL FLASK
// ============================================================

function createFlask() {
    const group = new THREE.Group();

    const flaskBody = new THREE.Mesh(
        new THREE.SphereGeometry(
            0.55,
            32,
            24,
            0,
            Math.PI * 2,
            0,
            Math.PI
        ),
        equipmentGlass
    );

    flaskBody.scale.set(1, 0.88, 1);
    flaskBody.position.y = 0.53;
    group.add(flaskBody);

    const neck = new THREE.Mesh(
        new THREE.CylinderGeometry(
            0.14,
            0.17,
            0.55,
            24,
            1,
            true
        ),
        equipmentGlass
    );

    neck.position.y = 1.2;
    group.add(neck);

    const rim = new THREE.Mesh(
        new THREE.TorusGeometry(0.15, 0.025, 12, 24),
        equipmentGlass
    );

    rim.rotation.x = Math.PI / 2;
    rim.position.y = 1.49;
    group.add(rim);

    return group;
}

// ============================================================
// EQUIPMENT CREATION
// ============================================================

function createEquipmentObject(name) {
    const equipmentName = String(name || '').toLowerCase();

    if (equipmentName.includes('beaker')) {
        return createBeaker();
    }

    if (
        equipmentName.includes('test tube') ||
        equipmentName.includes('testtube')
    ) {
        return createTestTube();
    }

    if (
        equipmentName.includes('flask') ||
        equipmentName.includes('conical')
    ) {
        return createFlask();
    }

    console.warn('Unknown equipment:', name);
    return null;
}

// ============================================================
// ADD EQUIPMENT TO LAB TABLE
// ============================================================

function add3DEquipment(name, solution = null) {
    const equipment = createEquipmentObject(name);

    if (!equipment) {
        return null;
    }

    equipmentCounter++;

    const id = 'equipment-' + equipmentCounter;

    const positionIndex =
        (placedEquipment.size) % equipmentPositions.length;

    const position = equipmentPositions[positionIndex];

    equipment.position.set(
        position[0],
        position[1],
        position[2]
    );

    equipment.userData.equipmentId = id;
    equipment.userData.equipmentType = name;
    equipment.userData.solution = null;

    scene.add(equipment);
    placedEquipment.set(id, equipment);

    if (solution) {
        update3DEquipmentSolution(id, solution);
    }

    return id;
}

// ============================================================
// UPDATE EQUIPMENT SOLUTION
// ============================================================

function update3DEquipmentSolution(id, solution) {
    const equipment = placedEquipment.get(id);

    if (!equipment) {
        console.warn('Equipment not found:', id);
        return false;
    }

    // Remove previous liquid without disposing shared equipment glass
    const oldLiquid = equipment.userData.liquid;

    if (oldLiquid) {
        equipment.remove(oldLiquid);

        if (oldLiquid.geometry) {
            oldLiquid.geometry.dispose();
        }

        if (oldLiquid.material) {
            oldLiquid.material.dispose();
        }

        equipment.userData.liquid = null;
    }

    equipment.userData.solution = solution || null;

    if (solution) {
        createLiquidMesh(equipment, solution);
    }

    return true;
}

// ============================================================
// REMOVE EQUIPMENT
// ============================================================

function remove3DEquipment(id) {
    const equipment = placedEquipment.get(id);

    if (!equipment) {
        console.warn('Cannot remove equipment:', id);
        return false;
    }

    equipment.traverse(child => {
        if (child.geometry) {
            child.geometry.dispose();
        }

        // Only dispose the unique liquid material.
        // equipmentGlass is shared by all equipment and must remain.
        if (child.userData.isLiquid && child.material) {
            child.material.dispose();
        }
    });

    scene.remove(equipment);
    placedEquipment.delete(id);

    return true;
}

// ============================================================
// CLEAR ALL EQUIPMENT
// ============================================================

function clearAllEquipment() {
    const ids = Array.from(placedEquipment.keys());

    ids.forEach(id => {
        remove3DEquipment(id);
    });
}

// ============================================================
// PUBLIC FUNCTIONS FOR script.js
// ============================================================

window.add3DEquipment = add3DEquipment;
window.update3DEquipmentSolution = update3DEquipmentSolution;
window.remove3DEquipment = remove3DEquipment;
window.clearAll3DEquipment = clearAllEquipment;

// ============================================================
// WINDOW RESIZE
// ============================================================

function handleResize() {
    const width = container.clientWidth;
    const height = container.clientHeight;

    if (width === 0 || height === 0) {
        return;
    }

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
}

window.addEventListener('resize', handleResize);

if (typeof ResizeObserver !== 'undefined') {
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
}

// ============================================================
// ANIMATION LOOP
// ============================================================

function animate() {
    requestAnimationFrame(animate);

    renderer.render(scene, camera);
}

animate();

// ============================================================
// INITIALIZATION MESSAGE
// ============================================================

console.log('Virtual Chemistry Lab loaded successfully.');
console.log('Chemical categories:', chemicalCategories.length);

const totalChemicals = chemicalCategories.reduce(
    (total, category) => total + category.chemicals.length,
    0
);

console.log('Total chemicals in cupboard:', totalChemicals);
console.log('Equipment system ready.');
