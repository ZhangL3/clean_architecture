// 依赖外部 Express 框架
const express = require('express');
import { UserController } from '../../adapters/controllers/UserController';

export class Server {
  private app = express();
  private port = 3000;

  constructor(private userController: UserController) {
    this.app.use(express.json());
    // 路由配置：将外部 HTTP 请求映射到内部 Controller 方法
    this.app.post('/users', (req, res) =>
      this.userController.handleCreateUser(req, res)
    );
    this.app.get('/users', (req, res) =>
      this.userController.handleGetUsers(req, res)
    );
    this.app.put('/users/:id', (req, res) =>
      this.userController.handleUpdateUser(req, res)
    );
  }

  start() {
    this.app.listen(this.port, () => {
      console.log(`[INFRA] Server running on http://localhost:${this.port}`);
    });
  }
}
