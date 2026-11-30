import { controllers } from './controllers.js';
import { displayControllers } from './controllers.js';
import { initializeFilters } from './filters.js';

document.addEventListener('DOMContentLoaded', () => {
    displayControllers(controllers);
    initializeFilters(controllers);
})