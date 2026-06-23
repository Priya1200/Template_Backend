export class ApiErrorResponse {
  public readonly success: boolean = false;
  constructor(
    public readonly message: string,
    public readonly errors: any[] = []
  ) {}
}
