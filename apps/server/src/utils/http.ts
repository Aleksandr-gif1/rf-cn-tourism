export class HttpError extends Error {
  public readonly status: number;
  public readonly code: string;

  constructor(status: number, message: string, code = 'error') {
    super(message);
    this.status = status;
    this.code = code;
    this.name = 'HttpError';
  }
}

export const badRequest = (msg = 'Bad request') => new HttpError(400, msg, 'bad_request');
export const unauthorized = (msg = 'Unauthorized') => new HttpError(401, msg, 'unauthorized');
export const forbidden = (msg = 'Forbidden') => new HttpError(403, msg, 'forbidden');
export const notFound = (msg = 'Not found') => new HttpError(404, msg, 'not_found');
export const conflict = (msg = 'Conflict') => new HttpError(409, msg, 'conflict');
