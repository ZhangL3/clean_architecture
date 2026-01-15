import type { User } from '../../core/entities/User';

// CLI Presenter - 为命令行界面格式化输出
export class CLIUserPresenter {
  presentUser(user: User): void {
    console.log(`  ID: ${user.id}`);
    console.log(`  Name: ${user.name}`);
    console.log(`  Email: ${user.email}`);
  }

  presentUsers(users: User[]): void {
    console.log(`[CLI] ✓ Found ${users.length} users:`);
    users.forEach((user, index) => {
      console.log(
        `  ${index + 1}. ${user.name} <${user.email}> (ID: ${user.id})`
      );
    });
  }

  presentCreatedUser(user: User): void {
    console.log(`[CLI] ✓ User created successfully:`);
    this.presentUser(user);
  }

  presentUpdatedUser(user: User | null): void {
    if (!user) {
      console.error(`[CLI] ✗ User not found`);
      return;
    }

    console.log(`[CLI] ✓ User updated successfully:`);
    this.presentUser(user);
  }

  presentError(message: string): void {
    console.error(`[CLI] ✗ Error: ${message}`);
  }

  presentSuccess(message: string): void {
    console.log(`[CLI] ✓ ${message}`);
  }
}
