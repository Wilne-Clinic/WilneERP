// src/features/ActionResult.ts

type ActionError = {
  code: string;
  message: string;
  description?: string;
};

export type ActionSuccessWithResult<T = unknown> = {
  success: true;
  data: T;
};

export type ActionSuccessResult = {
  success: true;
};

export type ActionFailureResult = {
  success: false;
  error: ActionError;
};

export type ActionWithResult<T> = ActionSuccessWithResult<T> | ActionFailureResult;
export type ActionResult = ActionSuccessResult | ActionFailureResult;
