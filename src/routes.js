
import express from 'express';

import { showHomePage } from './controllers/index.js';

import {
    showProjectsPage,
    showProjectDetails
} from './controllers/projects.js';

import {
    showCategoriesPage,
    showCategoryDetailsPage
} from './controllers/categories.js';

import {
    showOrganizationsPage,
    showOrganizationDetailsPage,
    showNewOrganizationForm,
    processNewOrganizationForm
} from './controllers/organizations.js';

import { testErrorPage } from './controllers/errors.js';

const router = express.Router();

router.get('/', showHomePage);
router.get('/projects', showProjectsPage);
router.get('/categories', showCategoriesPage);
router.get('/organizations', showOrganizationsPage);
router.get('/organization/:id', showOrganizationDetailsPage);
router.get('/project/:id', showProjectDetails);
router.get('/category/:id', showCategoryDetailsPage); // show category and projects that belong to that category
router.get('/new-organization', showNewOrganizationForm);

router.post('/new-organization', processNewOrganizationForm);

router.get('/test-error', testErrorPage);

export default router;