import { getCustomers } from "@/lib/api";
import CustomersClient from "./CustomersClient";

export const metadata = {
  title: "Customers | Admin",
};

export default async function AdminCustomersPage() {
  let customers = [];
  let total = 0;

  try {
    const data = await getCustomers({ limit: 100 });
    customers = data?.customers || [];
    total = data?.total ?? customers.length;
  } catch (e) {
    console.error(e);
  }

  return <CustomersClient initialCustomers={customers} total={total} />;
}