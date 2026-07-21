import { CourierAdapter } from "./CourierAdapter";
import { ValidationError } from "../errors/ValidationError";

export class CourierFactory {
    private static registry = new Map<
        string,
        CourierAdapter
    >();

    static register(
        name: string,
        adapter: CourierAdapter
    ): void {
        this.registry.set(
            name.toLowerCase(),
            adapter
        );
    }

    static getCourier(
        name: string
    ): CourierAdapter {
        const adapter =
            this.registry.get(
                name.toLowerCase()
            );

        if (!adapter) {
            throw new ValidationError(
                `Unsupported courier partner: ${name}`
            );
        }

        return adapter;
    }
}