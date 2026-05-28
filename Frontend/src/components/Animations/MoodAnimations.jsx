import React from 'react';
import { motion } from 'framer-motion';
import './MoodAnimations.scss';

const moodConfigs = {
  happy: {
    colors: ['#fbbf24', '#f59e0b', '#d97706'],
    emoji: '😊',
    animation: 'bounce',
  },
  sad: {
    colors: ['#3b82f6', '#1e40af', '#1e3a8a'],
    emoji: '😢',
    animation: 'float',
  },
  surprised: {
    colors: ['#ec4899', '#db2777', '#be185d'],
    emoji: '😮',
    animation: 'pulse',
  },
  angry: {
    colors: ['#ef4444', '#dc2626', '#991b1b'],
    emoji: '😠',
    animation: 'shake',
  },
  neutral: {
    colors: ['#8b5cf6', '#7c3aed', '#6d28d9'],
    emoji: '😐',
    animation: 'rotate',
  },
};

const bounceVariants = {
  animate: {
    y: [0, -20, 0],
    transition: { duration: 0.8, repeat: Infinity, ease: 'easeInOut' },
  },
};

const floatVariants = {
  animate: {
    y: [0, -15, 0],
    opacity: [1, 0.7, 1],
    transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
  },
};

const pulseVariants = {
  animate: {
    scale: [1, 1.1, 1],
    rotate: [0, 5, 0],
    transition: { duration: 0.6, repeat: Infinity, ease: 'easeInOut' },
  },
};

const shakeVariants = {
  animate: {
    x: [0, -10, 10, -10, 0],
    rotation: [0, -2, 2, -2, 0],
    transition: { duration: 0.5, repeat: Infinity, ease: 'easeInOut' },
  },
};

const rotateVariants = {
  animate: {
    rotate: 360,
    transition: { duration: 2, repeat: Infinity, ease: 'linear' },
  },
};

const animationMap = {
  bounce: bounceVariants,
  float: floatVariants,
  pulse: pulseVariants,
  shake: shakeVariants,
  rotate: rotateVariants,
};

export const MoodBackground = ({ mood = 'neutral' }) => {
  const config = moodConfigs[mood] || moodConfigs.neutral;

  return (
    <motion.div
      className="mood-background"
      animate={{
        background: `linear-gradient(135deg, ${config.colors[0]}, ${config.colors[1]}, ${config.colors[2]})`,
      }}
      transition={{ duration: 1 }}
    >
      <div className="gradient-overlay" />
    </motion.div>
  );
};

export const MoodCard = ({ mood = 'neutral', children }) => {
  const config = moodConfigs[mood] || moodConfigs.neutral;
  const variants = animationMap[config.animation] || bounceVariants;

  return (
    <motion.div
      className="mood-card"
      variants={variants}
      animate="animate"
      style={{
        borderColor: config.colors[0],
        boxShadow: `0 0 20px ${config.colors[0]}80`,
      }}
    >
      {children}
    </motion.div>
  );
};

export const MoodEmoji = ({ mood = 'neutral' }) => {
  const config = moodConfigs[mood] || moodConfigs.neutral;
  const variants = animationMap[config.animation] || bounceVariants;

  return (
    <motion.div
      className="mood-emoji"
      variants={variants}
      animate="animate"
    >
      {config.emoji}
    </motion.div>
  );
};

export const MoodButton = ({ mood = 'neutral', onClick, children }) => {
  const config = moodConfigs[mood] || moodConfigs.neutral;

  return (
    <motion.button
      className="mood-button"
      style={{
        backgroundColor: config.colors[0],
        borderColor: config.colors[1],
      }}
      whileHover={{
        scale: 1.05,
        boxShadow: `0 0 30px ${config.colors[1]}`,
      }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
};

export const MoodBadge = ({ mood = 'neutral', count = 0 }) => {
  const config = moodConfigs[mood] || moodConfigs.neutral;

  return (
    <motion.div
      className="mood-badge"
      style={{ backgroundColor: config.colors[0] }}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 200 }}
    >
      <span>{config.emoji}</span>
      <span className="count">{count}</span>
    </motion.div>
  );
};
