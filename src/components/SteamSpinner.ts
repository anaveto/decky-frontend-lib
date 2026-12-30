import { FC, ReactNode, SVGAttributes } from 'react';

import { Var, findModuleExport, findVar } from '../module-system';

interface SteamSpinnerProps {
  children?: ReactNode;
  background?: "transparent"; // defaults to black seemingly, but only "transparent" is checked against
}

// On webpack, the first variable that fits is a different component
export const SteamSpinner = (window.webpackChunksteamui ? findModuleExport : findVar)(
  (e: Var) => typeof e == "function" && e?.toString?.()?.includes('Steam Spinner') && e?.toString?.()?.includes('src'),
) as FC<SVGAttributes<SVGElement> & SteamSpinnerProps>;
