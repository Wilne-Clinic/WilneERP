import { initiateIdentity } from "@/services/Identities/commands/InitiateIdentity";
import { service } from "@/services/service";

const initiateIdentityAction = async () => {
  const command = initiateIdentity({
    payloads: {
      email: "",
      name: "",
      roles: [],
      permissions: {},
    },
    _createdBy: "**system**",
    _version: 0,
  });

  await service.dispatch(command);
};
