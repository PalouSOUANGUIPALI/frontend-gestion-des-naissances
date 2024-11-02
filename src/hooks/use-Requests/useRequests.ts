import { Request } from "@/types/Request";
import { useEffect, useState } from "react";

function useRequests() {
  const [demandes, setDemandes] = useState<Request[]>([]);

  const search = async () => {
    const response = await fetch("http://localhost:8080/demandes");
    const data = await response.json();
    console.log(data);
    setDemandes(data);
  };

  useEffect(() => {
    search();
  }, []);
  return { demandes };
}
export { useRequests };
