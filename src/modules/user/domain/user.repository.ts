import { User } from "./user.entity";

export const USER_REPOSITORY = Symbol("USER_REPOSITORY");

export interface UserRepository {
  /** Find a user by their email or phone number (used for login). */
  findByIdentifier(identifier: string): Promise<User | null>;
  findById(id: string): Promise<User | null>;
}
