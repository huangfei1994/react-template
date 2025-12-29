import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { ConfigProvider, theme as antDesignTheme } from 'antd'

type Theme = 'light' | 'dark'

interface ThemeContextType {
  theme: Theme
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [currentTheme, setCurrentTheme] = useState<Theme>(() => {
    // 从 localStorage 获取主题设置，默认为 dark
    return (localStorage.getItem('theme') as Theme) || 'dark'
  })

  useEffect(() => {
    // 保存主题设置到 localStorage
    localStorage.setItem('theme', currentTheme)

    // 更新 HTML 的 class，同时处理 dark 和 light
    const root = document.documentElement
    if (currentTheme === 'dark') {
      root.classList.add('dark')
      root.classList.remove('light')
    } else {
      root.classList.add('light')
      root.classList.remove('dark')
    }
  }, [currentTheme])

  const toggleTheme = () => {
    setCurrentTheme(prev => (prev === 'light' ? 'dark' : 'light'))
  }

  // Ant Design 主题配置
  const antdTheme = {
    algorithm:
      currentTheme === 'dark' ? antDesignTheme.darkAlgorithm : antDesignTheme.defaultAlgorithm,
    token: {
      colorPrimary: currentTheme === 'dark' ? '#1d63f0' : '#568af4',
    },
    components: {
      Button: {
        colorPrimary: 'var(--color-bg-primary)',
        colorLink: 'var(--color-bg-primary)', // link 类型按钮的默认颜色
      },
      Select: {
        colorPrimary: 'var(--color-bg-primary)',
        colorBgContainer: 'var(--color-bg-container)',
        colorBgElevated: 'var(--color-bg-container)',
        colorText: 'var(--color-text-primary)',
        colorTextSecondary: 'var(--color-text-secondary)',
        colorTextPlaceholder: 'var(--color-text-placeholder)',
        colorBorder: 'var(--color-border-primary)',
        colorBgContainerDisabled: 'var(--color-bg-secondary)',
        // 下拉选项背景色
        optionSelectedBg: 'var(--color-bg-secondary)',
        optionActiveBg: 'var(--color-bg-secondary)',
        optionPadding: '8px 12px',
      },
      Input: {
        colorBgContainer: 'var(--color-bg-container)',
        colorText: 'var(--color-text-primary)',
        colorTextSecondary: 'var(--color-text-secondary)',
        colorTextPlaceholder: 'var(--color-text-placeholder)',
        colorBorder: 'var(--color-border-primary)',
        colorBgContainerDisabled: 'var(--color-bg-secondary)',
      },
      InputNumber: {
        colorBgContainer: 'var(--color-bg-container)',
        colorText: 'var(--color-text-primary)',
        colorTextSecondary: 'var(--color-text-secondary)',
        colorTextPlaceholder: 'var(--color-text-placeholder)',
        colorBorder: 'var(--color-border-primary)',
        colorBgContainerDisabled: 'var(--color-bg-secondary)',
      },
      Modal: {
        contentBg: 'var(--color-bg-container)',
        headerBg: 'var(--color-bg-container)',
        footerBg: 'var(--color-bg-container)',
        colorText: 'var(--color-text-primary)',
        colorTextSecondary: 'var(--color-text-secondary)',
        colorBorder: 'var(--color-border-primary)',
        colorBgContainerDisabled: 'var(--color-bg-secondary)',
      },
      Table: {
        colorBgContainer: 'var(--color-bg-container)',
        headerBg: 'var(--color-bg-secondary)',
        colorText: 'var(--color-text-primary)',
        rowHoverBg: 'var(--color-bg-container-hover)',
      },
      Popover: {
        colorBgElevated: 'var(--color-bg-pop)',
      },
      Steps: {
        colorPrimary: '#1F69FF',
        colorText: 'var(--color-text-primary)',
      },
      Dropdown: {
        colorBgElevated: 'var(--color-bg-pop)',
      },
      Switch: {
        colorPrimary: 'var(--color-bg-primary)',
      },
      Card: {
        colorBgContainer: 'var(--color-bg-container)',
      },
      Layout: {
        headerBg: 'var(--color-bg-container)',
        siderBg: 'var(--color-bg-container)',
        bodyBg: 'var(--color-bg-default)',
      },
    },
  }

  return (
    <ThemeContext.Provider value={{ theme: currentTheme, toggleTheme }}>
      <ConfigProvider theme={antdTheme}>{children}</ConfigProvider>
    </ThemeContext.Provider>
  )
}

// 自定义 hook 用于获取主题上下文
export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
