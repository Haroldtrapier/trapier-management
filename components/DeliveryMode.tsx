'use client';

import { createContext, useContext } from 'react';

// Only this flag crosses the server boundary. Credentials stay server-side.
const DirectSend = createContext(false);
export const useDirectSend = () => useContext(DirectSend);

export default function DeliveryMode({ enabled, children }: { enabled: boolean; children: React.ReactNode }) {
  return <DirectSend.Provider value={enabled}>{children}</DirectSend.Provider>;
}
