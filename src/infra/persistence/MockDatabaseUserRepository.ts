import type { IUserRepository } from '../../core/gateways/IUserRepository';
import type { User } from '../../core/entities/User';

// 模拟数据库实现，展示清洁架构的灵活性：可以轻松切换存储实现
export class MockDatabaseUserRepository implements IUserRepository {
  private users: User[] = [
    { id: '1', name: 'Alice', email: 'alice@example.com' },
    { id: '2', name: 'Bob', email: 'bob@example.com' },
  ]; // 模拟初始数据

  async save(user: User): Promise<User> {
    this.users.push(user);
    console.log(`[INFRA] User saved in mock DB: ${user.email}`);
    return user;
  }

  async getAll(): Promise<User[]> {
    console.log(`[INFRA] Retrieved all users from mock DB`);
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
    console.log(`[INFRA] User updated in mock DB: ${updatedUser.email}`);
    return updatedUser;
  }
}
