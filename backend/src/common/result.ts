export type Result<T, E> = Success<T> | Failure<E>;

export interface Success<T> {
  readonly isSuccess: true;
  readonly value: T;
}

export interface Failure<E> {
  readonly isSuccess: false;
  readonly error: E;
}

export const ok = <T>(value: T): Success<T> => ({ isSuccess: true, value });
export const err = <E>(error: E): Failure<E> => ({ isSuccess: false, error });
