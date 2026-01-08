import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Database, Cloud, Smartphone } from "lucide-react";

const highlights = [
  { icon: Code2, text: "Backend Development" },
  { icon: Database, text: "Database Design" },
  { icon: Cloud, text: "Cloud Technologies" },
  { icon: Smartphone, text: "Mobile Apps" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 bg-secondary/20">
      <div className="container px-6">
        <div ref={ref} className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span className="section-heading">About Me</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              Passionate About Building{" "}
              <span className="gradient-text">Great Software</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                I'm a dedicated Software Engineer with a strong focus on backend
                development, web applications, and database management. My
                expertise spans across modern technologies and frameworks,
                enabling me to build robust and scalable solutions.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                I'm passionate about building scalable, secure, and
                performance-driven applications. I enjoy solving complex problems
                and continuously learning new technologies to stay at the
                forefront of the industry.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                When I'm not coding, you can find me exploring new frameworks,
                contributing to open-source projects, or sharing knowledge with
                the developer community.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid grid-cols-2 gap-4"
            >
              {highlights.map((item, index) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                  className="skill-card p-6 rounded-xl text-center hover-lift"
                >
                  <item.icon className="w-10 h-10 text-primary mx-auto mb-4" />
                  <p className="text-sm font-medium text-foreground">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
