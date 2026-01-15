import type { User } from '../../core/entities/User';

// JSON Presenter - 为 REST API 格式化输出
export class JSONUserPresenter {
  presentUser(user: User) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
    };
  }

  presentUsers(users: User[]) {
    return {
      message: 'Users retrieved successfully',
      data: users.map((user) => this.presentUser(user)),
    };
  }

  presentCreatedUser(user: User) {
    return {
      message: 'User created successfully',
      data: { id: user.id, name: user.name },
    };
  }

  presentUpdatedUser(user: User | null) {
    if (!user) {
      return {
        error: 'User not found',
      };
    }

    return {
      message: 'User updated successfully',
      data: { id: user.id, name: user.name, email: user.email },
    };
  }

  presentError(message: string, statusCode: number = 400) {
    return {
      error: message,
    };
  }
}
