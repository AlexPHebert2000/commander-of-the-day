export default ({deck}) => {
  return (
    <ul>
      {deck.list.map(({card, count}) => (
        <p>{`${count}: ${card}`}</p>
      ))}
    </ul>
  );
}