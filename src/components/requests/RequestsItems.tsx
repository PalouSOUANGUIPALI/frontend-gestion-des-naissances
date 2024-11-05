import RequestItem from "./RequestItem";
import { Request } from "@/types/Request";
type Props = {
  demandes: Request[];
};
function RequestsItems(props: Props) {
  const { demandes } = props;
  return (
    <>
      <article className="grid grid-cols-12  items-center ">
        <span className={`p-2`}>Date</span>
        <span className={`p-2 col-span-2`}>Enfant</span>
        <span className={`p-2 col-span-2`}>Date de Naiss</span>
        <span className={`p-2`}>Hôpital de Naiss</span>
        <span className={`p-2 col-span-2 text-center`}>Parent</span>
        <span className={`p-2 text-center `}>Status</span>
        <span className={`p-2 col-span-2 text-center`}>ACTIONS</span>
      </article>
      {demandes.map((item: Request, index: number) => (
        <RequestItem request={item} index={index} key={item.id} />
      ))}
    </>
  );
}

export default RequestsItems;
