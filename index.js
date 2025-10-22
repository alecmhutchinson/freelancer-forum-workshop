/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

// === 1. Function: Generate random freelancer ===
/**
* @returns {Freelancer}
*/
function generateFreelancer() {
    const name = NAMES[Math.floor(Math.random() * NAMES.length)];
    const occupation = OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];
    const rate =
        Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) +
        PRICE_RANGE.min;

return { name, occupation, rate };
}

// === 2. Initialize state variable ===
    const state = {
        freelancers: Array.from({ length: NUM_FREELANCERS }, generateFreelancer),
        averageRate: 0, // placeholder, will be calculated next
};

// === 3. Function: Calculate average rate ===
    function calculateAverageRate(freelancers) {
        const total = freelancers.reduce((sum, f) => sum + f.rate, 0);
        return (total / freelancers.length).toFixed(2);
}

// === 4. Initialize average rate in state ===
state.averageRate = calculateAverageRate(state.freelancers);

// === 5. Component: Single freelancer ===
    function FreelancerComponent(freelancer) {
        const div = document.createElement("div");
        div.className = "freelancer";
        div.innerHTML = `
            <p><strong>${freelancer.name}</strong> — ${freelancer.occupation}</p>
            <p>Rate: $${freelancer.rate}/hr</p>
        `;
        return div;
}

// === 6. Component: List of freelancers ===
    function FreelancerListComponent(freelancers) {
        const container = document.createElement("div");
        container.className = "freelancer-list";

        freelancers.forEach((f) => container.appendChild(FreelancerComponent(f)));
        return container;
}

// === 7. Component: Average rate ===
    function AverageRateComponent(avgRate) {
        const div = document.createElement("div");
        div.className = "average-rate";
        div.innerHTML = `<h2>Average Rate: $${avgRate}/hr</h2>`;
        return div;
}

// === 8. Render function ===
    function render() {
        const app = document.getElementById("app");
        app.innerHTML = ""; // clear previous content

        const title = document.createElement("h1");
        title.textContent = "Freelancer Forum";

        app.appendChild(title);
        app.appendChild(AverageRateComponent(state.averageRate));
        app.appendChild(FreelancerListComponent(state.freelancers));
}

// === Mount the app ===
render();