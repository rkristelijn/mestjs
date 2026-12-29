// catalogue D10-112, bad form. INTENTIONAL (CWE-1104): constructor parameter properties emit code.
export class UserService {
  constructor(
    private readonly repo: Repo,
    public name: string,
  ) {}
}
