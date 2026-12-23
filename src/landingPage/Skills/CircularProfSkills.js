import React from 'react';
import CircularProgressSection from './CircularProgress';

const professionalSkills = [
  { name: 'Communication', icon: 'fa-solid fa-comments', value: 75 },
  { name: 'Problem Solving', icon: 'fa-solid fa-puzzle-piece', value: 78 },
  { name: 'Creativity', icon: 'fa-solid fa-lightbulb', value: 72 },
  { name: 'Teamwork', icon: 'fa-solid fa-users', value: 80 },
  { name: 'Leadership', icon: 'fa-solid fa-user-tie', value: 83 },
  { name: 'Self-learning', icon: 'fa-solid fa-graduation-cap', value: 92 },
];

export default function CircularProfSkillsSection({
  skills = professionalSkills,
  title = 'Professional Skills',
}) {
  return <CircularProgressSection skills={skills} title={title} />;
}