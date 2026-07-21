import { Router } from "express";
import { OrderController } from "../controllers/OrderController";
import { asyncHandler } from "../middleware/asyncHandler";
import {
    validateBulkOrders,
    validateCreateOrder
} from "../middleware/validateOrder";

const router = Router();

const orderController = new OrderController();

router.post(
    "/orders",
    validateCreateOrder,
    asyncHandler(
        orderController.createOrder.bind(orderController)
    )
);

router.post(
    "/orders/bulk",
    validateBulkOrders,
    asyncHandler(
        orderController.createBulkOrders.bind(orderController)
    )
);

router.get(
    "/orders/:orderId",
    asyncHandler(
        orderController.getOrder.bind(orderController)
    )
);

router.get(
    "/orders/:orderId/track",
    asyncHandler(
        orderController.trackOrder.bind(orderController)
    )
);

router.get(
    "/orders/:orderId/history",
    asyncHandler(
        orderController.getTrackingHistory.bind(orderController)
    )
);

router.post(
    "/orders/:orderId/cancel",
    asyncHandler(
        orderController.cancelOrder.bind(orderController)
    )
);

export default router;