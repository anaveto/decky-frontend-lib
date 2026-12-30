import { FC, ReactNode } from 'react';

import { Export, findModuleByExport, findModuleExport } from '../module-system';

// esmodule || webpack
const isScrollPanel = (e: Export) =>
  e?.render?.toString?.().includes('{case`x`:') || e?.render?.toString?.().includes('{case"x":');

const ScrollingModule = findModuleByExport(isScrollPanel);

const ScrollingModuleProps = ScrollingModule ? Object.values(ScrollingModule) : [];

export const ScrollPanel = ScrollingModuleProps.find(isScrollPanel) as FC<{ children?: ReactNode }>;

export const ScrollPanelGroup: FC<{ children?: ReactNode }> = findModuleExport((e: Export) =>
  // new || old
  e?.render?.toString().includes('.FocusVisibleChild(),[])') || e?.render?.toString().includes('.FocusVisibleChild()),[])'),
);
