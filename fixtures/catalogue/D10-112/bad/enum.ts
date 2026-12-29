// catalogue D10-112, bad form. INTENTIONAL (CWE-1104): runtime enum and namespace break type stripping.
export enum Role {
  Admin,
  User,
}

export namespace Util {
  export const isAdmin = (r: Role) => r === Role.Admin;
}
