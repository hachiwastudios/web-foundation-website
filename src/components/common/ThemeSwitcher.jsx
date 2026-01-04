import { useTheme } from '../../context/ThemeContext';

export default function ThemeSwitcher() {
  const { theme, setTheme, themes } = useTheme();

  return (
    <select
      value={theme}
      onChange={(e) => setTheme(e.target.value)}
      style={{
        padding: '0.5rem',
        border: '1px solid var(--border-subtle, #e5e5e5)',
        borderRadius: '6px',
        fontSize: '0.875rem',
        background: 'var(--bg-surface, #fff)',
        color: 'var(--text-primary, #000)',
        cursor: 'pointer'
      }}
    >
      {themes.map(t => (
        <option key={t.value} value={t.value}>
          {t.label}
        </option>
      ))}
    </select>
  );
}
