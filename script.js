let selectedSolution = null;
let selectedChemical = null;

// ======================================
// CHEMICAL INFORMATION DATABASE
// ======================================

// Detailed profiles will be expanded for all 45 entries.
// Values here distinguish the pure compound from its solution.

const chemicalProfiles = {

    "Methylene Blue": {
        commonName: "Methylene Blue",
        state: "Solid in its pure compound form",
        appearance: "Dark green to bronze crystalline solid. Its aqueous solution is blue.",
        physical: "A coloured organic dye. Its appearance depends on whether the pure compound or a prepared solution is being described.",
        properties: "A redox-active dye. Its colour and chemical behaviour can change under different chemical conditions.",
        solubility: "Soluble in water.",
        purpose: "Used as a biological stain and as a redox indicator in suitable educational demonstrations.",
        applications: "Used in microscopy, laboratory staining and selected analytical applications.",
        experiments: "Dye behaviour and suitable indicator demonstrations.",
        safety: "Use only as a supervised educational simulation. Avoid contact or ingestion in real laboratory settings. Follow the relevant safety data sheet."
    },

    "Distilled Water": {
        commonName: "Purified water",
        state: "Liquid",
        appearance: "Clear, colourless liquid.",
        physical: "At standard atmospheric pressure, pure water freezes near 0°C and boils near 100°C.",
        properties: "A polar molecular substance. Pure water is approximately neutral at 25°C.",
        solubility: "Miscible with many polar liquids and dissolves many ionic and polar substances.",
        purpose: "Used as a solvent, dilution medium and reference liquid in educational experiments.",
        applications: "Used in laboratories, cleaning processes and scientific testing.",
        experiments: "Dissolving substances and comparing solutions.",
        safety: "Generally low hazard as pure water. Laboratory contamination and equipment cleanliness still matter."
    }

};

// ======================================
// DISPLAY CHEMICAL INFORMATION
// ======================================

function setChemicalText(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value || "Information not yet added.";
    }
}

function selectChemicalFromCupboard(chemical) {

    selectedChemical = chemical;

    const details = document.getElementById("chemical-details");
    const hint = document.querySelector(".information-hint");

    if (!details) {
        console.error("Chemical information panel not found.");
        return;
    }

    const profile = chemicalProfiles[chemical.name];

    setChemicalText("chemical-name", chemical.name);
    setChemicalText("chemical-formula", chemical.formula);
    setChemicalText("chemical-category", chemical.category);

    setChemicalText(
        "chemical-common-name",
        profile?.commonName || "Detailed profile being prepared."
    );

    setChemicalText(
        "chemical-state",
        profile?.state || "Pending verification."
    );

    setChemicalText(
        "chemical-appearance",
        profile?.appearance || "Pending verification."
    );

    setChemicalText(
        "chemical-physical",
        profile?.physical || "Pending verification."
    );

    setChemicalText(
        "chemical-properties",
        profile?.properties || "Pending verification."
    );

    setChemicalText(
        "chemical-solubility",
        profile?.solubility || "Pending verification."
    );

    setChemicalText(
        "chemical-purpose",
        profile?.purpose || "Pending verification."
    );

    setChemicalText(
        "chemical-applications",
        profile?.applications || "Pending verification."
    );

    setChemicalText(
        "chemical-experiments",
        profile?.experiments || "Pending verification."
    );

    setChemicalText(
        "chemical-safety",
        profile?.safety || "Safety profile pending verification."
    );

    details.hidden = false;

    if (hint) {
        hint.style.display = "none";
    }

    const selectedName = document.getElementById(
        "selected-chemical-name"
    );

    if (selectedName) {
        selectedName.textContent = chemical.name;
    }
}

// Make this function available to three-lab.js
window.selectChemicalFromCupboard = selectChemicalFromCupboard;

// ======================================
// SELECT CHEMICAL FOR EXPERIMENT
// ======================================

function useSelectedChemical() {

    if (!selectedChemical) {
        alert("Please select a chemical bottle first.");
        return;
    }

    selectedSolution = selectedChemical.name;

    alert(
        selectedChemical.name +
        " selected for the experiment workspace. " +
        "Now choose a Beaker, Test Tube or Flask."
    );
}

window.useSelectedChemical = useSelectedChemical;

// ======================================
// ADD EQUIPMENT TO THE 3D LABORATORY
// ======================================

function addEquipment(name) {

    if (typeof window.add3DEquipment === "function") {

        const equipmentId = window.add3DEquipment(
            name,
            selectedSolution
        );

        if (equipmentId) {
            addRemoveButton(equipmentId, name);
        } else {
            alert("Unable to add equipment. Please try again.");
        }

    } else {
        alert("3D laboratory is loading. Please try again.");
    }
}

// ======================================
// CREATE EQUIPMENT CONTROLS
// ======================================

function addRemoveButton(id, name) {

    const labArea = document.getElementById("lab-area");

    const item = document.createElement("div");
    item.className = "lab-equipment";
    item.id = "item-" + id;

    const nameText = document.createElement("p");
    nameText.textContent = name;

    const solutionText = document.createElement("p");
    solutionText.textContent = selectedSolution
        ? "Selected: " + selectedSolution
        : "No solution selected";

    const addButton = document.createElement("button");
    addButton.textContent = "Add selected solution";

    addButton.onclick = function () {

        if (!selectedSolution) {
            alert("Please select a chemical first.");
            return;
        }

        window.update3DEquipmentSolution(id, selectedSolution);

        solutionText.textContent = "Selected: " + selectedSolution;
    };

    const emptyButton = document.createElement("button");
    emptyButton.textContent = "Empty solution";

    emptyButton.onclick = function () {

        window.update3DEquipmentSolution(id, null);

        solutionText.textContent = "No solution selected";
    };

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove equipment";

    removeButton.onclick = function () {
        removeEquipment(id);
    };

    item.appendChild(nameText);
    item.appendChild(solutionText);
    item.appendChild(addButton);
    item.appendChild(emptyButton);
    item.appendChild(removeButton);

    labArea.appendChild(item);
}

// ======================================
// SELECT A SOLUTION
// ======================================

function selectSolution(solution) {

    selectedSolution = solution;

    alert(solution + " selected. Now choose your equipment.");
}

// ======================================
// REMOVE EQUIPMENT
// ======================================

function removeEquipment(id) {

    if (typeof window.remove3DEquipment === "function") {

        window.remove3DEquipment(id);

        const item = document.getElementById("item-" + id);

        if (item) {
            item.remove();
        }
    }
}
