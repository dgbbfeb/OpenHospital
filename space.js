```javascript
// ==========================================
// OPENHOSPITAL - ADVANCED SPACE CALCULATOR
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // HTML ELEMENTS
    const department = document.getElementById("department");
    const quantity = document.getElementById("quantity");
    const unitArea = document.getElementById("unitArea");

    const calculateBtn = document.getElementById("calculate");
    const resultTable = document.getElementById("resultTable");
    const departmentSummary = document.getElementById("departmentSummary");

    const grandTotal = document.getElementById("grandTotal");
    const totalArea = document.getElementById("totalArea");

    const circulationRate = document.getElementById("circulationRate");
    const serviceRate = document.getElementById("serviceRate");

    const netArea = document.getElementById("netArea");
    const circulationArea = document.getElementById("circulationArea");
    const serviceArea = document.getElementById("serviceArea");
    const grossArea = document.getElementById("grossArea");

    const bedsDisplay = document.getElementById("beds");

    // Store calculations
    let calculations = [];

    // LOAD HOSPITAL INFORMATION
    const savedProject = localStorage.getItem("openHospitalProject");

    if (savedProject) {
        try {
            const project = JSON.parse(savedProject);

            if (bedsDisplay) {
                bedsDisplay.textContent =
                    Number(project.beds).toLocaleString("en-IN");
            }
        } catch (error) {
            console.error("Unable to load hospital information:", error);
        }
    }

    // FORMAT AREA VALUES
    function formatArea(value) {
        return value.toLocaleString("en-IN", {
            maximumFractionDigits: 2
        });
    }

    // CALCULATE DEPARTMENTAL AREA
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

    // UPDATE DEPARTMENTAL SCHEDULE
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

        // Update area calculations
        updateAreaSummary(netTotal);

        // Update department-wise summary
        updateDepartmentSummary();

    }

    // CALCULATE NET-TO-GROSS AREA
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

    // GENERATE DEPARTMENT-WISE AREA SUMMARY
    function updateDepartmentSummary() {

        const summary = {};

        calculations.forEach(function (item) {

            if (!summary[item.name]) {

                summary[item.name] = {
                    quantity: 0,
                    area: 0
                };

            }

            summary[item.name].quantity += item.quantity;

            summary[item.name].area += item.totalArea;

        });

        departmentSummary.innerHTML = "";

        Object.entries(summary).forEach(function ([name, data]) {

            const row = document.createElement("tr");

            const departmentCell = document.createElement("td");
            departmentCell.textContent = name;

            const quantityCell = document.createElement("td");
            quantityCell.textContent = data.quantity;

            const areaCell = document.createElement("td");
            areaCell.textContent = formatArea(data.area) + " m²";

            row.appendChild(departmentCell);
            row.appendChild(quantityCell);
            row.appendChild(areaCell);

            departmentSummary.appendChild(row);

        });

    }

    // RECALCULATE WHEN CIRCULATION PERCENTAGE CHANGES
    circulationRate.addEventListener("input", function () {

        const netTotal = calculations.reduce(
            (sum, item) => sum + item.totalArea, 0
        );

        updateAreaSummary(netTotal);

    });

    // RECALCULATE WHEN SERVICE PERCENTAGE CHANGES
    serviceRate.addEventListener("input", function () {

        const netTotal = calculations.reduce(
            (sum, item) => sum + item.totalArea, 0
        );

        updateAreaSummary(netTotal);

    });

});
```
