import type { PrismaClient, Prisma } from "@prisma/client";
import { NotFoundError } from "../../common/errors/index.js";

export abstract class BaseRepository<T, CreateInput, UpdateInput> {
  protected readonly prisma: PrismaClient;
  protected readonly modelName: string;

  constructor(prisma: PrismaClient, modelName: string) {
    this.prisma = prisma;
    this.modelName = modelName;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  protected get model(): any {
    return (this.prisma as unknown as Record<string, any>)[this.modelName];
  }

  async findById(id: string): Promise<T | null> {
    return this.model.findUnique({ where: { id } });
  }

  async findByIdOrThrow(id: string): Promise<T> {
    const record = await this.findById(id);
    if (!record) {
      throw new NotFoundError(this.modelName, id);
    }
    return record;
  }

  async findMany(args?: Prisma.Args<typeof this.model, "findMany">): Promise<T[]> {
    return this.model.findMany(args);
  }

  async create(data: CreateInput): Promise<T> {
    return this.model.create({ data });
  }

  async update(id: string, data: UpdateInput): Promise<T> {
    await this.findByIdOrThrow(id);
    return this.model.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.findByIdOrThrow(id);
    await this.model.delete({ where: { id } });
  }

  async count(args?: Prisma.Args<typeof this.model, "count">): Promise<number> {
    return this.model.count(args);
  }
}
