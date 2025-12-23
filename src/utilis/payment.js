import axios from "axios";
import config from "../config/config.js";

const payviakhalti = async (data) => {
  if (!data) throw { message: "Data is required" };

  if (!data.amount) throw { message: "Amount is required" };

  if (!data.purchaseOrderId) throw { message: "purchase order id is required" };

  if (!data.purchaseOrderName) throw { message: "purchase name is required" };

  const body = {
    return_url: config.khalti.return_url,
    website_url: config.appUrl,
    purchase_order_id: data.purchaseOrderId,
    amount: data.amount, // IMPORTANT!!!

    purchase_order_name: data.purchaseOrderName,
    customer_info: {
      name: data.customer.name,
      email: data.customer.email,
      phone: data.customer.phone,
    },
  };
  //console.log(config);

  const response = await axios.post(
    `${config.khalti.api_url}/epayment/initiate/`,
    body,
    {
      headers: {
        Authorization: `Key ${config.khalti.api_key}`,
      },
    }
  );
  return response.data;
};

export default { payviakhalti };
