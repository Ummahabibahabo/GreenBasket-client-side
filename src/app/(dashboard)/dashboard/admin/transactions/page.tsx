
import { getAllOrders } from "@/lib/action/totalOrders";
import TransactionsClient from "./TransactionsClient";


const TransactionsPage = async () => {
  const result = await getAllOrders();

  // Same Transaction ID orders will be grouped together
  const transactionMap = new Map();

  result.forEach((order: any) => {
    const transactionId =
      order.transactionId || order.paymentGroupId;

    if (!transactionMap.has(transactionId)) {
      transactionMap.set(transactionId, {
        transactionId,
        orderNumbers: [],
        customerName: order.customerName,
        customerEmail: order.customerEmail,
        totalAmount: 0,
        paymentStatus: order.paymentStatus,
        paymentTime: order.paymentTime,
        orderCount: 0,
      });
    }

    const transaction = transactionMap.get(transactionId);

    transaction.orderNumbers.push(order.orderNumber);
    transaction.totalAmount += Number(order.totalAmount) || 0;
    transaction.orderCount += 1;
  });

  const transactions = Array.from(transactionMap.values());

  return (
    <div className="p-4 md:p-6">
      <TransactionsClient transactions={transactions} />
    </div>
  );
};

export default TransactionsPage;
