import { controllers, displayControllers } from './controllers.js';

const params = new URLSearchParams(window.location.search);
const controllerId = Number(params.get("id"));
const controller = controllers.find(controller => controller.id === controllerId);
const container = document.querySelector("#controller-details");

const controllerDisplay = document.querySelector("#controller-display");
const controllerDetails = document.querySelector("#controller-details");

let selectedColor = null;

if (!controller) {
    controllerDisplay.innerHTML = `
        <h1>Controller Not Found!</h1>
        <p>The controller you're looking for does not exist.</p>
        <a href="/controller-listings.html">Return to Controllers</a>
    `;
}
else {
    displayController(controller);
    displayDetails(controller.specifications);
}

function displayController(controller) {
    controllerDisplay.innerHTML = `
        <div class="controller-image">
            <img
                src="${controller.image}"
                alt="${controller.name}"
            >
        </div>
        <div class ="controller-info">
            <h1>${controller.name}</h1>
            <h2>$${controller.price}</h2>

            <div id="color-select"></div>

            <div class="quantity-select">
                <label for="quantity">Quantity:</label>
                <input
                    type="number"
                    id="quantity"
                    value="1"
                    min="1"
                    step="1"
                >
            </div>

            <button type="button" id="add-to-cart">
                Add to Cart
            </button>
        </div>
    `;

    displayColors(controller);

    document.querySelector("#add-to-cart").addEventListener("click", () => {
        const quantity = Number(
            document.querySelector("#quantity").value
        );

        if (!Number.isInteger(quantity) || quantity < 1) {
            alert("Please enter a valid quantity!");
            return;
        }

        addToCart(controller, quantity, selectedColor);
    })
}