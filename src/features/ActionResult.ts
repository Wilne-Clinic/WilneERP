// src/features/ActionResult.ts

type ActionError = {
  code: string;
  message: string;
  description?: string;
};

export type ActionSuccessResult<T = unknown> = {
  success: true;
  data?: T;
};

export type ActionFailureResult = {
  success: false;
  error: ActionError;
};

export type ActionResult<T = unknown> = ActionSuccessResult<T> | ActionFailureResult;
