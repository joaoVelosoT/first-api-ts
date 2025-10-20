import {
  FastifyInstance,
  FastifyPluginOptions,
  FastifyRequest,
  FastifyReply,
} from "fastify";

import { CreateCustomerController } from "./controllers/CreateCustomerController";
import { GetCustomerController } from "./controllers/GetCustomerController";
import { DeleteCustomerController } from "./controllers/DeleteCustomerController";
import { CreateProductController } from "./controllers/products/CreateProductController";
import { GetProductController } from "./controllers/products/GetProductController";
import { DeleteProductController } from "./controllers/products/DeleteProductController";

export async function routes(
  fastify: FastifyInstance,
  option: FastifyPluginOptions
) {
  fastify.get("/teste", async (req: FastifyRequest, reply: FastifyReply) => {
    return { ok: true };
  });

  fastify.post("/ ", async (req: FastifyRequest, reply: FastifyReply) => {
    return new CreateCustomerController().handle(req, reply);
  });

  fastify.get("/", async (req: FastifyRequest, reply: FastifyReply) => {
    return new GetCustomerController().handle(req, reply);
  });

  interface DeleteCustomerParams {
    id: string;
    // name: number;
  }

  fastify.delete(
    "/:id",
    async (
      req: FastifyRequest<{ Params: DeleteCustomerParams }>, // o FastifyRequest serve para tipar os dados que vem do parametro | body | query
      reply: FastifyReply
    ) => {
      return new DeleteCustomerController().handle(req, reply);
    }
  );

  fastify.post(
    "/product/",
    async (req: FastifyRequest, reply: FastifyReply) => {
      return new CreateProductController().handle(req, reply);
    }
  );

  fastify.get(
    "/products/",
    async (req: FastifyRequest, reply: FastifyReply) => {
      return new GetProductController().handle(req, reply);
    }
  );

  interface DeleteProductParams {
    id: string;
  }
  fastify.delete(
    "/product/:id",
    async (
      req: FastifyRequest<{ Params: DeleteProductParams }>,
      reply: FastifyReply
    ) => {
      return new DeleteProductController().handle(req, reply);
    }
  );
}
