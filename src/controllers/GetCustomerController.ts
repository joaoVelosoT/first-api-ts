import { FastifyReply, FastifyRequest } from "fastify";
import { GetCustomerService } from "../services/GetCustomerService";

class GetCustomerController {
  async handle(req: FastifyRequest, reply: FastifyReply) {
    const customers = await new GetCustomerService().execute();

    reply.send(customers);
  }
}

export { GetCustomerController };
