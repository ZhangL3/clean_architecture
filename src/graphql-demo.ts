// GraphQL API 演进演示 - 展示清洁架构如何支持无缝迁移
import { CreateUser } from './core/usecases/CreateUser';
import { GetUsers } from './core/usecases/GetUsers';
import { UpdateUser } from './core/usecases/UpdateUser';
import { MockDatabaseUserRepository } from './infra/persistence/MockDatabaseUserRepository';

// 核心业务逻辑保持不变
const userRepository = new MockDatabaseUserRepository();
const createUserUseCase = new CreateUser(userRepository);
const getUsersUseCase = new GetUsers(userRepository);
const updateUserUseCase = new UpdateUser(userRepository);

console.log('🚀 Clean Architecture - API Evolution Demo');
console.log('==========================================\n');

// 模拟 REST API 调用
console.log('📡 REST API Calls:');
console.log('GET  /users');
console.log('POST /users');
console.log('PUT  /users/:id\n');

// 模拟 GraphQL 查询
console.log('🔍 GraphQL Queries:');
console.log(`
query GetUsers {
  users {
    id
    name
    email
  }
}

mutation CreateUser($input: CreateUserInput!) {
  createUser(input: $input) {
    id
    name
    email
  }
}

mutation UpdateUser($id: ID!, $input: UpdateUserInput!) {
  updateUser(id: $id, input: $input) {
    id
    name
    email
  }
}
`);

// 演示核心逻辑复用
async function demonstrateAPI() {
  console.log('🎯 Core Business Logic (Reusable Across APIs):\n');

  // 创建用户
  const newUser = await createUserUseCase.execute(
    'GraphQL User',
    'graphql@example.com'
  );
  console.log('✅ Created user:', newUser);

  // 获取所有用户
  const users = await getUsersUseCase.execute();
  console.log('✅ Retrieved users:', users.length);

  // 更新用户
  const updatedUser = await updateUserUseCase.execute(newUser.id, {
    name: 'Updated GraphQL User',
  });
  console.log('✅ Updated user:', updatedUser);

  console.log(
    '\n✨ Key Insight: Same core logic powers both REST and GraphQL APIs!'
  );
  console.log('🔄 API evolution without changing business rules!');
}

demonstrateAPI().catch(console.error);
