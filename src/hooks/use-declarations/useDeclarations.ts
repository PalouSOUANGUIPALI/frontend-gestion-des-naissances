/* eslint-disable @typescript-eslint/no-unused-vars */
import { search } from "@/services";
import { Declaration } from "@/types/Declaration";
import { useEffect, useState } from "react";

function useDeclarations() {
  const [declarations, setDeclarations] = useState<Declaration[]>([]);
  const [statusOrder, setStatusOrder] = useState(1);

  const sortByStatus = () => {
    const sortedDeclaration = declarations.sort(
      (itemOne: Declaration, itemTwo: Declaration) => {
        const { status: itemOneStatus } = itemOne;
        const { status: itemTWOStatus } = itemTwo;
        let result = 0;
        if (itemOneStatus > itemTWOStatus) {
          result = 1;
        } else if (itemOneStatus < itemTWOStatus) {
          result = -1;
        }
        setStatusOrder(statusOrder * -1);
        return result * statusOrder;
      }
    );
    setDeclarations([...sortedDeclaration]);
  };
  const getDeclarations = async () => {
    const data = await search("declarations");
    setDeclarations(data);
  };

  useEffect(() => {
    getDeclarations();
  }, []);
  return { declarations, sortByStatus };
}
export { useDeclarations };
