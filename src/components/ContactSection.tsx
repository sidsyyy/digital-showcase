import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Github, Linkedin, MapPin, Send } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "siddharths.singhs@email.com",
    href: "mailto:siddharths.singhs@email.com",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/sidsyyy",
    href: "https://github.com/sidsyyy",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/sidsyyy",
    href: "https://linkedin.com/in/sidsyyy",
  },
];

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-24 bg-secondary/20">
      <div className="container px-6">
        <div ref={ref} className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="section-heading">Contact</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              Let's <span className="gradient-text">Connect</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
              I'm always open to discussing new projects, creative ideas, or
              opportunities to be part of your vision.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {contactInfo.map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="skill-card p-6 rounded-xl text-center hover-lift group"
              >
                <item.icon className="w-8 h-8 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <p className="text-sm text-muted-foreground mb-1">
                  {item.label}
                </p>
                <p className="text-foreground font-medium text-sm break-all">
                  {item.value}
                </p>
              </motion.a>
            ))}
          </div>

          {/* Simple CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-center"
          >
            <a
              href="mailto:siddharths.singhs@email.com"
              className="btn-primary inline-flex items-center gap-2"
            >
              <Send size={18} />
              Send Me a Message
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
