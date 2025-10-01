import { motion } from 'framer-motion';
import { Code2, Rocket, Heart } from 'lucide-react';
import { Card } from './ui/card';
import profileImage from '@/assets/profile2.png';

export const About = () => {
  const highlights = [
    {
      icon: <Code2 className="w-8 h-8" />,
      title: 'Clean Code',
      description: 'Writing maintainable and scalable code',
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: 'Fast Performance',
      description: 'Optimized for speed and efficiency',
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'User Focused',
      description: 'Creating exceptional user experiences',
    },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-12" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-2xl opacity-30 animate-pulse-glow" />
              <Card className="relative glass p-4 border-primary/20 overflow-hidden">
                <div className="aspect-square rounded-xl overflow-hidden">
                  <img 
                    src={profileImage} 
                    alt="Umar Durrani - Full Stack Web Developer" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
              </Card>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              I am a passionate <span className="text-primary font-semibold">Full Stack Web Developer</span> with 
              expertise in building modern, responsive, and user-friendly web applications. My journey in web 
              development has equipped me with a diverse skill set including front-end and back-end technologies.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              I specialize in creating scalable solutions using <span className="text-primary font-semibold">ReactJS</span>, 
              <span className="text-secondary font-semibold"> PHP</span>, and modern web technologies. 
              I'm committed to writing clean, efficient code and delivering exceptional user experiences.
            </p>

            <div className="grid grid-cols-1 gap-4 mt-8">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                >
                  <Card className="glass p-4 border-primary/20 hover:border-primary/40 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg text-primary glow-cyan">
                        {item.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
