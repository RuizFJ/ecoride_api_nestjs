import { Injectable, Inject, ConflictException } from '@nestjs/common';
import { Pool } from 'pg';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(@Inject('DATABASE_POOL') private readonly pool: Pool) {}

  async create(userData: CreateUserDto) {
    const { username, email, password, role } = userData;
    const query = `
      INSERT INTO users (username, email, password, role)
      VALUES ($1, $2, $3, $4)
      RETURNING id, username, email, role, created_at;
    `;
    
    try {
      const result = await this.pool.query(query, [username, email, password, role || 'client']);
      return result.rows[0];
    } catch (error) {
      if (error.code === '23505') { // Código de error de PostgreSQL para "Unique Violation"
        throw new ConflictException('El usuario o email ya existe');
      }
      throw error;
    }
  }

  async findAll() {
    const result = await this.pool.query('SELECT id, username, email, role, is_active FROM users');
    return result.rows;
  }

  async findOne(id: number) {
    const result = await this.pool.query('SELECT * FROM users WHERE id = $1', [id]);
    return result.rows[0];
  }
}