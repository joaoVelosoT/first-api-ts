import { FastifyReply, FastifyRequest } from "fastify";
import { GetProductService } from "../../services/products/GetProductService";

class GetProductController {
  async handle(req: FastifyRequest, reply: FastifyReply) {
    const productService = new GetProductService();

    const products = await productService.execute();

    reply.send(products);
  }
}

export { GetProductController };
