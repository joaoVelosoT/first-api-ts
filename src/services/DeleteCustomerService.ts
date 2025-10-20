import { PrismaClient } from "../generated/prisma";

const prismaClient = new PrismaClient();

interface DeleteCustomerProps {
  id: string;
}

class DeleteCustomerService {
  async execute({ id }: DeleteCustomerProps) {
    // Procurar o cliente
    const customer = await prismaClient.customer.findFirst({
      where: {
        id: id,
      },
    });

    if (!customer) {
      throw new Error("Cliente não encontrado.");
    }

    await prismaClient.customer.delete({ where: { id: id } });

    return { message: "Cliente deletado." };
  }
}

export { DeleteCustomerService };
