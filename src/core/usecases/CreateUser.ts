import type { User } from '../entities/User';
import type { IUserRepository } from '../gateways/IUserRepository';

// Use Case 依赖于核心层定义的接口 (IUserRepository)
export class CreateUser {
  constructor(private userRepository: IUserRepository) {}

  async execute(name: string, email: string): Promise<User> {
    if (!name || !email) {
      throw new Error('Name and email are required.');
    }

    // 1. 业务逻辑/数据准备
    const newUser: User = {
      id: Date.now().toString(), // 简单的ID生成
      name,
      email,
    };

    // 2. 调用核心 Port (不知道具体实现是 DB 还是内存)
    const savedUser = await this.userRepository.save(newUser);

    return savedUser;
  }
}
