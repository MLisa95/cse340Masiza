import { getProjectDetails , getUpcomingProjects } from '../models/projects.js';

const showProjectsPage = async (req, res) => {
    // old code
    // const projects = await getAllProjects();
    // const title = 'Service Projects';

    // new code to get number of upcoming projects
    const NUMBER_OF_UPCOMING_PROJECTS = 5; // You can change this number as needed

    const projects = await getUpcomingProjects(NUMBER_OF_UPCOMING_PROJECTS);
    const title = 'Upcoming Service Projects';

    res.render('projects', { title, projects });
};

const showProjectDetails = async (req, res) => {
    const projectId = req.params.id;
    const projectDetails = await getProjectDetails(req.params.id);
    const title = 'Project Details';

    res.render('projects', { title, projectDetails });
};

export { showProjectsPage , showProjectDetails };