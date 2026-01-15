import { CreateUser } from '../../core/usecases/CreateUser';
import { GetUsers } from '../../core/usecases/GetUsers';
import { UpdateUser } from '../../core/usecases/UpdateUser';
import type { User } from '../../core/entities/User';

// GraphQL 控制器 - 演示 API 演进：从 REST 到 GraphQL
export class GraphQLUserController {
  constructor(
    private createUserUseCase: CreateUser,
    private getUsersUseCase: GetUsers,
    private updateUserUseCase: UpdateUser
  ) {}

  // GraphQL Resolvers
  get resolvers() {
    return {
      Query: {
        users: async (): Promise<User[]> => {
          console.log('[GraphQL] Query: users');
          return await this.getUsersUseCase.execute();
        },
        user: async (_: any, { id }: { id: string }): Promise<User | null> => {
          console.log(`[GraphQL] Query: user(id: ${id})`);
          // 注意：这里我们需要扩展接口来支持按ID查找
          // 为了演示，我们先返回所有用户中的第一个匹配
          const users = await this.getUsersUseCase.execute();
          return users.find((u) => u.id === id) || null;
        },
      },
      Mutation: {
        createUser: async (
          _: any,
          { input }: { input: { name: string; email: string } }
        ): Promise<User> => {
          console.log(
            `[GraphQL] Mutation: createUser(name: ${input.name}, email: ${input.email})`
          );
          return await this.createUserUseCase.execute(input.name, input.email);
        },
        updateUser: async (
          _: any,
          {
            id,
            input,
          }: { id: string; input: { name?: string; email?: string } }
        ): Promise<User | null> => {
          console.log(`[GraphQL] Mutation: updateUser(id: ${id})`);
          return await this.updateUserUseCase.execute(id, input);
        },
      },
    };
  }

  // GraphQL Schema
  get typeDefs() {
    return `
      type User {
        id: ID!
        name: String!
        email: String!
      }

      input CreateUserInput {
        name: String!
        email: String!
      }

      input UpdateUserInput {
        name: String
        email: String
      }

      type Query {
        users: [User!]!
        user(id: ID!): User
      }

      type Mutation {
        createUser(input: CreateUserInput!): User!
        updateUser(id: ID!, input: UpdateUserInput!): User
      }
    `;
  }
}
