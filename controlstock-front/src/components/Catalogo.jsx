export const Catalogo = () => {


  const zapatillas = [
    {
      nombre: "Zapatilla 1",
      precio: 100,
      stock: 10,
      sku: "123456789",
      descripcion: "Zapatilla 1",
      categoria: "Zapatillas",
    },
    {
      nombre: "Zapatilla 2",
      precio: 200,
      stock: 20,
      sku: "123456789",
      descripcion: "Zapatilla 2",
      categoria: "Zapatillas",
    },
    {
      nombre: "Zapatilla 3",
      precio: 300,
      stock: 30,
      sku: "123456789",
      descripcion: "Zapatilla 3",
      categoria: "Zapatillas",
    },
  ];

  return (
    <div className="flex flex-col h-full w-full">
      <div className="flex flex-col items-center h-full w-full">
        <h1>Catalogo</h1>
        <h2>Categoria: Zapatillas</h2>

        <ul className="flex  w-full justify-between border font-semibold">
          <li className="border-r-2  pr-2">Nombre</li>
          <li className="border-r-2 pr-2">Precio</li>
          <li className="border-r-2 pr-2">Stock</li>
          <li className="border-r-2 pr-2">SKU</li>
          <li className="border-r-2 pr-2">Descripción</li>
          <li className="pr-2">Categoria</li>
        </ul>
        {zapatillas.map((zapatilla) => (

          <ul key={zapatilla.sku} className="flex w-full justify-between p-4 border font-extralight">
            <li>{zapatilla.nombre}</li>
            <li>{zapatilla.precio}</li>
            <li>{zapatilla.stock}</li>
            <li>{zapatilla.sku}</li>
            <li>{zapatilla.descripcion}</li>
            <li>{zapatilla.categoria}</li>
          </ul>
        ))}



      </div>
    </div>
  );
};
