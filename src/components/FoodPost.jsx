// this componennt basocally is aholds the structure of how each food post would be displayed
// food is the prop that i being passed to the componnent
export default function FoodPost({food}) {
  return (
    <div>
      <h2> {food.name}</h2>
      <p>Expires on: {food.expiryDate}</p>
      <p>Quantity: {food.quantity}</p>
    </div>
  )
}