import RequestsItems from "@/components/requests/RequestsItems";
import { useRequests } from "@/hooks";
function Requests() {
  const { demandes, sortByStatus } = useRequests();
  return (
    <div className="bg-white shadow-md rounded-md">
      <RequestsItems demandes={demandes} sortByStatus={sortByStatus} />
    </div>
  );
}

export default Requests;
