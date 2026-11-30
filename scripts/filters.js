import { displayControllers } from './controllers.js';

const filterCategories = {
    joystick: "Joystick Type",
    connectivity: "Connectivity",
    compatibility: "Compatibility",
    audio: "Audio"
};

function populateFilters(controllers) {
    const filters = {
        joystick: document.querySelector("#joystick-filter"),
        connectivity: document.querySelector("#connectivity-filter"),
        compatibility: document.querySelector("#compatibility-filter"),
        audio: document.querySelector("#audio-filter")
    };

    for (const [key, dropdown] of Object.entries(filters)) {
        const category = filterCategories[key];
        const values = [...new Set(
            controllers.flatMap(controller =>
                controller.tags
                    .filter(tag => tag.category === category)
                    .map(tag => tag.value)
            )
        )];

        values.forEach(value => {
            const option = document.createElement("option");

            option.value = value;
            option.textContent = value;
            dropdown.appendChild(option);
        })
    }
}

function filterControllers(controllers) {
    const selectedFilters = {
        joystick: document.querySelector("#joystick-filter").value,
        connectivity: document.querySelector("#connectivity-filter").value,
        compatibility: document.querySelector("#compatibility-filter").value,
        audio: document.querySelector("#audio-filter").value
    };

    const filteredControllers = controllers.filter(controller => {

        return Object.entries(selectedFilters).every(([key, selectedValue]) => {
            if (selectedValue === "") {
                return true;
            }

            const category = filterCategories[key];

            return controller.tags.some(tag =>
                tag.category === category &&
                tag.value === selectedValue
            );
        });
    });

    const sortedControllers = sortControllers(filteredControllers);
    displayControllers(sortedControllers);
}

function sortControllers(controllers) {
    const sortValue = document.querySelector("#sort-by").value;

    const sortedControllers = [...controllers];

    if (sortValue === "ascending") {
        sortedControllers.sort((a, b) => a.price - b.price);
    }
    else if (sortValue === "descending") {
        sortedControllers.sort((a, b) => b.price - a.price);
    }

    return sortedControllers;
}

export function initializeFilters(controllers) {
    populateFilters(controllers);

    const filterElements = [
        "#joystick-filter",
        "#connectivity-filter",
        "#compatibility-filter",
        "#audio-filter"
    ];

    filterElements.forEach(selector => {
        document.querySelector(selector).addEventListener("change", () => {
            filterControllers(controllers);
        });
    });

    document.querySelector("#clear-filters").addEventListener("click", () => {
        filterElements.forEach(selector => {
            document.querySelector(selector).value = "";
        });
        displayControllers(controllers);
    });

    document.querySelector("#sort-by").addEventListener("change", () => {
        filterControllers(controllers);
    })
}