import { Declaration } from "@/types/Declaration";
import DeclarationItem from "./DeclarationItem";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function DeclarationsItems(props: any) {
  const { declarations } = props;
  return (
    <>
      <article className="grid grid-cols-12 items-center">
        <span className={`p-2`}>Date</span>
        <span className={`p-2 col-span-2`}>Enfant</span>
        <span className={`p-2`}>Date de Naiss</span>
        <span className={`p-2`}>Hôpital de Naiss</span>
        <span className={`p-2 col-span-2`}>Parent 1</span>
        <span className={`p-2 col-span-2`}>Parent 2</span>
        <span className={`p-2 `}>Status</span>
        <span className={`col-span-2 text-center`}>ACTIONS</span>
      </article>

      {declarations.map((item: Declaration, index: number) => (
        <DeclarationItem declaration={item} index={index} key={item.id} />
      ))}
    </>
  );
}

export default DeclarationsItems;
