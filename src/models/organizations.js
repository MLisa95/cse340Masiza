import db from './db.js'

const getAllOrganizations = async() => {
    const query = `
    SELECT organization_id, project_name, description, email, logo_filename
    FROM public.organization_projects;
    `;

    const result = await db.query(query);

    return result.rows;

}

const getOrganizationDetails = async (organizationId) => {
    const query = `
    SELECT organization_id, project_name, description, email, logo_filename
    FROM public.organization_projects
    WHERE organization_id = $1;
    `;

    const queryParams = [organizationId];
    const result = await db.query(query, queryParams);

    //Return the first row of the result set, or null if no rows found
    return result.rows.length > 0 ? result.rows[0] : null;
};

export { getAllOrganizations , getOrganizationDetails };