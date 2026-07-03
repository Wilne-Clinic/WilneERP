export type ActionErrorCode =
  | "UNAUTHENTICATED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "VALIDATION"
  | "EXPIRED"
  | "UNKNOWN";

export type ActionSuccessResult<T = unknown> = {
  success: true;
  data?: T;
};

type ActionError = {
  code: ActionErrorCode;
  message: string;
  description?: string;
};

export type ActionFailureResult = {
  success: false;
  error: ActionError;
};

export type ActionResult<T = unknown> = ActionSuccessResult<T> | ActionFailureResult;
