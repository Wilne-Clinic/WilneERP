// src/services

import { connectStateStore } from "@/lib/data/connectStateStore";
import { IIdentityVerification, StateType } from "../schema";

export const verifyCode = async (params: {
  aggregateID: string;
  code: string;
  ref: string;
}) => {
  const StateStore = await connectStateStore(StateType);

  const data = await StateStore.findOne<IIdentityVerification>({
    _id: params.aggregateID,
  });

  if (data) {
    return {
      isVerified: data.verificationCode === params.code && data.referenceCode === params.ref && data.expiresAt > new Date()
    };
  }

  return {
    isVerified: false,
  };
};
