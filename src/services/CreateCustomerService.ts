import { PrismaClient } from "../generated/prisma";

const prismaClient = new PrismaClient();

interface CreateCustomerProps {
  name: string;
  email: string;
}

class CreateCustomerService {
  async execute({ name, email }: CreateCustomerProps) {
    try {
      if (!name || !email) {
        throw new Error("Preencha todos os campos");
      }

      const customer = await prismaClient.customer.create({
        data: { name: name, email: email, status: true },
      });
      return customer;
    } catch (error) {
      console.log(error);
    }
  }
}

export { CreateCustomerService };
