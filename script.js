let selectedSolution = null;

function addEquipment(name) {
    const labArea = document.getElementById("lab-area");

    const equipment = document.createElement("div");
    equipment.className = "lab-equipment";

    const id = "equipment-" + Date.now();

    let drawing = "";

    if (name === "Beaker") {
        drawing = `
            <svg viewBox="0 0 120 150" width="110">
                <path d="M30 20 L30 125 Q60 140 90 125 L90 20"
                    fill="none" stroke="#315b70" stroke-width="4"/>
                <path d="M30 85 L90 85 L90 125 Q60 140 30 125 Z"
                    fill="#bde0fe" opacity="0.7"/>
                <path d="M25 20 L95 20" stroke="#315b70" stroke-width="4"/>
            </svg>`;
    }

    else if (name === "Test Tube") {
        drawing = `
            <svg viewBox="0 0 100 150" width="75">
                <path d="M35 15 L65 15 L65 110
                    Q50 140 35 110 Z"
                    fill="#d9f0fa" stroke="#315b70" stroke-width="4"/>
            </svg>`;
    }

    else if (name === "Flask") {
        drawing = `
            <svg viewBox="0 0 120 150" width="110">
                <path d="M45 15 L75 15 L75 65
                    L105 120 Q110 140 90 140
                    L30 140 Q10 140 15 120
                    L45 65 Z"
                    fill="#d9f0fa" stroke="#315b70" stroke-width="4"/>
            </svg>`;
    }

    equipment.innerHTML = `
        ${drawing}
        <p>${name}</p>
        <button onclick="removeEquipment('${id}')">Remove</button>
    `;

    equipment.id = id;
    labArea.appendChild(equipment);

    if (selectedSolution) {
        equipment.dataset.solution = selectedSolution;
    }
}

function selectSolution(solution) {
    selectedSolution = solution;

    alert(solution + " selected. Now click an equipment item to add it.");
}

function removeEquipment(id) {
    const equipment = document.getElementById(id);

    if (equipment) {
        equipment.remove();
    }
}
