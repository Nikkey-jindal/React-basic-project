
function Allcards({data}) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "10px",width:"100%" }}>
      {data.map((item) => {
        return (
          <div
            key={item.id}
            style={{
                paddingLeft:"20px",
              backgroundColor: "pink",
              width: "220px",
              padding: "10px",
              borderRadius: "10px",
            }}
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              style={{
                width: "100%",
                height: "150px",
                objectFit: "cover",
                backgroundColor: "purple",
              }}
            />

            <h2>{item.title}</h2>
            <h3>₹{item.price}</h3>
            <p>{item.description}</p>
          </div>
        );
      })}
    </div>
  );
}

export default Allcards;