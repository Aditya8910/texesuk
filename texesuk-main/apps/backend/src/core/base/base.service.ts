import type { BaseRepository } from "./base.repository.js";

export abstract class BaseService<T, CreateInput, UpdateInput> {
  protected readonly repository: BaseRepository<T, CreateInput, UpdateInput>;

  constructor(repository: BaseRepository<T, CreateInput, UpdateInput>) {
    this.repository = repository;
  }

  async findById(id: string): Promise<T | null> {
    return this.repository.findById(id);
  }

  async findByIdOrThrow(id: string): Promise<T> {
    return this.repository.findByIdOrThrow(id);
  }

  async findMany(args?: Parameters<BaseRepository<T, CreateInput, UpdateInput>["findMany"]>[0]): Promise<T[]> {
    return this.repository.findMany(args);
  }

  async create(data: CreateInput): Promise<T> {
    return this.repository.create(data);
  }

  async update(id: string, data: UpdateInput): Promise<T> {
    return this.repository.update(id, data);
  }

  async delete(id: string): Promise<void> {
    return this.repository.delete(id);
  }

  async count(args?: Parameters<BaseRepository<T, CreateInput, UpdateInput>["count"]>[0]): Promise<number> {
    return this.repository.count(args);
  }
}
