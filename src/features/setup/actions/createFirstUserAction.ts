"use server";

export type CreateFirstUserParams = {
  name: string;
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  mobile?: string;
  position?: string;
};

export type CreateFirstUserResult = {
  success: true;
} | {
  success: false;
};

export const createFirstUserAction = async (
  params: CreateFirstUserParams,
): Promise<CreateFirstUserResult> => {
  // TODO: wire up to the Identity domain (Authentication / Authorization / Identity).
  void params;

  return { success: true };
};
