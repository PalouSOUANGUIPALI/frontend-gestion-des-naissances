/* eslint-disable @typescript-eslint/no-explicit-any */
import { search } from "@/services";
import { Request } from "@/types/Request";
import { useEffect, useRef, useState } from "react";

function useRequests() {
  const filterRef = useRef<any>();
  const [demandes, setDemandes] = useState<Request[]>([]);
  const [filteredDemandes, setFilteredDemandes] = useState<Request[]>([]);
  const [statusOrder, setStatusOrder] = useState(1);
  const [dateOrder, setDateOrder] = useState(1);

  const sortByStatus = () => {
    const sortedRequest = demandes.sort(
      (
        { status: itemOneStatus }: Request,
        { status: itemTWOStatus }: Request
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
    setDemandes([...sortedRequest]);
  };
  const sortByDate = () => {
    const sortedRequest = demandes.sort(
      (
        { registered: itemOneDate }: Request,
        { registered: itemTwoDate }: Request
      ) => {
        const jsDateOne = itemOneDate.split(" ")[0];
        const jsDateTwo = itemTwoDate.split(" ")[0];

        const result =
          new Date(jsDateOne).getTime() - new Date(jsDateTwo).getTime();

        setDateOrder(dateOrder * -1);
        return result * dateOrder;
      }
    );
    setDemandes([...sortedRequest]);
  };

  const filterDemandes = () => {
    const filter = filterRef.current.value || "";
    if (filter.length >= 2) {
      const filteredDemandes = demandes.filter((item) => {
        const {
          child: { firstName, lastName },
        } = item;
        return (
          firstName.toLowerCase().indexOf(filter.toLowerCase()) > -1 ||
          lastName.toLowerCase().includes(filter.toLowerCase())
        );
      });
      setFilteredDemandes([...filteredDemandes]);
    } else {
      setFilteredDemandes([...demandes]);
    }
  };

  const getDemandes = async () => {
    const data = await search("demandes");
    setDemandes(data);
  };

  useEffect(() => {
    getDemandes();
  }, []);
  return {
    demandes,
    sortByStatus,
    sortByDate,
    filterDemandes,
    filteredDemandes,
    filterRef,
  };
}
export { useRequests };
