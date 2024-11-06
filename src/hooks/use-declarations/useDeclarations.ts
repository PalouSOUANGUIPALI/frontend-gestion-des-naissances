/* eslint-disable @typescript-eslint/no-unused-vars */
import { search } from "@/services";
import { Declaration } from "@/types/Declaration";
import { useEffect, useState } from "react";

function useDeclarations() {
  const [declarations, setDeclarations] = useState<Declaration[]>([]);
  const [statusOrder, setStatusOrder] = useState(1);
  const [dateOrder, setDateOrder] = useState(1);

  const sortByStatus = () => {
    const sortedDeclaration = declarations.sort(
      (
        { status: itemOneStatus }: Declaration,
        { status: itemTWOStatus }: Declaration
      ) => {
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
  const sortByDate = () => {
    const sortedDeclaration = declarations.sort(
      (
        { registered: itemOneDate }: Declaration,
        { registered: itemTwoDate }: Declaration
      ) => {
        const jsDateOne = itemOneDate.split(" ")[0];
        const jsDateTwo = itemTwoDate.split(" ")[0];

        const result =
          new Date(jsDateOne).getTime() - new Date(jsDateTwo).getTime();

        setDateOrder(dateOrder * -1);
        return result * dateOrder;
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
  return { declarations, sortByStatus, sortByDate };
}
export { useDeclarations };
