import { authenticate } from "../shopify.server";
import { useLoaderData } from "react-router";
import db from "../db.server";

export async function loader({ request }) {
  const { admin } = await authenticate.admin(request);
  const orders = await db.order.findMany();
  const ids = orders.map((order) => order.id);
  if (ids.length === 0) {
    return { orders, ordersDetails: [] };
  }
  const response = await admin.graphql(
    `
    query OrdersByIds($ids: [ID!]!) {
      nodes(ids: $ids) {
        id
        ... on Order {
          id
          name
          totalPriceSet {
            presentmentMoney {
              amount
              currencyCode
            }
          }
          lineItems(first: 10) {
            nodes {
              id
              name
            }
          }
        }
      }
    }
  `,
    {
      variables: {
        ids,
      },
    }
  );
  const json = await response.json();
  const ordersDetails = (json.data?.nodes || []).filter(
    (node) => node && node.__typename === "Order"
  );
  return { orders, ordersDetails };
}

export default function AdditionalPage() {
  const { orders, ordersDetails } = useLoaderData();

  console.log("DB orders:", orders);
  console.log("Shopify order details:", ordersDetails);

  return (
    <div>
      <h1>Additional Page</h1>
      <h2>Orders from DB</h2>
    </div>
  );
}