import { CreateUser } from '../../core/usecases/CreateUser';
import { GetUsers } from '../../core/usecases/GetUsers';
import { UpdateUser } from '../../core/usecases/UpdateUser';
import { CLIUserPresenter } from '../presenters/CLIUserPresenter';

// CLI 控制器 - 演示适配器层的可替换性
export class CLIUserController {
  private presenter = new CLIUserPresenter();

  constructor(
    private createUserUseCase: CreateUser,
    private getUsersUseCase: GetUsers,
    private updateUserUseCase: UpdateUser
  ) {}

  // CLI 命令处理
  async handleCreateUser(name: string, email: string) {
    try {
      console.log(`[CLI] Creating user: ${name} <${email}>`);

      const user = await this.createUserUseCase.execute(name, email);

      console.log(`[CLI] ✓ User created successfully:`);
      console.log(`  ID: ${user.id}`);
      console.log(`  Name: ${user.name}`);
      console.log(`  Email: ${user.email}`);

      return user;
    } catch (error: any) {
      console.error(`[CLI] ✗ Error: ${error.message}`);
      throw error;
    }
  }

  async handleGetUsers() {
    try {
      console.log(`[CLI] Retrieving all users...`);

      const users = await this.getUsersUseCase.execute();

      console.log(`[CLI] ✓ Found ${users.length} users:`);
      users.forEach((user, index) => {
        console.log(
          `  ${index + 1}. ${user.name} <${user.email}> (ID: ${user.id})`
        );
      });

      return users;
    } catch (error: any) {
      console.error(`[CLI] ✗ Error: ${error.message}`);
      throw error;
    }
  }

  async handleUpdateUser(id: string, name?: string, email?: string) {
    try {
      console.log(`[CLI] Updating user ${id}...`);

      const user = await this.updateUserUseCase.execute(id, { name, email });

      if (!user) {
        console.error(`[CLI] ✗ User with ID ${id} not found`);
        return null;
      }

      console.log(`[CLI] ✓ User updated successfully:`);
      console.log(`  ID: ${user.id}`);
      console.log(`  Name: ${user.name}`);
      console.log(`  Email: ${user.email}`);

      return user;
    } catch (error: any) {
      console.error(`[CLI] ✗ Error: ${error.message}`);
      throw error;
    }
  }

  // CLI 命令解析器
  async processCommand(args: string[]) {
    const command = args[0];

    switch (command) {
      case 'create':
        if (args.length < 3) {
          console.error('[CLI] Usage: create <name> <email>');
          return;
        }
        await this.handleCreateUser(args[1], args[2]);
        break;

      case 'list':
        await this.handleGetUsers();
        break;

      case 'update':
        if (args.length < 2) {
          console.error('[CLI] Usage: update <id> [name] [email]');
          return;
        }
        const id = args[1];
        const name = args[2] || undefined;
        const email = args[3] || undefined;
        await this.handleUpdateUser(id, name, email);
        break;

      default:
        console.log('[CLI] Available commands:');
        console.log('  create <name> <email>  - Create a new user');
        console.log('  list                   - List all users');
        console.log('  update <id> [name] [email] - Update user');
        break;
    }
  }
}
