import { search } from "@/services";
import { Request } from "@/types/Request";
import { useEffect, useState } from "react";

function useRequests() {
  const [demandes, setDemandes] = useState<Request[]>([]);

  const getDemandes = async () => {
    //const response = await fetch("http://localhost:8080/demandes");
    const data = await search("demandes");
    setDemandes(data);
  };

  useEffect(() => {
    getDemandes();
  }, []);
  return { demandes };
}
export { useRequests };
