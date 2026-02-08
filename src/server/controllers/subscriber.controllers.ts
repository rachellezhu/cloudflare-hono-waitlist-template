import { checkEmailAlreadySubscribed, insertSubscriber } from "../db/queries";
import type { NewSubscriber } from "../db/schema";
import type { Bindings } from "../types/binding.type";

export class SubscriberController {
  public static async insertNewSubscriber(
    { email, device }: Pick<NewSubscriber, "email" | "device">,
    env: Bindings,
  ): Promise<boolean> {
    const alreadySubscribed = await checkEmailAlreadySubscribed(env.DB, email);

    if (alreadySubscribed) {
      return false;
    }

    await insertSubscriber(env.DB, { email, device });

    return true;
  }
}
