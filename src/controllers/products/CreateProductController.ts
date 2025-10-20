import { FastifyReply, FastifyRequest } from "fastify";
import { CreateProductService } from "../../services/products/CreateProductService";

class CreateProductController {
  async handle(req: FastifyRequest, reply: FastifyReply) {
    interface createProductProps {
      name: string;
      price: number;
    }
    const productService = await new CreateProductService();

    const { name, price } = req.body as createProductProps;

    const product = await productService.execute({ name, price });

    reply.send(product)
  }
}

export { CreateProductController };
