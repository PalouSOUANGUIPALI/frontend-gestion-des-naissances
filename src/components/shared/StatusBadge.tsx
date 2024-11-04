import { getStatusColor, getStatusLabel } from "@/utils";

/* eslint-disable @typescript-eslint/no-explicit-any */
function StatusBadge({ status }: any) {
  return (
    <span className={`p-2 text-center ${getStatusColor(status)}`}>
      {getStatusLabel(status)}
    </span>
  );
}

export default StatusBadge;
