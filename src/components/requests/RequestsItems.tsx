import RequestItem from "./RequestItem";
import { Request } from "@/types/Request";
import { BiSort } from "react-icons/bi";
type Props = {
  demandes: Request[];
  sortByStatus: () => void;
  sortByDate: () => void;
};
function RequestsItems(props: Props) {
  const { demandes, sortByStatus, sortByDate } = props;
  return (
    <>
      <article className="grid grid-cols-12  items-center ">
        <button
          type="button"
          onClick={() => sortByDate()}
          className={`p-2 flex justify-between items-center`}
        >
          Date
          <BiSort />
        </button>
        <span className={`p-2 col-span-2`}>Enfant</span>
        <span className={`p-2 col-span-2`}>Date de Naiss</span>
        <span className={`p-2`}>Hôpital de Naiss</span>
        <span className={`p-2 col-span-2 text-center`}>Parent</span>
        <button
          type="button"
          onClick={() => sortByStatus()}
          className={`p-2 flex justify-between items-center`}
        >
          Status
          <BiSort />
        </button>
        <span className={`p-2 col-span-2 text-center`}>ACTIONS</span>
      </article>
      {demandes.map((item: Request, index: number) => (
        <RequestItem request={item} index={index} key={item.id} />
      ))}
    </>
  );
}

export default RequestsItems;
