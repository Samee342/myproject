import axios from "axios";
import config from "../config/config.js";
import Stripe from "stripe";

const payviakhalti = async (data) => {
  if (!data) throw { message: "Data is required" };

  if (!data.amount) throw { message: "Amount is required" };

  if (!data.purchaseOrderId) throw { message: "purchase order id is required" };

  if (!data.purchaseOrderName) throw { message: "purchase name is required" };

  const body = {
    return_url: `${config.appUrl}/orders/${data.purchaseOrderId}/payment/khalti`,
    website_url: config.appUrl,
    purchase_order_id: data.purchaseOrderId,
    amount: data.amount,

    purchase_order_name: data.purchaseOrderName,
    customer_info: {
      name: data.customer.name,
      email: data.customer.email,
      phone: data.customer.phone,
    },
  };
  //console.log(config);
  console.log("KHALTI BODY:", body);

  try {
    const response = await axios.post(
      `${config.khalti.api_url}/epayment/initiate/`,
      body,
      {
        headers: {
          Authorization: `Key ${config.khalti.api_key}`,
          "Content-Type": "application/json",
        },
      },
    );

    console.log("KHALTI RESPONSE:", response.data);

    return response.data;
  } catch (error) {
    console.log("KHALTI STATUS:", error.response?.status);
    console.log("KHALTI ERROR:", error.response?.data);

    throw error;
  }
};

async function payViaStripe(data) {
  const stripe = new Stripe(config.stripe.secretKey);

  return await stripe.paymentIntents.create({
    amount: data.amount * 100,
    currency: data.currency || "npr",
    metadata: {
      customer_email: data.customer.email,
      customer_name: data.customer.name,
      customer_phone: data.customer.phone,
      order_id: data.orderId,
      order_name: data.orderName,
    },
  });
}

export default { payviakhalti, payViaStripe };
