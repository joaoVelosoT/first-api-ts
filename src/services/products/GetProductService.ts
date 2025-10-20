import { PrismaClient } from "../../generated/prisma";

const prismaClient = new PrismaClient();

class GetProductService {
  async execute() {
    const products = await prismaClient.product.findMany();

    return products;
  }
}

export { GetProductService };
