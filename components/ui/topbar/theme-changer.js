import { useTheme } from 'next-themes';
import { DarkModeSwitch } from 'react-toggle-dark-mode';

function ThemeChanger() {
  const { resolvedTheme, setTheme } = useTheme();

  let checkedTheme = resolvedTheme === 'dark' ? false : true;

  const toggleDarkMode = (checked) => {
    checked ? setTheme('light') : setTheme('dark');
  };

  return (
    <DarkModeSwitch
      checked={checkedTheme}
      onChange={toggleDarkMode}
      size={20}
      moonColor="#FFFDFD"
      sunColor="#FFFDFD"
    />
  );
}

export default ThemeChanger;
