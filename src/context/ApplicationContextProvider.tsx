/* eslint-disable react-refresh/only-export-components */
/* eslint-disable @typescript-eslint/no-explicit-any */
/*import { Declaration } from "@/types/Declaration";
import React, { useState } from "react";

type StateData = {
  declarations: Declaration[];
};

type Props = {
  state: StateData;
  updateDeclarations: (declarations: Declaration[]) => void;
};
// Creation du context
export const ApplicationContext = React.createContext<Props>({} as Props);

function ApplicationContextProvider({ children }: any) {
  const [state, setState] = useState<StateData>({ declarations: [] });
  const updateDeclarations = (declarations: Declaration[]) => {
    setState((current) => ({ ...current, declarations }));
  };
  return (
    <ApplicationContext.Provider value={{ state, updateDeclarations }}>
      {children}
    </ApplicationContext.Provider>
  );
}

export default ApplicationContextProvider;
*/
