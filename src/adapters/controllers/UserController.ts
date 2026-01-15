import { CreateUser } from '../../core/usecases/CreateUser';
import { GetUsers } from '../../core/usecases/GetUsers';

// 负责接收 HTTP 请求，调用 Use Case，并格式化响应
export class UserController {
  constructor(
    private createUserUseCase: CreateUser,
    private getUsersUseCase: GetUsers
  ) {}

  // 适配 Express/Koa/Hapi 等框架的请求处理签名
  async handleCreateUser(req: any, res: any) {
    try {
      const { name, email } = req.body;

      // 调用核心 Use Case
      const user = await this.createUserUseCase.execute(name, email);

      // 返回 HTTP 响应
      res.status(201).json({
        message: 'User created successfully',
        data: { id: user.id, name: user.name },
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async handleGetUsers(req: any, res: any) {
    try {
      // 调用核心 Use Case
      const users = await this.getUsersUseCase.execute();

      // 返回 HTTP 响应
      res.status(200).json({
        message: 'Users retrieved successfully',
        data: users.map((user) => ({
          id: user.id,
          name: user.name,
          email: user.email,
        })),
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}
