import type { IUserRepository } from '../../core/gateways/IUserRepository';
import type { User } from '../../core/entities/User';

// 外层实现核心定义的接口 (实现了依赖反转)
export class InMemoryUserRepository implements IUserRepository {
  private users: User[] = []; // 模拟数据库存储

  async save(user: User): Promise<User> {
    this.users.push(user);
    console.log(`[INFRA] User saved in memory: ${user.email}`);
    return user;
  }

  async getAll(): Promise<User[]> {
    console.log(`[INFRA] Retrieved all users from memory`);
    return this.users;
  }

  async update(
    id: string,
    updates: { name?: string; email?: string }
  ): Promise<User | null> {
    const userIndex = this.users.findIndex((user) => user.id === id);
    if (userIndex === -1) {
      return null;
    }
    const existingUser = this.users[userIndex]!;
    const updatedUser: User = {
      id: existingUser.id,
      name: updates.name !== undefined ? updates.name : existingUser.name,
      email: updates.email !== undefined ? updates.email : existingUser.email,
    };
    this.users[userIndex] = updatedUser;
    console.log(`[INFRA] User updated in memory: ${updatedUser.email}`);
    return updatedUser;
  }
}
