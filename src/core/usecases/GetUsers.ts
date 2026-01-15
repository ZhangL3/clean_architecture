import type { User } from '../entities/User';
import type { IUserRepository } from '../gateways/IUserRepository';

// Use Case 依赖于核心层定义的接口 (IUserRepository)
export class GetUsers {
  constructor(private userRepository: IUserRepository) {}

  async execute(): Promise<User[]> {
    // 调用核心 Port (不知道具体实现是 DB 还是内存)
    const users = await this.userRepository.getAll();

    return users;
  }
}
