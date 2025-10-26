import { useTheme } from '../contexts/ThemeContext';

const Card = () => {
  const { isDark } = useTheme();

  return (
    <div className="card">
      <p>{isDark ? 'Dark mode active' : 'Light mode active'}</p>
    </div>
  );
};
