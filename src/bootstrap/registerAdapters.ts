import { CourierFactory } from "../adapters/CourierFactory";
import { MockCourierAdapter } from "../adapters/MockCourierAdapter";
import { UrbaneBoltAdapter } from "../adapters/UrbaneBoltAdapter";

export function registerAdapters(): void {
    CourierFactory.register(
        "urbanebolt",
        new UrbaneBoltAdapter()
    );

    CourierFactory.register(
        "mock",
        new MockCourierAdapter()
    );
}