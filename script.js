let selectedSolution = null;

// Add equipment to the 3D laboratory
function addEquipment(name) {

    if (typeof window.add3DEquipment === "function") {

        const equipmentId = window.add3DEquipment(
            name,
            selectedSolution
        );

        if (!equipmentId) {
            alert("Unable to add equipment. Please try again.");
        }

    } else {
        alert("3D laboratory is loading. Please try again.");
    }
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
    }

}
