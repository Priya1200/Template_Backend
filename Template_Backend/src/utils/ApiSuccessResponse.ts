export class ApiSuccessResponse<T> {
  public readonly success: boolean = true;
  constructor(
    public readonly message: string,
    public readonly data: T
  ) {}
}
