import { db } from "../db";
export type Context = { db: typeof db };
export async function createContext(): Promise<Context> {
  return { db };
}
