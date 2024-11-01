import { Company } from "./Company";
import { Profile } from "./Profiles";

export type Declaration = {
  id: string | number;
  status: string;
  comment: string;
  picture: string;
  registered: string;
  company: Company;
  child: Profile;
  firstParent: Profile;
  secondParent: Profile;
};
