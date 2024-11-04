import { formatDate } from "@/utils";
import ActionButton from "../shared/ActionButton";
import StatusBadge from "../shared/StatusBadge";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function DeclarationItem({ declaration: item, index }: any) {
  return (
    <article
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

      <span className={`p-2 col-span-2 flex flex-col`}>
        <span>{item.firstParent.firstName}</span>
        <span className="uppercase">{item.firstParent.lastName}</span>
      </span>

      <span className={` p-2 col-span-2 flex flex-col`}>
        <span>{item.secondParent.firstName}</span>
        <span className="uppercase">{item.secondParent.lastName}</span>
      </span>
      <StatusBadge status={item.status} />
      <ActionButton classes="col-span-2" label="actions" />
    </article>
  );
}

export default DeclarationItem;
