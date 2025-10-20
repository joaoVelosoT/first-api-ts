import { PrismaClient } from "../../generated/prisma";

const prismaClient = new PrismaClient();
interface DeleteProductProps {
  id: string;
}

class DeleteProductService {
  async execute({ id }: DeleteProductProps) {
    // Buscar o produto
    const product = await prismaClient.product.findUnique({ where: { id } });
    if (!product) {
      throw new Error("Produto não encontrado");
    }

    // Deletar o produto
    await prismaClient.product.delete({ where: { id } });

    return { msg: "Produto deletado com sucesso!" };
  }
}

export { DeleteProductService };
