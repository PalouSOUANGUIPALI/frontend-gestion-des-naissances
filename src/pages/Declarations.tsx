/* eslint-disable @typescript-eslint/no-unused-vars */
import DeclarationsItems from "@/components/declarations/DeclarationsItems";
import { useDeclarations } from "@/hooks";
import { Link } from "react-router-dom";

function Declarations() {
  const {
    declarations,
    sortByStatus,
    sortByDate,
    filterRef,
    filterDeclaration,
    filteredDeclarations,
    updateStatus,
  } = useDeclarations();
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
          onKeyUp={filterDeclaration}
        />
        <Link
          to={"/private/declarations/new"}
          className="bg-green-600 rounded-md text-white py-2 px-3"
        >
          Nouvelle déclaration
        </Link>
      </div>
      <div className="bg-white shadow-md rounded-md ">
        <DeclarationsItems
          declarations={
            filteredDeclarations.length ? filteredDeclarations : declarations
          }
          updateStatus={updateStatus}
          sortByStatus={sortByStatus}
          sortByDate={sortByDate}
        />
      </div>
    </>
  );
}

export default Declarations;
