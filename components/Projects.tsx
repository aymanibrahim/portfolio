import React from 'react';
import SectionHeading from './ui/SectionHeading';
import FadeIn from './ui/FadeIn';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { Project } from '../types';

const projects: Project[] = [
  {
    import React from 'react';
import SectionHeading from './ui/SectionHeading';
import FadeIn from './ui/FadeIn';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { Project } from '../types';

const projects: Project[] = [
  {
    image: "public/projects/ecommerce-dataops-automation.jpeg",
    title: "E-Commerce DataOps Automation",
    challenge: "Sales, customer, product and marketing data were split across separate CSV files with no trusted reporting layer.",
    solution: "Built a Python and Pandas ETL workflow with validation, rejected-row lineage, SQLite persistence and a Streamlit dashboard.",
    techStack: ["Python", "Pandas", "SQLite", "Streamlit", "Plotly", "Pytest"],
    impact: "Traceable ingestion, data-quality controls and reconciled KPI reporting using synthetic data.",
    githubLink: "https://github.com/aymanibrahim/ecommerce-dataops-automation",
    demoLink: "https://ecommerce-dataops-automation.streamlit.app/"
  },
  {
    image: "public/projects/telecom_churn.png",
    title: "Telecom Customer Churn Prediction",
    challenge: "Churn models focus solely on billing data, ignoring network quality factors and infrastructure data silos.",
    solution: "Built pipeline integrating infrastructure and behavioral data with geospatial enrichment and ML modeling.",
    techStack: ["Apache Airflow", "GeoPandas", "LightGBM", "Flask", "Streamlit", "Python"],
    impact: "Delivered an enriched dataset, calibrated explainable ML model, and a dashboard mapping geographical churn risk.",
    githubLink: "https://github.com/nhahub/NHA-4-025",
    demoLink: "https://telechurn-fex.streamlit.app/"
  },
  {
    image: "public/projects/ecommerce.png",
    title: "E-Commerce Analytics Platform",
    challenge: "Transactional data locked in MySQL, product catalog in MongoDB, no unified reporting.",
    solution: "Built centralized data warehouse with Airflow orchestration, Spark processing, and Tableau dashboards.",
    techStack: ["MySQL", "MongoDB", "Apache Airflow", "Apache Spark", "Tableau", "Python"],
    impact: "Single source of truth, real-time dashboards, predictive analytics enabled.",
    githubLink: "https://github.com/aymanibrahim/ecommerce",
    demoLink: "https://public.tableau.com/shared/WQKNR5C6J"
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-6">
        <FadeIn>
          <SectionHeading title="Featured Projects" />
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <FadeIn key={index} delay={index * 150}>
              <div className="group h-full bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-slate-200 dark:border-slate-700 flex flex-col">
                {project.image && (
                  <div className="relative aspect-[16/7] overflow-hidden bg-slate-200 dark:bg-slate-700">
                    <img
                      src={`${import.meta.env.BASE_URL}${project.image.replace(/^public\//, '')}`}
                      alt={`${project.title} project preview`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      loading={index === 0 ? 'eager' : 'lazy'}
                    />
                  </div>
                )}
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                     <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  
                  <div className="mb-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Challenge</span>
                    <p className="text-slate-700 dark:text-slate-300 text-sm mt-1">{project.challenge}</p>
                  </div>
                  
                  <div className="mb-6">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Solution</span>
                    <p className="text-slate-700 dark:text-slate-300 text-sm mt-1">{project.solution}</p>
                  </div>
                  
                   <div className="mt-auto">
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.techStack.map((tech, idx) => (
                          <span key={idx} className="px-3 py-1 bg-white dark:bg-slate-700 text-primary-600 dark:text-primary-300 text-xs font-medium rounded-full border border-slate-200 dark:border-slate-600">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="p-4 bg-primary-50 dark:bg-slate-700/50 rounded-lg mb-6 border-l-4 border-primary-500">
                        <span className="block text-xs font-bold text-primary-700 dark:text-primary-300 uppercase">Impact</span>
                        <span className="text-sm text-slate-800 dark:text-slate-200 font-medium">{project.impact}</span>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 font-semibold transition-colors"
                        >
                          <Github className="w-5 h-5 mr-2" />
                          View Code
                          <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                        </a>
                        {project.demoLink && (
                          <a
                            href={project.demoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center text-primary-700 dark:text-primary-300 hover:text-primary-900 dark:hover:text-primary-100 font-semibold transition-colors"
                          >
                            <ExternalLink className="w-5 h-5 mr-2" />
                            Live Demo
                          </a>
                        )}
                      </div>
                   </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
        
        <div className="text-center">
            <FadeIn delay={400}>
              <a href="https://github.com/aymanibrahim" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-white bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 dark:hover:bg-slate-600 rounded-full transition-colors">
                View All Projects on GitHub <Github className="w-4 h-4 ml-2"/>
              </a>
            </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default Projects;
    title: "E-Commerce DataOps Automation",
    challenge: "Sales, customer, product and marketing data were split across separate CSV files with no trusted reporting layer.",
    solution: "Built a Python and Pandas ETL workflow with validation, rejected-row lineage, SQLite persistence and a Streamlit dashboard.",
    techStack: ["Python", "Pandas", "SQLite", "Streamlit", "Plotly", "Pytest"],
    impact: "Traceable ingestion, data-quality controls and reconciled KPI reporting using synthetic data.",
    githubLink: "https://github.com/aymanibrahim/ecommerce-dataops-automation",
    demoLink: "https://ecommerce-dataops-automation.streamlit.app/"
  },
  {
    image: "public/projects/telecom_churn.png",
    title: "Telecom Customer Churn Prediction",
    challenge: "Churn models focus solely on billing data, ignoring network quality factors and infrastructure data silos.",
    solution: "Built pipeline integrating infrastructure and behavioral data with geospatial enrichment and ML modeling.",
    techStack: ["Apache Airflow", "GeoPandas", "LightGBM", "Flask", "Streamlit", "Python"],
    impact: "Delivered an enriched dataset, calibrated explainable ML model, and a dashboard mapping geographical churn risk.",
    githubLink: "https://github.com/nhahub/NHA-4-025",
    demoLink: "https://telechurn-fex.streamlit.app/"
  },
  {
    image: "public/projects/ecommerce.png",
    title: "E-Commerce Analytics Platform",
    challenge: "Transactional data locked in MySQL, product catalog in MongoDB, no unified reporting.",
    solution: "Built centralized data warehouse with Airflow orchestration, Spark processing, and Tableau dashboards.",
    techStack: ["MySQL", "MongoDB", "Apache Airflow", "Apache Spark", "Tableau", "Python"],
    impact: "Single source of truth, real-time dashboards, predictive analytics enabled.",
    githubLink: "https://github.com/aymanibrahim/ecommerce",
    demoLink: "https://public.tableau.com/shared/WQKNR5C6J"
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-6">
        <FadeIn>
          <SectionHeading title="Featured Projects" />
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <FadeIn key={index} delay={index * 150}>
              <div className="group h-full bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-slate-200 dark:border-slate-700 flex flex-col">
                {project.image && (
                  <div className="relative aspect-[16/7] overflow-hidden bg-slate-200 dark:bg-slate-700">
                    <img
                      src={`${import.meta.env.BASE_URL}${project.image.replace(/^public\//, '')}`}
                      alt={`${project.title} project preview`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      loading={index === 0 ? 'eager' : 'lazy'}
                    />
                  </div>
                )}
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                     <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  
                  <div className="mb-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Challenge</span>
                    <p className="text-slate-700 dark:text-slate-300 text-sm mt-1">{project.challenge}</p>
                  </div>
                  
                  <div className="mb-6">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Solution</span>
                    <p className="text-slate-700 dark:text-slate-300 text-sm mt-1">{project.solution}</p>
                  </div>
                  
                   <div className="mt-auto">
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.techStack.map((tech, idx) => (
                          <span key={idx} className="px-3 py-1 bg-white dark:bg-slate-700 text-primary-600 dark:text-primary-300 text-xs font-medium rounded-full border border-slate-200 dark:border-slate-600">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="p-4 bg-primary-50 dark:bg-slate-700/50 rounded-lg mb-6 border-l-4 border-primary-500">
                        <span className="block text-xs font-bold text-primary-700 dark:text-primary-300 uppercase">Impact</span>
                        <span className="text-sm text-slate-800 dark:text-slate-200 font-medium">{project.impact}</span>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 font-semibold transition-colors"
                        >
                          <Github className="w-5 h-5 mr-2" />
                          View Code
                          <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                        </a>
                        {project.demoLink && (
                          <a
                            href={project.demoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center text-primary-700 dark:text-primary-300 hover:text-primary-900 dark:hover:text-primary-100 font-semibold transition-colors"
                          >
                            <ExternalLink className="w-5 h-5 mr-2" />
                            Live Demo
                          </a>
                        )}
                      </div>
                   </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
        
        <div className="text-center">
            <FadeIn delay={400}>
              <a href="https://github.com/aymanibrahim" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-white bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 dark:hover:bg-slate-600 rounded-full transition-colors">
                View All Projects on GitHub <Github className="w-4 h-4 ml-2"/>
              </a>
            </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default Projects;