import { FastifyRequest, FastifyReply } from "fastify";
import { CreateCustomerService } from "../services/CreateCustomerService";

class CreateCustomerController {
  async handle(request: FastifyRequest, reply: FastifyReply) {
    const customerService = new CreateCustomerService();
    const { name, email } = request.body as { name: string; email: string } || {};

    console.log(name, email);

    const customer = await customerService.execute({ name, email });


    
    reply.send(customer);
  }
}

export { CreateCustomerController };
