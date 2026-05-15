// src/services/identities/projections/IdentityVerifications/queries/verifyCode.ts

import { connectStateStore } from "@/lib/data/connectStateStore";
import { IIdentityVerification, StateType } from "../schema";

export const verifyCode = async (params: {
  aggregateID: string;
  verificationCode: string;
  referenceCode: string;
}) => {
  const StateStore = await connectStateStore(StateType);

  const data = await StateStore.findOne<IIdentityVerification>({
    _id: params.aggregateID,
  });

  if (data) {
    return {
      isVerified: data.verificationCode === params.verificationCode && data.referenceCode === params.referenceCode && data.expiresAt > new Date()
    };
  }

  return {
    isVerified: false,
  };
};
