import { FastifyReply, FastifyRequest } from "fastify";
import { DeleteProductService } from "../../services/products/DeleteProductService";

interface DeleteProductParams {
  id: string;
}

class DeleteProductController {
  async handle(
    req: FastifyRequest<{ Params: DeleteProductParams }>, // Afirmando que o conteudo que ira vir no parametro vai ser do tipo DeleteProductParams
    reply: FastifyReply
  ) {
    const { id } = req.params;
    const productService = new DeleteProductService();

    const product = await productService.execute({ id });

    reply.code(201).send(product);
  }
}

export { DeleteProductController };
