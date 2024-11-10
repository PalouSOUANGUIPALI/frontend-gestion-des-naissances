/* eslint-disable @typescript-eslint/no-explicit-any */
import { search } from "@/services";
import { Declaration } from "@/types/Declaration";
import { useEffect, useRef, useState } from "react";

function useDeclarations() {
  const filterRef = useRef<any>();
  const [declarations, setDeclarations] = useState<Declaration[]>([]);
  const [filteredDeclarations, setFilteredDeclarations] = useState<
    Declaration[]
  >([]);

  const updateStatus = (data: { id: string; status: string }) => {
    const toUpdate = declarations.filter(
      ({ id }: Declaration) => id === data.id
    )[0];
    const updated = { ...toUpdate, status: data.status };

    const toKeep = declarations.filter(({ id }: Declaration) => id !== data.id);

    setDeclarations([...toKeep, updated]);
  };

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
  const filterDeclaration = () => {
    const filter = filterRef.current.value || "";
    if (filter.length >= 2) {
      const filteredDeclarations = declarations.filter((item) => {
        const {
          child: { firstName, lastName },
        } = item;
        return (
          firstName.toLowerCase().indexOf(filter.toLowerCase()) > -1 ||
          lastName.toLowerCase().includes(filter.toLowerCase())
        );
      });
      setFilteredDeclarations([...filteredDeclarations]);
    } else {
      setFilteredDeclarations([...declarations]);
    }
  };

  const getDeclarations = async () => {
    const data = await search("declarations");
    setDeclarations(data);
  };

  useEffect(() => {
    getDeclarations();
  }, []);
  return {
    sortByStatus,
    sortByDate,
    filterDeclaration,
    updateStatus,
    filterRef,
    declarations,
    filteredDeclarations,
  };
}
export { useDeclarations };
