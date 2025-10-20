import { FastifyReply, FastifyRequest } from "fastify";
import { DeleteCustomerService } from "../services/DeleteCustomerService";

interface DeleteCustomerParams {
  id: string;
//   name: number;
}
class DeleteCustomerController {
  async handle(
    req: FastifyRequest<{ Params: DeleteCustomerParams }>,
    reply: FastifyReply
  ) {
    const customerService = new DeleteCustomerService();

    const { id } = req.params;
    const customer = await customerService.execute({ id });

    reply.send(customer);
  }
}

export { DeleteCustomerController };
