// import { authenticate } from "../shopify.server";
import { useLoaderData } from "react-router";
import db from "../db.server";

// export async function loader({request}) {
//     const orders = await db.order.findMany();
//     return { orders };
// }

export default function order({ orders }) {
  // const data = useLoaderData();
  // console.log(data);
  return <div>Hello Dashboard</div>;
}
