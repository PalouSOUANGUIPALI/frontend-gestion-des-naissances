import RequestsItems from "@/components/requests/RequestsItems";
import { useRequests } from "@/hooks";
function Requests() {
  const { demandes } = useRequests();
  return (
    <div className="bg-white shadow-md rounded-md">
      <RequestsItems demandes={demandes} />
    </div>
  );
}

export default Requests;
