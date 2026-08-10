import React from 'react';
import { useSettings } from '../App';
import { Github, ExternalLink } from 'lucide-react';

export default function ProjectCard({ project }) {
  const { t, language } = useSettings();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transition-all duration-300 transform hover:scale-105 hover:shadow-2xl border border-gray-100 dark:border-gray-700 flex flex-col">
      <div className="w-full h-48 relative overflow-hidden flex-shrink-0">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center">
            <span className="text-white font-semibold text-lg bg-black/30 px-3 py-1 rounded-lg backdrop-blur-sm">
              {project.tag}
            </span>
          </div>
        )}

        <div className="absolute top-3 right-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-sm font-semibold text-purple-600 dark:text-purple-400">
            {project.tag}
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
          {project.title}
        </h3>

        <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
          {project.description}
        </p>

        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            {language === 'pt' ? 'Tecnologias:' : 'Technologies:'}
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, index) => (
              tech && tech !== 'Em breve' && tech !== '' && (
                <span
                  key={index}
                  className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs font-medium rounded-full border border-purple-200 dark:border-purple-800"
                >
                  {tech}
                </span>
              )
            ))}
          </div>
        </div>

        {/* Links de unidades (para projetos com múltiplos sites, ex: Grupo Amorim) */}
        {project.links && project.links.length > 0 && (
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              {language === 'pt' ? 'Unidades:' : 'Units:'}
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.links.map((unit, index) => (
                unit.url ? (
                  <a
                    key={index}
                    href={unit.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-purple-600 to-pink-500 text-white text-xs font-semibold rounded-lg hover:opacity-90 transition-all duration-300 transform hover:scale-105 group"
                  >
                    <ExternalLink className="w-3 h-3 group-hover:scale-110 transition-transform" />
                    {unit.name}
                  </a>
                ) : (
                  <span
                    key={index}
                    className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 text-xs font-semibold rounded-lg border border-gray-200 dark:border-gray-600 cursor-not-allowed"
                    title={language === 'pt' ? 'Em breve' : 'Coming soon'}
                  >
                    {unit.name}
                    <span className="text-[10px] opacity-70">
                      ({language === 'pt' ? 'em breve' : 'soon'})
                    </span>
                  </span>
                )
              ))}
            </div>
          </div>
        )}

        <div className="flex space-x-4">
          {project.projectLink !== '#' && (
            <a
              href={project.projectLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold rounded-lg hover:opacity-90 transition-all duration-300 transform hover:scale-105 group"
            >
              <ExternalLink className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
              {language === 'pt' ? 'Ver Projeto' : 'View Project'}
            </a>
          )}

          {project.codeLink !== '#' && (
            <a
              href={project.codeLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-center px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300 transform hover:scale-105 group border border-gray-200 dark:border-gray-600 ${
                project.projectLink === '#' ? 'flex-1' : ''
              }`}
            >
              <Github className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
              {t.projects.viewCode}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}