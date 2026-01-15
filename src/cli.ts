// CLI 应用入口 - 演示适配器层可替换性
import { CreateUser } from './core/usecases/CreateUser';
import { GetUsers } from './core/usecases/GetUsers';
import { UpdateUser } from './core/usecases/UpdateUser';
import { MockDatabaseUserRepository } from './infra/persistence/MockDatabaseUserRepository';
import { CLIUserController } from './adapters/controllers/CLIUserController';

// 依赖注入 - 使用相同的核心逻辑，但不同的适配器
const userRepository = new MockDatabaseUserRepository();
const createUserUseCase = new CreateUser(userRepository);
const getUsersUseCase = new GetUsers(userRepository);
const updateUserUseCase = new UpdateUser(userRepository);

// 使用 CLI 控制器而不是 Web 控制器
const cliController = new CLIUserController(
  createUserUseCase,
  getUsersUseCase,
  updateUserUseCase
);

// 处理命令行参数
const args = process.argv.slice(2);

if (args.length === 0) {
  console.log('Clean Architecture CLI Demo');
  console.log('===========================');
  cliController.processCommand(['help']);
} else {
  cliController.processCommand(args).catch(() => {
    process.exit(1);
  });
}
