import type { User } from '../entities/User';

// 核心层定义它需要什么样的外部能力
export interface IUserRepository {
  save(user: User): Promise<User>;
  getAll(): Promise<User[]>;
  update(
    id: string,
    updates: { name?: string; email?: string }
  ): Promise<User | null>;
  // findById(id: string): Promise<User | null>;
}
