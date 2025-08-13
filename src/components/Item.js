export function Item(props) {
  return (
    <div className="item">
      <h2>{props.title}</h2>
      <img src={props.image} style={{width:"100%"}} />
    </div>
  )
}