// catalogue D10-112, safe form: const object and plain types are fully erasable.
export const Role = { Admin: 0, User: 1 } as const;
export type Role = (typeof Role)[keyof typeof Role];

export const isAdmin = (r: Role) => r === Role.Admin;
