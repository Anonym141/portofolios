
import { Project } from '../types';

const STORAGE_KEY = 'portfolio_db_projects';

export const db = {
  getProjects: (): Project[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  addProject: (project: Omit<Project, 'id' | 'createdAt'>): Project => {
    const projects = db.getProjects();
    const newProject: Project = {
      ...project,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: Date.now()
    };
    projects.unshift(newProject);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    return newProject;
  },

  deleteProject: (id: string): void => {
    const projects = db.getProjects().filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }
};
