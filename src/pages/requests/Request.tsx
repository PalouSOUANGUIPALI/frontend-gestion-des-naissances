import RequestsItems from "@/components/requests/RequestsItems";
import { useRequests } from "@/hooks";
import { Link } from "react-router-dom";
function Requests() {
  const {
    demandes,
    sortByStatus,
    sortByDate,
    filterRef,
    filterDemandes,
    filteredDemandes,
  } = useRequests();
  return (
    <>
      <div className="bg-white shadow-md rounded-md mb-3 flex justify-between items-center py-3 px-3">
        <input
          type="text"
          name=""
          id="rechercher"
          placeholder="Rechercher par nom et prenom"
          className="bg-gray-200 rounded-md py-3 px-2 !w-96"
          ref={filterRef}
          onKeyUp={filterDemandes}
        />
        <Link
          to={"/private/requests/new"}
          className="bg-green-600 rounded-md text-white py-2 px-3"
        >
          Nouvelle demande
        </Link>
      </div>
      <div className="bg-white shadow-md rounded-md">
        <RequestsItems
          demandes={filteredDemandes.length ? filteredDemandes : demandes}
          sortByStatus={sortByStatus}
          sortByDate={sortByDate}
        />
      </div>
    </>
  );
}

export default Requests;
