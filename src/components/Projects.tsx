import { motion } from 'framer-motion';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ExternalLink, Code2 } from 'lucide-react';

export const Projects = () => {
  const projects = [
    {
      title: 'News Management System',
      description: 'A comprehensive news management platform with admin panel for content management, user roles, and real-time updates.',
      tech: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
      status: 'Completed',
      gradient: 'from-blue-500/20 to-cyan-500/20',
    },
    {
      title: 'Online Dress Collection',
      description: 'E-commerce platform for fashion retail with shopping cart, payment integration, and user authentication.',
      tech: ['HTML', 'CSS', 'PHP', 'MySQL', 'Bootstrap 4'],
      status: 'Completed',
      gradient: 'from-purple-500/20 to-pink-500/20',
    },
    {
      title: 'School Management System',
      description: 'Complete school administration system managing students, teachers, attendance, grades, and schedules.',
      tech: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
      status: 'Completed',
      gradient: 'from-green-500/20 to-teal-500/20',
    },
    {
      title: 'Restaurant Management System',
      description: 'Modern restaurant management solution with order processing, menu management, and billing system.',
      tech: ['ReactJS', 'PHP', 'MySQL', 'Tailwind CSS'],
      status: 'In Progress',
      gradient: 'from-orange-500/20 to-red-500/20',
    },
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            My <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-12" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="glass p-6 border-primary/20 hover:border-primary/40 transition-all h-full group hover:scale-105">
                <div className="space-y-4">
                  <div className={`h-32 bg-gradient-to-br ${project.gradient} rounded-lg flex items-center justify-center relative overflow-hidden`}>
                    <Code2 className="w-16 h-16 text-primary glow-cyan" />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  </div>

                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold group-hover:text-gradient transition-all">
                        {project.title}
                      </h3>
                      <span className={`text-xs px-3 py-1 rounded-full ${
                        project.status === 'Completed' 
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                          : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    
                    <p className="text-muted-foreground text-sm mb-4">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-3 py-1 glass border border-primary/20 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <Button
                        size="sm"
                        className="flex-1 bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Project
                      </Button>
                      
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 border-primary/40 text-primary hover:bg-primary/10"
                      >
                        <Code2 className="w-4 h-4 mr-2" />
                        <a href="https://github.com/UmarDurrani?tab=repositories">View Code</a>
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
