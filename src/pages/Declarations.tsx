/* eslint-disable @typescript-eslint/no-explicit-any */
import { formatDate, getStatusColor, getStatusLabel } from "@/utils";
import { Declaration } from "@/types/Declaration";
import { useDeclarations } from "@/hooks";

function Declarations() {
  const { declarations } = useDeclarations();
  return (
    <div className="bg-white shadow-md rounded-md ">
      <article className="grid grid-cols-12 place-items-center">
        <span className={`p-2`}>Date</span>
        <span className={`p-2 col-span-2 flex flex-col`}>Enfant</span>
        <span className={`p-2`}>Date de Naiss</span>
        <span className={`p-2`}>Hôpital de Naiss</span>
        <span className={`p-2 col-span-2 flex flex-col`}>Parent 1</span>
        <span className={`p-2 col-span-2 flex flex-col`}>Parent 2</span>
        <span className={`p-2 text-center`}>Status</span>
        <span className={`p-2 col-span-2 flex flex-col`}>ACTIONS</span>
      </article>

      {declarations.map((item: Declaration, index: number) => (
        <article
          key={item.id}
          className={`grid grid-cols-12 border p-4 place-items-center ${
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

          <span className={`p-2 col-span-2 flex flex-col`}>
            <span>{item.firstParent.firstName}</span>
            <span className="uppercase">{item.firstParent.lastName}</span>
          </span>

          <span className={` p-2 col-span-2 flex flex-col`}>
            <span>{item.secondParent.firstName}</span>
            <span className="uppercase">{item.secondParent.lastName}</span>
          </span>
          <span className={`p-2 text-center ${getStatusColor(item.status)}`}>
            {getStatusLabel(item.status)}
          </span>
          <span className={`p-2 col-span-2 flex flex-col`}>ACTIONS</span>
        </article>
      ))}
    </div>
  );
}

export default Declarations;
