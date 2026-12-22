import { createContext, useContext } from 'react';

export const AppContext = createContext({ ready: true, lenis: { current: null } });
export const useApp = () => useContext(AppContext);
