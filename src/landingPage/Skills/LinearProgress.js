import React from 'react';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';

const defaultSkills = [
  { name: 'HTML5', icon: 'fa-brands fa-html5', value: 90 },
  { name: 'CSS3', icon: 'fa-brands fa-css3-alt', value: 82 },
  { name: 'JavaScript', icon: 'fa-brands fa-js', value: 78 },
  { name: 'Bootstrap', icon: 'fa-brands fa-bootstrap', value: 90 },
  { name: 'MySQL', icon: 'fa-solid fa-database', value: 80 },
  { name: 'C', icon: 'fa-solid fa-code', value: 85 },
  { name: 'C++', icon: 'fa-solid fa-code', value: 90 },
  { name: 'Python', icon: 'fa-brands fa-python', value: 45 },
  { name: 'Git & GitHub', icon: 'fa-brands fa-github', value: 70 },
  { name: 'Data Structures & Algorithms', icon: 'fa-solid fa-diagram-project', value: 65 },
  { name: 'Data Mining', icon: 'fa-solid fa-chart-simple', value: 75 },
  { name: 'Responsive Web Design', icon: 'fa-solid fa-mobile-screen', value: 88 },
  { name: 'Software Development', icon: 'fa-solid fa-laptop-code', value: 85 },
];

export default function LinearProgressSection({
  skills = defaultSkills,
  title = 'Technical Skills',
}) {
  const containerRef = React.useRef(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="glass-card skill-panel">
      <h3 className="skill-panel-title">
        <i className="fa-solid fa-terminal" aria-hidden="true" />
        <span>{title}</span>
      </h3>

      {skills.map((skill) => (
        <Box sx={{ mb: 2.25 }} key={skill.name}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.8 }}>
            <Typography
              variant="body2"
              sx={{ color: 'var(--text)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}
            >
              <i className={skill.icon} style={{ color: 'var(--accent)', width: 18, textAlign: 'center' }} aria-hidden="true" />
              {skill.name}
            </Typography>
            <Typography variant="caption" sx={{ color: 'var(--accent)', fontWeight: 700 }}>
              {skill.value}%
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={visible ? skill.value : 0}
            sx={{
              height: 6,
              borderRadius: 999,
              backgroundColor: 'rgba(148, 163, 184, 0.18)',
              '& .MuiLinearProgress-bar': {
                borderRadius: 999,
                transition: 'transform 1.1s cubic-bezier(0.22, 1, 0.36, 1)',
                background: 'linear-gradient(90deg, var(--accent) 0%, var(--accent-2) 100%)',
              },
            }}
          />
        </Box>
      ))}
    </div>
  );
}