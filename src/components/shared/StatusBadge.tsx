import { getStatusColor, getStatusLabel } from "@/utils";

type Props = {
  status: string;
};
function StatusBadge({ status }: Props) {
  return (
    <span className={`p-2 text-center ${getStatusColor(status)}`}>
      {getStatusLabel(status)}
    </span>
  );
}

export default StatusBadge;
