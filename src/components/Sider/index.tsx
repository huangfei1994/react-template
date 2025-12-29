import { UnorderedListOutlined, SettingOutlined } from '@ant-design/icons';
import { Layout, Menu } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
const { Sider } = Layout;

const AppSider = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      key: '/list',
      icon: <UnorderedListOutlined />,
      label: 'List',
    },
    {
      key: '/setting',
      icon: <SettingOutlined />,
      label: 'Setting',
    },
  ];

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key);
  };

  const getSelectedKey = () => {
    // 根路径重定向到 list 页面
    if (location.pathname === '/') {
      return '/list';
    }
    return location.pathname;
  };

  return (
    <Sider className='sidebar bg-default text-primary p-[12px]' width={240} trigger={null}>
      <Menu
        className='menu'
        style={{
          width: '100%',
          background: 'transparent',
          border: 'none',
        }}
        mode='inline'
        selectedKeys={[getSelectedKey()]}
        items={menuItems}
        onClick={handleMenuClick}
      />
    </Sider>
  );
};

export default AppSider