const addVerticalButton = document.getElementById("addSectionButton");
const lineup = document.getElementById("lineup");
const totalWidthDisplay = document.getElementById("totalWidth");

let verticalCount = 0;

const bucketTypes = [
    "Incomer",
    "LBS",
    "Bypass Contactor",
    "VFD Output Contactor",
    "VFD Feeder",
    "Motor Termination",
    "Output Pull",
    "Blank"
];

addVerticalButton.textContent = "+ Add Vertical";

addVerticalButton.addEventListener("click", addVertical);

function addVertical() {
    verticalCount += 1;

    const vertical = document.createElement("div");
    vertical.className = "mcc-vertical";

    vertical.innerHTML = `
        <h3>Vertical ${verticalCount}</h3>

        <label>
            Arrangement
            <select class="arrangement">
                <option value="full">One High</option>
                <option value="two-high">Two High</option>
            </select>
        </label>

        <label>
            Width
            <input class="vertical-width" type="number" value="21" min="1">
        </label>
        <label>
    Description
    <input class="vertical-description" type="text" placeholder="Main Incoming">
</label>

        <div class="bucket-controls">
            <label class="top-bucket-label">
                Vertical Type
                <select class="top-bucket">
                    ${buildBucketOptions()}
                </select>
            </label>

            <label class="bottom-bucket-control hidden">
                Bottom Bucket
                <select class="bottom-bucket">
                    ${buildBucketOptions("Blank")}
                </select>
            </label>
        </div>

        <div class="vertical-preview">
            <div class="preview-bucket top-preview">Incomer</div>
            <div class="preview-bucket bottom-preview hidden">Blank</div>
        </div>

        <button class="remove-vertical" type="button">Remove Vertical</button>
    `;

    lineup.appendChild(vertical);

    const arrangement = vertical.querySelector(".arrangement");
    const topBucket = vertical.querySelector(".top-bucket");
    const topBucketLabel = vertical.querySelector(".top-bucket-label");
    const bottomBucket = vertical.querySelector(".bottom-bucket");
    const bottomControl = vertical.querySelector(".bottom-bucket-control");
    const topPreview = vertical.querySelector(".top-preview");
    const bottomPreview = vertical.querySelector(".bottom-preview");
    const widthInput = vertical.querySelector(".vertical-width");
    const removeButton = vertical.querySelector(".remove-vertical");

    arrangement.addEventListener("change", function () {
        const isTwoHigh = arrangement.value === "two-high";

        topBucketLabel.childNodes[0].textContent = isTwoHigh
    ? "Top Bucket"
    : "Vertical Type";

        bottomControl.classList.toggle("hidden", !isTwoHigh);
        bottomPreview.classList.toggle("hidden", !isTwoHigh);
        topPreview.classList.toggle("full-height", !isTwoHigh);
    });

    topBucket.addEventListener("change", function () {
        topPreview.textContent = topBucket.value;
    });

    bottomBucket.addEventListener("change", function () {
        bottomPreview.textContent = bottomBucket.value;
    });

    widthInput.addEventListener("input", updateTotalWidth);

    removeButton.addEventListener("click", function () {
        vertical.remove();
        renumberVerticals();
        updateTotalWidth();
    });

    updateTotalWidth();
}

function buildBucketOptions(selectedValue = "Incomer") {
    return bucketTypes
        .map(function (type) {
            const selected = type === selectedValue ? "selected" : "";
            return `<option value="${type}" ${selected}>${type}</option>`;
        })
        .join("");
}

function updateTotalWidth() {
    const widthInputs = document.querySelectorAll(".vertical-width");

    let totalWidth = 0;

    widthInputs.forEach(function (input) {
        totalWidth += Number(input.value) || 0;
    });

    totalWidthDisplay.textContent = totalWidth;
}

function renumberVerticals() {
    const verticals = document.querySelectorAll(".mcc-vertical");

    verticalCount = verticals.length;

    verticals.forEach(function (vertical, index) {
        vertical.querySelector("h3").textContent = `Vertical ${index + 1}`;
    });
}