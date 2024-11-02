import { useRequests } from "@/hooks/use-Requests/useRequests";
import { Request } from "@/types/Request";
import {
  //DEMANDES,
  formatDate,
  getStatusColor,
  getStatusLabel,
} from "@/utils";

function Requests() {
  const { demandes } = useRequests();
  return (
    <div className="bg-white shadow-md rounded-md">
      <article className="grid grid-cols-12 items-center">
        <span className={`p-2`}>Date</span>
        <span className={`p-2 col-span-2 flex flex-col`}>Enfant</span>
        <span className={`p-2`}>Date de Naiss</span>
        <span className={`p-2`}>Hôpital de Naiss</span>
        <span className={`p-2 col-span-2 flex flex-col`}>Parent</span>
        <span className={`p-2 col-span-2 text-center`}>Status</span>
        <span className={`p-2 col-span-2 text-center flex flex-col`}>
          ACTIONS
        </span>
      </article>

      {demandes.map((item: Request, index: number) => (
        <article
          key={item.id}
          className={`grid grid-cols-12 border p-4 items-center ${
            index % 2 ? "bg-gray-300" : null
          }`}
        >
          <span className={`p-2`}>{formatDate(item.registered)}</span>
          <span className={`p-2 col-span-2 flex flex-col`}>
            <span>{item.child.firstName}</span>
            <span className="uppercase">{item.child.lastName}</span>
          </span>
          <span className={`p-2`}>
            {item?.child?.birthDate ? formatDate(item.child.birthDate) : null}
          </span>
          <span className={`p-2`}>
            <span>{item.company.name}</span>
          </span>
          <span className={` p-2 col-span-2 flex flex-col`}>
            <span>{item.Parent.firstName}</span>
            <span className="uppercase">{item.Parent.lastName}</span>
          </span>
          <span
            className={`p-2 text-center col-span-2 ${getStatusColor(
              item.status
            )}`}
          >
            {getStatusLabel(item.status)}
          </span>
          <span className={`p-2 col-span-2 text-center flex flex-col`}>
            ACTIONS
          </span>
        </article>
      ))}
    </div>
  );
}

export default Requests;
