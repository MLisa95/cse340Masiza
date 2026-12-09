import db from './db.js'

const getAllCategories = async () => {
    const query = `
    SELECT category_name, category_id
    FROM public.categories;
    `;

    const result = await db.query(query);

    return result.rows;
}

// retrieves on specific category by its ID
const getCategoryById = async (categoryId) => {
    const query = `
    SELECT
        category_id,
        category_name
    FROM public.categories
    WHERE category_id = $1;
    `;

    const queryParams = [categoryId]; // supplies actual ID
    const result = await db.query(query, queryParams);

    return result.rows[0]; // don't want array of categories, just one category
};

// array of categories for specific project
const getCategoriesByProjectId = async (projectId) => {
    const query = `
    SELECT
        c.category_name,
        c.category_id
    FROM public.categories c
    JOIN public.project_categories pc
        ON c.category_id = pc.category_id
    WHERE pc.project_id = $1;
    `;

    const queryParams = [projectId]; // supplies actual ID
    const result = await db.query(query, queryParams);

    return result.rows;
};

// array of projects for specific category
const getProjectsByCategoryId = async (categoryId) => {
    const query = `
    SELECT
        p.project_id,
        p.title
    FROM public.projects p
    JOIN public.project_categories pc
        ON p.project_id = pc.project_id
    WHERE pc.category_id = $1;
    `;

    const queryParams = [categoryId]; // supplies actual ID
    const result = await db.query(query, queryParams);

    return result.rows;
};

const assignCategoryToProject = async (categoryId, projectId) => {
    const query = `
        INSERT INTO project_categories (category_id, project_id)
        VALUES ($1, $2);
    `;

    await db.query(query, [categoryId, projectId]);
}

const updateCategoryAssignments = async (projectId, categoryIds) => {
    // First, remove existing category assignments for the project
    const deleteQuery = `
        DELETE FROM project_categories
        WHERE project_id = $1;
    `;
    await db.query(deleteQuery, [projectId]);

    // Next, add the new category assignments
    for (const categoryId of categoryIds) {
        await assignCategoryToProject(categoryId, projectId);
    }
}

const createCategory = async (categoryName) => {
    const query = `
        INSERT INTO public.categories (category_name)
        VALUES ($1)
        RETURNING category_id;
    `;

    const queryParams = [categoryName];
    const result = await db.query(query, queryParams);

    return result.rows[0].category_id;
};

// Updates an existing category
const updateCategory = async (categoryId, categoryName) => {
    const query = `
        UPDATE public.categories
        SET category_name = $1
        WHERE category_id = $2
        RETURNING category_id;
    `;

    const queryParams = [categoryName, categoryId];
    const result = await db.query(query, queryParams);

    if (result.rows.length === 0) {
        throw new Error('Category not found');
    }

    return result.rows[0].category_id;
};

export {
    getAllCategories,
    getCategoryById,
    getCategoriesByProjectId,
    getProjectsByCategoryId,
    updateCategoryAssignments,
    createCategory,
    updateCategory
};