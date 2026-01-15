// --- 1. 导入所有层级的具体类 ---
// Core:
import { CreateUser } from './core/usecases/CreateUser';
import { GetUsers } from './core/usecases/GetUsers';

// Infra (具体的实现):
import { InMemoryUserRepository } from './infra/persistence/InMemoryUserRepository';
import { Server } from './infra/web/Server';

// Adapters:
import { UserController } from './adapters/controllers/UserController';

// --- 2. 依赖注入 (DI) ---

// a. 实例化持久化实现 (外层)
const userRepository = new InMemoryUserRepository();

// b. 实例化 Use Case (核心层)，注入它所依赖的接口的实现
const createUserUseCase = new CreateUser(userRepository);
const getUsersUseCase = new GetUsers(userRepository);

// c. 实例化 Controller (适配器层)，注入 Use Case
const userController = new UserController(createUserUseCase, getUsersUseCase);

// d. 启动服务器 (外层)，注入 Controller
const server = new Server(userController);
server.start();

console.log('Application started successfully.');
