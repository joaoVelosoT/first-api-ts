import { PrismaClient } from "../generated/prisma";

const prismaClient = new PrismaClient();
class GetCustomerService {
  async execute() {

    const customers = await prismaClient.customer.findMany()
    
    return customers
  }
}

export { GetCustomerService };
