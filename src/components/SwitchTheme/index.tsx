import { useTheme } from '@/contexts/ThemeContext'
import dark_icon from '@/assets/images/dark.svg'
import light_icon from '@/assets/images/light.svg'

interface SwitchThemeProps {
  className?: string
}

export default function SwitchTheme({ className = '' }: SwitchThemeProps) {
  const { theme, toggleTheme } = useTheme()

  return (
    <div
      className={`flex items-center bg-[var(--color-bg-default)] rounded-lg p-[4px] ${className}`}
    >
      <div
        className={`mr-[2px] flex items-center justify-center w-[48px] h-[32px] rounded-md transition-all cursor-pointer ${
          theme === 'light' ? 'bg-white shadow-md' : 'bg-transparent'
        }`}
        onClick={() => theme !== 'light' && toggleTheme()}
      >
        <img
          src={light_icon}
          alt='light'
          className='w-5 h-5'
          style={{ filter: theme === 'dark' ? 'brightness(0) invert(1)' : 'none' }}
        />
      </div>
      <div
        className={`flex items-center justify-center w-[48px] h-[32px] rounded-md transition-all cursor-pointer ${
          theme === 'dark' ? 'bg-[var(--color-bg-container)] shadow-md' : 'bg-transparent'
        }`}
        onClick={() => theme !== 'dark' && toggleTheme()}
      >
        <img
          src={dark_icon}
          alt='dark'
          className='w-4 h-4'
          style={{ filter: theme === 'dark' ? 'brightness(0) invert(1)' : 'none' }}
        />
      </div>
    </div>
  )
}
