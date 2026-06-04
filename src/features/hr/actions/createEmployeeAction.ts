import { resolveIdentityID } from "@/lib/identities/resolveIdentityID";
import { createEmployee } from "@/services/HR/commands/CreateEmployee";
// import { service } from "@/services/service";

type CreateEmployeeResult = {
  success: true;
  _id: string;
} | {
  success: false;
};

export const createEmployeeAction = async (params: {
}): Promise<CreateEmployeeResult> => {
  const {} = params;

  const _createdBy = await resolveIdentityID();
  const _version = 0;
  const command = createEmployee({
    payloads: {
      // .. pass params to this payloads field by field, because params may extends to have other fields.
    },
    _createdBy,
    _version,
  });

  console.log(command);

  return {
    success: false,
  };
};
