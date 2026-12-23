import React from 'react';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';

const defaultSkills = [
  { name: 'MongoDB', icon: 'fa-solid fa-leaf', value: 80 },
  { name: 'Express.js', icon: 'fa-solid fa-server', value: 72 },
  { name: 'React.js', icon: 'fa-brands fa-react', value: 75 },
  { name: 'Node.js', icon: 'fa-brands fa-node-js', value: 78 },
];

function RadialSkill({ name, icon, value, active }) {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!active) return;
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= value) {
          clearInterval(interval);
          return value;
        }
        return prev + 2 > value ? value : prev + 2;
      });
    }, 24);
    return () => clearInterval(interval);
  }, [active, value]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.2 }}>
      <Box sx={{ position: 'relative', display: 'inline-flex' }}>
        <CircularProgress
          variant="determinate"
          value={100}
          size={88}
          thickness={3.2}
          sx={{ color: 'rgba(148, 163, 184, 0.18)', position: 'absolute' }}
        />
        <CircularProgress
          variant="determinate"
          value={count}
          size={88}
          thickness={3.2}
          sx={{
            color: 'var(--accent)',
            '& .MuiCircularProgress-circle': { strokeLinecap: 'round' },
          }}
        />
        <Box
          sx={{
            inset: 0,
            position: 'absolute',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <i className={icon} style={{ color: 'var(--accent)', fontSize: '1.15rem' }} aria-hidden="true" />
          <Typography variant="caption" sx={{ color: 'var(--text)', fontWeight: 700, mt: 0.2 }}>
            {count}%
          </Typography>
        </Box>
      </Box>
      <Typography variant="body2" sx={{ color: 'var(--text)', fontWeight: 600 }}>
        {name}
      </Typography>
    </Box>
  );
}

export default function CircularProgressSection({
  skills = defaultSkills,
  title = 'MERN Stack',
}) {
  const ref = React.useRef(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="glass-card skill-panel">
      <h3 className="skill-panel-title">
        <i className="fa-solid fa-cubes" aria-hidden="true" />
        <span>{title}</span>
      </h3>
      <div className="row g-4 justify-content-center">
        {skills.map((skill) => (
          <div className="col-6" key={skill.name}>
            <RadialSkill {...skill} active={visible} />
          </div>
        ))}
      </div>
    </div>
  );
}