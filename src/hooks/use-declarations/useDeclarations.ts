import { search } from "@/services";
import { Declaration } from "@/types/Declaration";
import { useEffect, useState } from "react";

function useDeclarations() {
  const [declarations, setDeclarations] = useState<Declaration[]>([]);

  const getDeclarations = async () => {
    //const response = await fetch("http://localhost:8080/declarations");
    const data = await search("declarations");
    setDeclarations(data);
  };

  useEffect(() => {
    getDeclarations();
  }, []);
  return { declarations };
}
export { useDeclarations };
