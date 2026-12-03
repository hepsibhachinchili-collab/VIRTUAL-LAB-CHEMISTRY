let selectedSolution = null;

// Add equipment to the 3D laboratory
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

// Create a remove button for each equipment item
function addRemoveButton(id, name) {

    const labArea = document.getElementById("lab-area");

    const item = document.createElement("div");
    item.className = "lab-equipment";
    item.id = "item-" + id;

    const nameText = document.createElement("p");
    nameText.textContent = name;

    const addButton = document.createElement("button");
    addButton.textContent = "Add selected solution";

    addButton.onclick = function () {

        if (!selectedSolution) {
            alert("Please select a solution first.");
            return;
        }

        window.update3DEquipmentSolution(id, selectedSolution);
    };

    const emptyButton = document.createElement("button");
    emptyButton.textContent = "Empty solution";

    emptyButton.onclick = function () {
        window.update3DEquipmentSolution(id, null);
    };

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove equipment";

    removeButton.onclick = function () {
        removeEquipment(id);
    };

    item.appendChild(nameText);
    item.appendChild(addButton);
    item.appendChild(emptyButton);
    item.appendChild(removeButton);

    labArea.appendChild(item);
}

// Select a chemical solution
function selectSolution(solution) {
    selectedSolution = solution;
    alert(solution + " selected. Now choose your equipment.");
}

// Remove equipment from the 3D laboratory
function removeEquipment(id) {

    if (typeof window.remove3DEquipment === "function") {

        window.remove3DEquipment(id);

        const item = document.getElementById("item-" + id);

        if (item) {
            item.remove();
        }
    }
}
