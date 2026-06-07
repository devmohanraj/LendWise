import { formatId } from "../../utils/formatters";

function PaymentRow({ payment }) {
  return (
    <tr>
      <td>{formatId("P", payment.paymentId)}</td>
      <td>{formatId("L", payment.loan?.loanId)}</td>
      <td>₹{payment.amount}</td>
      <td>{payment.paymentDate}</td>
    </tr>
  );
}

export default PaymentRow;
