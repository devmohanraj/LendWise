function CustomerRow({ customer }) {
  return (
    <tr>
      <td>{customer.customerName}</td>
      <td>{customer.email}</td>
      <td>{customer.phoneNumber}</td>
      <td>{customer.creditScore}</td>
    </tr>
  );
}

export default CustomerRow;
