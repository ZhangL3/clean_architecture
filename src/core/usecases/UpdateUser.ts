import type { User } from '../entities/User';
import type { IUserRepository } from '../gateways/IUserRepository';

// Use Case 依赖于核心层定义的接口 (IUserRepository)
export class UpdateUser {
  constructor(private userRepository: IUserRepository) {}

  async execute(
    id: string,
    updates: { name?: string; email?: string }
  ): Promise<User | null> {
    if (!id) {
      throw new Error('User ID is required.');
    }

    // 业务逻辑：验证更新数据
    if (updates.name !== undefined && !updates.name.trim()) {
      throw new Error('Name cannot be empty.');
    }
    if (updates.email !== undefined && !updates.email.trim()) {
      throw new Error('Email cannot be empty.');
    }

    // 调用核心 Port (不知道具体实现是 DB 还是内存)
    const updatedUser = await this.userRepository.update(id, updates);

    return updatedUser;
  }
}
