// ==========================================
// OPENHOSPITAL - ADVANCED SPACE CALCULATOR
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const department = document.getElementById("department");
    const quantity = document.getElementById("quantity");
    const unitArea = document.getElementById("unitArea");

    const calculateBtn = document.getElementById("calculate");
    const resultTable = document.getElementById("resultTable");

    const grandTotal = document.getElementById("grandTotal");
    const totalArea = document.getElementById("totalArea");

    const circulationRate = document.getElementById("circulationRate");
    const serviceRate = document.getElementById("serviceRate");

    const netArea = document.getElementById("netArea");
    const circulationArea = document.getElementById("circulationArea");
    const serviceArea = document.getElementById("serviceArea");
    const grossArea = document.getElementById("grossArea");

    const bedsDisplay = document.getElementById("beds");

    let calculations = [];

    // Load hospital information
    const savedProject = localStorage.getItem("openHospitalProject");

    if (savedProject) {
        const project = JSON.parse(savedProject);

        bedsDisplay.textContent =
            Number(project.beds).toLocaleString("en-IN");
    }

    // Format area values
    function formatArea(value) {
        return value.toLocaleString("en-IN", {
            maximumFractionDigits: 2
        });
    }

    // Calculate departmental area
    calculateBtn.addEventListener("click", function () {

        const units = Number(quantity.value);
        const area = Number(unitArea.value);

        if (
            !Number.isFinite(units) ||
            !Number.isFinite(area) ||
            units <= 0 ||
            area <= 0
        ) {
            alert("Please enter valid positive values.");
            return;
        }

        const total = units * area;

        calculations.push({

            name: department.options[department.selectedIndex].text,

            quantity: units,

            unitArea: area,

            totalArea: total

        });

        updateSchedule();

    });

    // Update departmental schedule
    function updateSchedule() {

        resultTable.innerHTML = "";

        let netTotal = 0;

        calculations.forEach(function (item) {

            netTotal += item.totalArea;

            const row = document.createElement("tr");

            const values = [
                item.name,
                item.quantity,
                formatArea(item.unitArea),
                formatArea(item.totalArea)
            ];

            values.forEach(function (value) {

                const cell = document.createElement("td");

                cell.textContent = value;

                row.appendChild(cell);

            });

            resultTable.appendChild(row);

        });

        grandTotal.textContent =
            "Total: " + formatArea(netTotal) + " m²";

        totalArea.textContent = formatArea(netTotal);

        updateAreaSummary(netTotal);

    }

    // Calculate net-to-gross area
    function updateAreaSummary(netTotal) {

        const circulation = Number(circulationRate.value);
        const service = Number(serviceRate.value);

        if (
            !Number.isFinite(circulation) ||
            !Number.isFinite(service) ||
            circulation < 0 ||
            service < 0
        ) {
            return;
        }

        const circulationTotal =
            netTotal * circulation / 100;

        const serviceTotal =
            netTotal * service / 100;

        const grossTotal =
            netTotal + circulationTotal + serviceTotal;

        netArea.textContent =
            formatArea(netTotal) + " m²";

        circulationArea.textContent =
            formatArea(circulationTotal) + " m²";

        serviceArea.textContent =
            formatArea(serviceTotal) + " m²";

        grossArea.textContent =
            formatArea(grossTotal) + " m²";

    }

    // Recalculate when percentages change
    circulationRate.addEventListener("input", function () {

        const netTotal = calculations.reduce(
            (sum, item) => sum + item.totalArea, 0
        );

        updateAreaSummary(netTotal);

    });

    serviceRate.addEventListener("input", function () {

        const netTotal = calculations.reduce(
            (sum, item) => sum + item.totalArea, 0
        );

        updateAreaSummary(netTotal);

    });

});