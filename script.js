const newProjectButton = document.getElementById("newProject");

newProjectButton.addEventListener("click", function () {
    const beds = prompt("Enter proposed hospital bed capacity:");

    if (beds === null) return;

    const capacity = Number(beds);

    if (!Number.isInteger(capacity) || capacity <= 0) {
        alert("Please enter a valid positive whole number.");
        return;
    }

    document.getElementById("bedCount").textContent = capacity;
    alert("Hospital project created successfully!");
});

document.querySelectorAll("[data-module]").forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        const moduleName = this.dataset.module;

        alert(moduleName + " module is planned for development.");
    });
});