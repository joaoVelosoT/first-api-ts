import { PrismaClient } from "../../generated/prisma";

const prismaClient = new PrismaClient();

interface CreateProductProps {
  name: string;
  price: number;
}

class CreateProductService {
  async execute({ name, price }: CreateProductProps) {

    if(!name || !price){
        throw new Error("Preencha todos os campos")
    }
    
    const product = await prismaClient.product.create({
      data: {
        name,
        price,
      },
    });

    return product;
  }
}

export { CreateProductService };
