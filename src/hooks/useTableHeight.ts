import { useState, useEffect } from 'react';

interface UseTableHeightOptions {
  extraHeight?: number;    // 额外高度（包括头部、分页器、padding等）
}

export const useTableHeight = (options: UseTableHeightOptions = {}) => {
  const {
    extraHeight = 320  // 默认额外高度320px
  } = options;

  const [tableHeight, setTableHeight] = useState(320);

  useEffect(() => {
    const calculateTableHeight = () => {
      const windowHeight = window.innerHeight;
      const newHeight = windowHeight - extraHeight;
      // 确保表格高度至少为1，避免出现滚动条
      setTableHeight(Math.max(newHeight, 1));
    };

    calculateTableHeight();
    window.addEventListener('resize', calculateTableHeight);
    
    return () => {
      window.removeEventListener('resize', calculateTableHeight);
    };
  }, [extraHeight]);

  return tableHeight;
};