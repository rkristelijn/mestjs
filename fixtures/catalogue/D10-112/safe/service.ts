// catalogue D10-112, safe form: explicit field and constructor assignment, no parameter properties.
export class UserService {
  private readonly repo: Repo;
  name: string;
  constructor(repo: Repo, name: string) {
    this.repo = repo;
    this.name = name;
  }
}
