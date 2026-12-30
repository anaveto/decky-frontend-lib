import { FC, ReactNode } from 'react';

import { Export, findModuleExport } from '../module-system';

export interface ControlsListProps {
  alignItems?: 'left' | 'right' | 'center';
  spacing?: 'standard' | 'extra';
  children?: ReactNode;
}

export const ControlsList: FC<ControlsListProps> = findModuleExport(
  (e: Export) =>
    // esmodule || webpack
    (e?.toString && e.toString?.().includes('itemMaxSize??`gamepad`') && e.toString?.().includes('.PREFERRED_CHILD')) ||
    (e?.toString && e.toString?.().includes('().ControlsListChild') && e.toString?.().includes('().ControlsListOuterPanel')),
);
