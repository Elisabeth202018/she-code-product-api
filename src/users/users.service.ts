import { Injectable } from '@nestjs/common';

export interface User {
  id: string;
  name?: string;
  email?: string;
  Role?: 'admin' | 'user';
}

@Injectable()
export class UsersService {
  private users: User[] = [
    {
      id: '1',
      name: 'John Doe',
      email: 'John.doe@example.com',
      Role: 'admin',
    },
    {
      id: '2',
      name: 'Jane Doe',
      email: 'Jane.doe@example.com',
      Role: 'admin',
    },
    {
      id: '3',
      name: 'Jim Doe',
      email: 'Jim.doe@example.com',
      Role: 'admin',
    },
    {
      id: '4',
      name: 'Jill Doe',
      email: 'Jill.doe@example.com',
      Role: 'admin',
    },
    {
      id: '5',
      name: 'Jeanne Doe',
      email: 'Jeanne.doe@example.com',
      Role: 'admin',
    },
  ];

  findAll(): User[] {
    return this.users;
  }
  findOne(id: string): User {
    return this.users.find((u) => u.id === id)!;
  }
  create(user: User): User {
    const newId = (this.users.length + 1).toString();
    const newUser: User = {
      ...user,
      id: newId,
    };
    this.users.push(newUser);
    return newUser;
  }
  update(id: string, updatedUser: Partial<User>): User {
    const index = this.users.findIndex((u) => u.id === id);
    if (index !== -1) {
      this.users[index] = { ...this.users[index], ...updatedUser };
    }
    return this.users[index];
  }
  delete(id: string): string {
    this.users = this.users.filter((u: User) => u.id !== id);
    return 'user deleted successfully';
  }
}
