export type ActionSuccessResult<T = unknown> = {
  success: true;
  data?: T;
};

type ActionError = {
  code: string;
  message: string;
  description?: string;
}

export type ActionFailureResult = {
  success: false;
  error: ActionError;
};

export type ActionResult<T = unknown> = ActionSuccessResult<T> | ActionFailureResult;
