import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import './Features.css';

export default function Features() {
  const features = [
    {
      title: "Develop UI components in isolation",
      description: "Build components in isolation and create comprehensive test cases without the complexity of an app.",
      icon: "/isolation-icon.svg"
    },
    {
      title: "Document components with stories",
      description: "Save use cases as stories in plain JavaScript to revisit during development, testing, and QA.",
      icon: "/stories-icon.svg"
    },
    {
      title: "Test UIs with less effort",
      description: "Automatically verify visuals and functionality of UI components by comparing stories.",
      icon: "/testing-icon.svg"
    }
  ];

  return (
    <section className="features">
      <div className="features-grid">
        {features.map((feature, index) => (
          <FeatureCard key={index} feature={feature} index={index} />
        ))}
      </div>
    </section>
  );
}

function FeatureCard({ feature, index }) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      className="feature-card"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <motion.img
        src={feature.icon}
        alt={feature.title}
        whileHover={{ rotate: 360 }}
        transition={{ duration: 0.8 }}
      />
      <h3>{feature.title}</h3>
      <p>{feature.description}</p>
    </motion.div>
  );
}