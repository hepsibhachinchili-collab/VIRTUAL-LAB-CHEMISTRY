function addEquipment(name) {
    const workspace = document.querySelector(".workspace");

    const equipment = document.createElement("div");

    equipment.className = "lab-equipment";
    equipment.textContent = name;

    equipment.style.padding = "15px";
    equipment.style.margin = "10px";
    equipment.style.backgroundColor = "#d8f3dc";
    equipment.style.borderRadius = "10px";
    equipment.style.display = "inline-block";

    workspace.appendChild(equipment);
}
