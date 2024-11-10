import { formatDate } from "@/utils";
import ActionButton from "../shared/ActionButton";
import StatusBadge from "../shared/StatusBadge";
import { Declaration } from "@/types/Declaration";

type Props = {
  declaration: Declaration;
  index: number;
  action: (data: { id: string; status: string }) => void;
};
function DeclarationItem({ declaration: item, index, action }: Props) {
  return (
    <article
      className={`grid grid-cols-12 border items-center ${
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

      <span className={`p-6 col-span-2 flex flex-col`}>
        <span>{item.firstParent.firstName}</span>
        <span className="uppercase">{item.firstParent.lastName}</span>
      </span>

      <span className={` p-2 col-span-2 flex flex-col`}>
        <span>{item.secondParent.firstName}</span>
        <span className="uppercase">{item.secondParent.lastName}</span>
      </span>
      <StatusBadge status={item.status} />
      <ActionButton
        classes="p-2 m-2 col-span-2"
        action={action}
        id={`${item.id}`}
      ></ActionButton>
    </article>
  );
}

export default DeclarationItem;
