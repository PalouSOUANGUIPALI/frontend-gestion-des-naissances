import { search } from "@/services";
import { Request } from "@/types/Request";
import { useEffect, useState } from "react";

function useRequests() {
  const [demandes, setDemandes] = useState<Request[]>([]);
  const [statusOrder, setStatusOrder] = useState(1);

  const sortByStatus = () => {
    const sortedRequest = demandes.sort(
      (itemOne: Request, itemTwo: Request) => {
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
    setDemandes([...sortedRequest]);
  };

  const getDemandes = async () => {
    const data = await search("demandes");
    setDemandes(data);
  };

  useEffect(() => {
    getDemandes();
  }, []);
  return { demandes, sortByStatus };
}
export { useRequests };
