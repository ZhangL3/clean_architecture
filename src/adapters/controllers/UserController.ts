import { CreateUser } from '../../core/usecases/CreateUser';
import { GetUsers } from '../../core/usecases/GetUsers';
import { UpdateUser } from '../../core/usecases/UpdateUser';
import { JSONUserPresenter } from '../presenters/JSONUserPresenter';

// 负责接收 HTTP 请求，调用 Use Case，并使用 Presenter 格式化响应
export class UserController {
  private presenter = new JSONUserPresenter();

  constructor(
    private createUserUseCase: CreateUser,
    private getUsersUseCase: GetUsers,
    private updateUserUseCase: UpdateUser
  ) {}

  // 适配 Express/Koa/Hapi 等框架的请求处理签名
  async handleCreateUser(req: any, res: any) {
    try {
      const { name, email } = req.body;

      // 调用核心 Use Case
      const user = await this.createUserUseCase.execute(name, email);

      // 使用 Presenter 格式化响应
      const response = this.presenter.presentCreatedUser(user);
      res.status(201).json(response);
    } catch (error: any) {
      const response = this.presenter.presentError(error.message);
      res.status(400).json(response);
    }
  }

  async handleGetUsers(req: any, res: any) {
    try {
      // 调用核心 Use Case
      const users = await this.getUsersUseCase.execute();

      // 使用 Presenter 格式化响应
      const response = this.presenter.presentUsers(users);
      res.status(200).json(response);
    } catch (error: any) {
      const response = this.presenter.presentError(error.message);
      res.status(500).json(response);
    }
  }

  async handleUpdateUser(req: any, res: any) {
    try {
      const { id } = req.params;
      const { name, email } = req.body;

      // 调用核心 Use Case
      const user = await this.updateUserUseCase.execute(id, { name, email });

      // 使用 Presenter 格式化响应
      const response = this.presenter.presentUpdatedUser(user);
      const statusCode = user ? 200 : 404;
      res.status(statusCode).json(response);
    } catch (error: any) {
      const response = this.presenter.presentError(error.message);
      res.status(400).json(response);
    }
  }
}
