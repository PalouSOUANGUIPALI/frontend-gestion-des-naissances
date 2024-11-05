import { formatDate } from "@/utils";
import ActionButton from "../shared/ActionButton";
import StatusBadge from "../shared/StatusBadge";
import { Request } from "@/types/Request";
type Props = {
  request: Request;
  index: number;
};
function RequestItem({ request: item, index }: Props) {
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
      <span className={`p-2 col-span-2`}>
        {item?.child?.birthDate ? formatDate(item.child.birthDate) : null}
      </span>
      <span className={`p-2`}>
        <span>{item.company.name}</span>
      </span>
      <span className={` p-2 col-span-2 flex flex-col text-center`}>
        <span>{item.Parent.firstName}</span>
        <span className="uppercase">{item.Parent.lastName}</span>
      </span>
      <StatusBadge status={item.status} />
      <ActionButton classes="col-span-2" action={() => null}>
        <span>action</span>
      </ActionButton>
    </article>
  );
}

export default RequestItem;
